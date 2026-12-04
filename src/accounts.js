const accountPrefix = "supervisor.account.";
const sessionKey = "supervisor.session";
const accountKey = email => accountPrefix + email;
const demoEmail = /^[^@\s]+@example\.test$/;
const demoProfile = {
  name: "Alex Demo", email: "supervisor.demo@example.test", team: "Assembly Demo Team", newToSkoda: "yes",
};
const demoPassword = "demo-pass-123";
const auth = document.querySelector("#auth");
let submitting = false;

function getAccount(email) {
  try {
    const raw = email && localStorage.getItem(accountKey(email));
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function restoreAccount() {
  try {
    const account = getAccount(localStorage.getItem(sessionKey));
    return account && account.profile;
  } catch {
    return null;
  }
}

export function signOut() {
  localStorage.removeItem(sessionKey);
}

const hex = bytes => [...bytes].map(byte => byte.toString(16).padStart(2, "0")).join("");

async function verifier(password, salt) {
  const codec = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", codec.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({
    name: "PBKDF2", salt: codec.encode(salt), iterations: 600_000, hash: "SHA-256",
  }, key, 256);
  return hex(new Uint8Array(bits));
}

async function createLocalAccount(details, password) {
  if (getAccount(details.email)) return null;
  const salt = hex(crypto.getRandomValues(new Uint8Array(16)));
  const hash = await verifier(password, salt);
  if (getAccount(details.email)) return null;

  const profile = { ...details, registeredAt: new Date().toISOString() };
  const account = { profile, credential: { salt, hash } };
  localStorage.setItem(accountKey(profile.email), JSON.stringify(account));
  return account;
}

async function authenticate(email, password) {
  let account = getAccount(email);
  if (!account && email === demoProfile.email && password === demoPassword) {
    const created = await createLocalAccount(demoProfile, password);
    if (created) return created;
    account = getAccount(email);
  }
  if (!account) return null;
  const hash = await verifier(password, account.credential.salt);
  return hash === account.credential.hash ? account : null;
}

async function recordInCanva(profile) {
  // Canva Code supplies the data SDK in a hosted embed with a connected sheet.
  if (!window.dataSdk) return;
  const { name, email, team, newToSkoda, registeredAt } = profile;
  try {
    const ready = await window.dataSdk.init({ onDataChanged() {} });
    if (!ready.isOk) throw new Error("Canva data unavailable");
    const result = await window.dataSdk.create({
      name, email, team_name: team, new_to_skoda: newToSkoda, registered_at: registeredAt,
    });
    if (!result.isOk) throw new Error("Canva sign-up could not be saved");
  } catch {
    // Registration and progress remain usable on this device.
    console.warn("Canva Sheet could not record the demo sign-up.");
  }
}

function showMode(mode) {
  const register = mode === "register";
  auth.querySelector("#auth-title").textContent = register ? "Start your journey." : "Welcome back.";
  auth.querySelector("#auth-copy").textContent = register ? "Create your account. It takes less than a minute."
    : "Log in with your company email to continue your journey.";
  auth.querySelector("#login-form").hidden = register;
  auth.querySelector("#register-form").hidden = !register;
  auth.querySelectorAll(".auth-tab").forEach(tab => {
    tab.setAttribute("aria-pressed", String(tab.dataset.authMode === mode));
  });
  auth.querySelectorAll(".auth-error").forEach(error => { error.textContent = ""; });
}

function updateStartingLevel(form) {
  const selected = form.elements.newToSkoda.value;
  form.querySelector("#registration-hint").textContent = selected === "yes"
    ? "Welcome to Škoda! You’ll start at Level 1 · Fabia."
    : "Your first drive is already completed if you select No. You’ll start at Level 2 · Scala.";
}

async function submit(form, onEnter) {
  if (submitting) return;
  const values = new FormData(form);
  const email = String(values.get("email")).trim().toLowerCase();
  const password = String(values.get("password"));
  const registering = form.id === "register-form";
  const error = form.querySelector(".auth-error");
  const button = form.querySelector('[type="submit"]');
  error.textContent = "";
  if (!demoEmail.test(email)) {
    error.textContent = "Enter a demo company email ending in @example.test.";
    return;
  }

  button.disabled = true;
  submitting = true;
  try {
    if (registering) {
      const name = String(values.get("name")).trim();
      const team = String(values.get("team")).trim();
      const newToSkoda = values.get("newToSkoda");
      if (!name || !team || !["yes", "no"].includes(newToSkoda) || password.length < 8) {
        error.textContent = "Enter a name, team, starting point and a password with at least eight characters.";
        return;
      }
      if (email === demoProfile.email) {
        error.textContent = "This email is reserved for the demo account. Log in to use it.";
        return;
      }
      const account = await createLocalAccount({ name, email, team, newToSkoda }, password);
      if (!account) {
        error.textContent = "This email is already registered on this device. Log in instead.";
        return;
      }
      localStorage.setItem(sessionKey, email);
      recordInCanva(account.profile);
      form.reset();
      updateStartingLevel(form);
      await onEnter(account.profile);
    } else {
      const account = await authenticate(email, password);
      if (!account) {
        error.textContent = "The email or password doesn’t match an account on this device.";
        return;
      }
      localStorage.setItem(sessionKey, email);
      form.reset();
      await onEnter(account.profile);
    }
  } catch {
    error.textContent = "Sign-in couldn’t be saved on this device. Open the app on localhost with browser storage enabled.";
  } finally {
    button.disabled = false;
    submitting = false;
  }
}

export function bindAccounts(onEnter) {
  auth.addEventListener("click", event => {
    if (submitting) return;
    if (event.target.closest("[data-demo-login]")) {
      const login = auth.querySelector("#login-form");
      login.elements.email.value = demoProfile.email;
      login.elements.password.value = demoPassword;
      login.querySelector(".auth-error").textContent = "";
      login.querySelector('[type="submit"]').focus();
      return;
    }
    const button = event.target.closest("[data-auth-mode]");
    if (button) {
      showMode(button.dataset.authMode);
      auth.querySelector("form:not([hidden]) input").focus();
    }
  });
  auth.addEventListener("submit", event => {
    event.preventDefault();
    submit(event.target, onEnter);
  });
  const register = auth.querySelector("#register-form");
  register.elements.newToSkoda.addEventListener("change", () => updateStartingLevel(register));
  updateStartingLevel(register);
  auth.inert = false;
}

export function showLogin() {
  showMode("login");
  auth.scrollTop = 0;
}
