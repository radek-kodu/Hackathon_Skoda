const day = 24 * 60 * 60 * 1000;
const week = 7 * day;
const maxTimerDelay = 2_147_483_647;
const schedule = [
  { week: 1, prompt: "Takes 30 seconds. How has your week as a leader been?" },
];
const moods = [
  ["struggling", "Struggling"],
  ["tough", "Tough week"],
  ["okay", "Okay"],
  ["good", "Good"],
  ["great", "Great"],
];
const supportChoices = [
  ["manager", "Time with my manager"],
  ["process", "Help with a process or tool"],
  ["workload", "A lighter workload"],
  ["team", "Connecting with my team"],
  ["none", "Nothing, all good"],
];

const entryKey = checkIn => `check-in.${checkIn.week}`;

export function createWeeklyCheckIn({ readValue, saveValue, icon, positionDialog, notify }) {
  const dialog = document.querySelector("#weekly-check-in");
  let account = null;
  let active = null;
  let dismissed = false;
  let timer;

  function setAccount(profile) {
    clearTimeout(timer);
    account = profile;
    active = null;
    dismissed = false;
    if (dialog.open) dialog.close();
    dialog.replaceChildren();
  }

  function update() {
    clearTimeout(timer);
    if (!account || active || dismissed) return;

    const registered = Date.parse(account.registeredAt);
    if (!Number.isFinite(registered)) return;

    let previousSubmission = 0;
    for (const checkIn of schedule) {
      const record = readValue(entryKey(checkIn), {});
      if (record.submittedAt) {
        previousSubmission = record.submittedAt;
        continue;
      }

      const due = Math.max(registered + checkIn.week * week, previousSubmission + week, record.remindAt || 0);
      const delay = due - Date.now();
      if (delay > 0) timer = setTimeout(update, Math.min(delay, maxTimerDelay));
      else if (!document.hidden && !document.querySelector("dialog[open]")) open(checkIn);
      return;
    }
  }

  function open(checkIn) {
    active = checkIn;
    dialog.innerHTML = `
      <button class="check-in-close" type="button" aria-label="Close check-in" autofocus>${icon("x")}</button>
      <p class="eyebrow">Weekly check-in · Week ${checkIn.week}</p>
      <h2 id="check-in-title"></h2>
      <p class="subtext" id="check-in-intro">${checkIn.prompt}</p>
      <form class="check-in-form">
        <fieldset>
          <legend class="sr-only">How has your week as a leader been?</legend>
          <div class="check-in-moods">
            ${moods.map(([value, label]) => `<label class="check-in-mood">
              <input class="sr-only" type="radio" name="mood" value="${value}" required>
              ${icon("mood-" + value)}<span>${label}</span>
            </label>`).join("")}
          </div>
        </fieldset>
        <fieldset>
          <legend>What would help most right now? <span>Optional</span></legend>
          <div class="check-in-support">
            ${supportChoices.map(([value, label]) => `<label>
              <input class="sr-only" type="checkbox" name="support" value="${value}">
              ${label}
            </label>`).join("")}
          </div>
        </fieldset>
        <label class="check-in-notes">
          Anything you’d like to share? <span>Optional</span>
          <textarea name="notes" rows="2" maxlength="1000" placeholder="A win, a worry, a question…"></textarea>
        </label>
        <p class="check-in-privacy">Your answers are saved on this device for the demo.</p>
        <button class="auth-submit" type="submit" disabled>Send check-in</button>
        <button class="check-in-reminder" type="button">Remind me tomorrow</button>
      </form>`;
    dialog.querySelector("#check-in-title").textContent = `How are you doing, ${account.name.trim().split(/\s+/)[0]}?`;
    positionDialog(dialog);
    dialog.showModal();
  }

  function close() {
    active = null;
    dialog.close();
    dialog.replaceChildren();
    update();
  }

  function dismiss() {
    dismissed = true;
    close();
  }

  function finish(record, savedMessage, temporaryMessage) {
    const key = entryKey(active);
    if (readValue(key, {}).submittedAt) {
      close();
      return;
    }
    const saved = saveValue(key, record);
    close();
    notify(saved ? savedMessage : temporaryMessage);
  }

  dialog.addEventListener("cancel", event => {
    event.preventDefault();
    dismiss();
  });

  dialog.addEventListener("click", event => {
    if (event.target.closest(".check-in-close")) {
      dismiss();
    } else if (active && event.target.closest(".check-in-reminder")) {
      finish({ remindAt: Date.now() + day }, "We’ll remind you tomorrow.", "Check-in snoozed for this visit.");
    }
  });

  dialog.addEventListener("change", event => {
    const field = event.target;
    if (field.name === "mood") dialog.querySelector('[type="submit"]').disabled = false;
    if (field.name !== "support" || !field.checked) return;
    dialog.querySelectorAll('input[name="support"]').forEach(option => {
      if (option !== field && (field.value === "none" || option.value === "none")) option.checked = false;
    });
  });

  dialog.addEventListener("submit", event => {
    event.preventDefault();
    if (!active) return;

    const answers = new FormData(event.target);
    const mood = answers.get("mood");
    if (!mood) return;
    finish({
      submittedAt: Date.now(), mood, support: answers.getAll("support"), notes: answers.get("notes").trim(),
    }, "Thanks. Your check-in is saved.", "Thanks. Your check-in is recorded for this visit.");
  });

  window.addEventListener("focus", update);
  document.addEventListener("visibilitychange", update);
  return { setAccount, update };
}
