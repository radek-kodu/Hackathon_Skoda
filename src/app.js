import { coreLessons, toolkitResources } from "./content.js";
import { bindAccounts, restoreAccount, showLogin, signOut } from "./accounts.js";
import { createWeeklyCheckIn } from "./check-in.js";

const view = document.querySelector("#view");
const auth = document.querySelector("#auth");
const header = document.querySelector(".app-header");
const avatar = document.querySelector(".avatar");
const nav = document.querySelector(".bottom-nav");
const toast = document.querySelector(".toast");
const celebration = document.querySelector("#celebration");
const categories = [
  { id: "people", title: "People leadership", filter: "People", icon: "users-round" },
  { id: "operations", title: "Daily operations", filter: "Operations", icon: "layout-dashboard" },
  { id: "policy", title: "Policies & compliance", filter: "Compliance", icon: "shield-check" },
];
const levels = [
  { name: "Fabia", caption: "Your first drive with Skoda", image: "fabia.jpg", reward: "Leather gloves", art: "gloves", tone: "leather" },
  { name: "Scala", caption: "Navigating the space", image: "scala.jpg", reward: "Racing tyres", art: "tyre", tone: "rubber" },
  { name: "Octavia", caption: "Understanding what’s under the hood", image: "octavia.jpg", reward: "Golden wheel", art: "wheel", tone: "gold" },
  { name: "Superb", caption: "Driving well in a premium car", image: "superb.jpg", reward: "Platinum spoiler", art: "spoiler", tone: "platinum" },
  { name: "Peaq", caption: "Driving like a pro racer!", image: "peaq.jpg", reward: "Diamond gear stick", art: "gear", tone: "diamond" },
];
const leadership = [
  ["Start strong", "by discovering the people, tools, and values that help your team thrive."],
  ["Know your team:", "listen, learn, and build trust from day one."],
  ["Own each challenge", "as a chance to grow your confidence as a leader."],
  ["Develop your skills", "through practical missions and meaningful conversations."],
  ["Achieve more together", "by helping every team member do their best."],
];
const contacts = [
  ["user-round", "Your manager", "For priorities, decisions, and support with challenges you haven't faced before."],
  ["users-round", "People team", "For policy guidance, team wellbeing, and sensitive people matters."],
  ["shield-check", "Safety lead", "For hazards, incidents, and your local reporting process. If there is immediate danger, follow your emergency procedure."],
];
const references = [
  ["message-circle", "One-on-one conversation", "Ask: What’s going well? What’s getting in your way? What support would make the biggest difference?"],
  ["clipboard-list", "Start-of-day huddle", "Share the priority, clarify roles, flag risks, and make space for questions before work begins."],
  ["shield-alert", "When something feels unsafe", "Pause the activity, protect people first, document the facts, and follow your organization’s reporting process."],
  ["scale", "Fair decision check", "Use consistent criteria, listen to all perspectives, and know when to involve HR or your manager."],
];
const toolkitFilters = [
  ["all", "All"], ["intra", "Škoda Space"], ["web", "Škoda websites"], ["ref", "Quick reference"],
];
const resourceIcons = { doc: "file-text", form: "clipboard", guide: "book-open", app: "layout-grid", web: "globe", news: "newspaper" };
const levelModules = levels.map((_, index) => coreLessons.filter(lesson => lesson.level === index));
const manualTitle = "Get to know your team: prepare a team manual";
const oldTitles = {
  "Your first 30 days as a supervisor": "first-90-days",
  "Run your first one-to-one": "first-one-on-one",
  "Open the shift": "daily-huddle",
};
const unsavedValues = new Map();
const expandedLevels = new Set();
const toolkitState = { source: "all", query: "" };
const featuredGuide = coreLessons.find(lesson => lesson.id === "first-90-days");
const featuredLesson = coreLessons.find(lesson => lesson.id === "first-one-on-one");
let account = null;
let lessons = [...coreLessons];
let lastRoute = "";
let toastTimer;

const escapeText = text => String(text).replace(/[&<>"']/g, char => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
})[char]);
const textWithEmphasis = text => escapeText(text).replace(/&lt;(\/?b)&gt;/g, "<$1>");
const icon = name => `<svg class="icon" aria-hidden="true"><use href="assets/icons.svg#${name}"></use></svg>`;
const categoryName = id => categories.find(category => category.id === id).title;
const levelLabel = index => `${levels[index].name} · Level ${index + 1}`;
const huntTaskKey = index => "hunt.task." + index;
const accountStorageKey = key => `supervisor.user.${encodeURIComponent(account.email)}.${key}`;
const weeklyCheckIn = createWeeklyCheckIn({
  readValue, saveValue, icon, positionDialog: positionPhoneDialog,
  notify: message => showToast("circle-check", message),
});

function isComplete(lesson) {
  if (lesson.hunt) return lesson.hunt.every((_, index) => readValue(huntTaskKey(index), false));
  return readValue("complete." + lesson.id, false) === true;
}

function readValue(key, fallback) {
  const scoped = accountStorageKey(key);
  if (unsavedValues.has(scoped)) return unsavedValues.get(scoped);
  try {
    const value = localStorage.getItem(scoped);
    return value === null ? fallback : JSON.parse(value);
  } catch {
    return fallback;
  }
}

function saveValue(key, value) {
  const scoped = accountStorageKey(key);
  try {
    localStorage.setItem(scoped, JSON.stringify(value));
    unsavedValues.delete(scoped);
    return true;
  } catch {
    unsavedValues.set(scoped, value);
    return false;
  }
}

function progress() {
  const start = account.newToSkoda === "no" ? 1 : 0;
  const required = lessons.filter(lesson => lesson.level === undefined || lesson.level >= start);
  const count = required.filter(isComplete).length;
  const counts = levelModules.map((modules, index) => index < start ? modules.length : modules.filter(isComplete).length);
  const completed = counts.map((count, index) => count === levelModules[index].length);
  const firstIncomplete = completed.indexOf(false);
  return {
    count, counts, completed, required, start, allDone: firstIncomplete < 0,
    current: firstIncomplete < 0 ? levels.length - 1 : firstIncomplete,
  };
}

function heading(label, title, description = "") {
  return `<div class="eyebrow">${label}</div><h2>${title}</h2>${description ? `<p class="subtext">${description}</p>` : ""}`;
}

function meter(value, total, label) {
  return `<progress class="meter" aria-label="${escapeText(label)}" value="${value}" max="${total}"></progress>`;
}

function backLink(route, label) {
  return `<a class="back" href="#${route}">${icon("arrow-left")} ${label}</a>`;
}

function lessonLink(lesson, from) {
  return `#lesson/${encodeURIComponent(lesson.id)}?from=${encodeURIComponent(from)}`;
}

function lessonRow(lesson, from, state, { showLevel = true, module = false } = {}) {
  const locked = lesson.level > state.current;
  const complete = lesson.level < state.start || isComplete(lesson);
  const href = lessonLink(lesson, from);
  const label = lesson.level === undefined ? "" : `Level ${lesson.level + 1} · ${levels[lesson.level].name}`;
  const status = locked ? icon("lock") : complete ? icon("check") : "";
  const tile = module
    ? `<span class="module-dot${complete ? " done" : ""}">${status}</span>`
    : `<span class="lesson-icon" data-topic="${lesson.category}">${icon(lesson.icon)}</span>`;

  return `<a class="lesson-row${locked ? " locked-row" : ""}" data-lesson="${lesson.id}" href="${href}">
    ${tile}<span class="row-copy"><strong>${escapeText(lesson.title)}</strong>
    ${showLevel && label ? `<span class="level-tag">${locked ? status : ""}${label}</span>` : ""}
    <small>${categoryName(lesson.category)} · ${lesson.duration}${complete ? ' · <span class="completion-label">Completed</span>' : ""}</small>
    </span><span class="row-arrow">${icon("chevron-right")}</span></a>`;
}

function showHome(state) {
  const current = state.current;
  const remaining = levelModules[current].length - state.counts[current];
  const next = levels[current + 1];
  const suffix = state.allDone ? "All levels complete!"
    : `${remaining} more to ${next ? "unlock " + next.name : "complete " + levels[current].name}`;
  const nextLesson = coreLessons.find(lesson => lesson.level >= state.start && lesson.level <= current && !isComplete(lesson));
  const journey = state.allDone
    ? `<a class="journey-action done" href="#path">${icon("car")} You’re ready to take the wheel and lead with confidence at Škoda</a>`
    : `<a class="journey-action" href="${lessonLink(nextLesson, "home")}">${state.count ? "Complete your journey" : "Start your journey"} ${icon("arrow-right")}</a>`;
  const greeting = `Hi ${escapeText(account.name.split(/\s+/)[0])} · ${escapeText(account.team)}`;
  view.innerHTML = heading(greeting, "Welcome to<br>your next chapter.",
    "The essentials you need to support your people, run the day, and make sound decisions.") + `
    <section class="card progress-card">
      <a class="progress-open" href="#progress">
        <span class="progress-top"><strong>Your progress</strong><span class="badge">${levelLabel(current)}</span></span>
        ${meter(state.count, state.required.length, "Lessons completed")}
        <span class="progress-caption">${state.count} of ${state.required.length} lessons completed · ${suffix}</span>
      </a>
      ${journey}
    </section>
    ${garage(state)}
    <article class="hero">
      <img src="assets/hero-supervisors.jpg" alt="Two supervisors discussing a tablet on a car assembly floor">
      <div class="hero-content">
        <div class="eyebrow">Start here · ${featuredGuide.duration} read</div>
        <h3>${featuredGuide.title}</h3>
        <a class="pill" href="${lessonLink(featuredGuide, "home")}">Explore the guide ${icon("arrow-up-right")}</a>
      </div>
    </article>
    <div class="section-head"><h3>Explore the essentials</h3><a class="text-link" href="#learn">See all</a></div>
    <div class="topic-grid">
      ${categories.map(topic => `<a class="topic-card" data-topic="${topic.id}" href="#learn/${topic.id}">
        ${icon(topic.icon)}<span>${escapeText(topic.title.replace(/ [^ ]+$/, ""))}<br>${escapeText(topic.title.split(" ").pop())}</span>
      </a>`).join("")}
    </div>
    <div class="section-head"><h3>A good place to begin</h3></div>
    ${lessonRow(featuredLesson, "home", state, { showLevel: false })}`;
}

function showCatalogue(category, state) {
  const route = category ? "learn/" + category : "learn";
  const filters = [{ id: "", filter: "All topics" }, ...categories];
  const shown = lessons.filter(lesson => !category || lesson.category === category);
  view.innerHTML = heading("Learning library", "Learn what matters.",
    "Short, useful guides for the moments that come up most often.") + `
    <nav class="filters" aria-label="Lesson topics">${filters.map(({ id, filter }) => `
      <a class="filter" href="#learn${id ? "/" + id : ""}" aria-current="${id === category}">${filter}</a>`).join("")}
    </nav>
    <div class="lesson-list">${shown.map(lesson => lessonRow(lesson, route, state)).join("")}</div>`;
}

function leadershipCard(note) {
  return `<section class="card guide-card">
    <h3>The SKODA way to lead</h3><p class="card-note">${note}</p>
    <ul class="guide-list">${leadership.map(([title, detail]) => `<li>
      <span class="guide-letter" aria-hidden="true">${title[0]}</span>
      <span><strong>${title}</strong> ${detail}</span>
    </li>`).join("")}</ul>
  </section>`;
}

function levelProgress(index, state) {
  const total = levelModules[index].length;
  const count = state.counts[index];
  const label = index < state.start ? "Completed · Your first drive is already completed"
    : index > state.current ? `Locked · finish ${levels[index - 1].name} first`
    : count === 0 ? `Not started · 0 / ${total} modules` : `${count} / ${total} modules completed`;
  return `<span class="level-label">${label}</span>${meter(count, total, `${levels[index].name} level progress`)}`;
}

function levelStatus(index, state) {
  if (state.completed[index]) return "complete";
  return index === state.current ? "current" : "locked";
}

function showProgress(state) {
  view.innerHTML = backLink("home", "Back to home") +
    heading("Your leadership journey", "Every step forward.", "Complete lesson quick checks to move through all five levels.") +
    leadershipCard("Five reminders to carry with you as you progress.") + `
    <div class="level-cards">${levels.map((level, index) => `
      <article class="card level-card ${levelStatus(index, state)}">
        <img src="assets/${level.image}" alt="" loading="lazy">
        <div class="level-text"><div class="eyebrow">Level ${index + 1}</div><strong>${level.name}</strong>
          <small>${state.completed[index] ? "Completed" : index === state.current ? "Current level" : "Locked"}</small>
          ${levelProgress(index, state)}
        </div>
      </article>`).join("")}</div>`;
}

function showPath(state) {
  view.innerHTML = heading("Made for your starting point", "There’s more than<br>one way to begin.",
    "Use the topics in the order that fits your experience. Everyone benefits from a shared foundation.") +
    leadershipCard("Five reminders to carry with you at every level.") + `
    <section class="card journey-card">
      <div class="progress-top"><h3>Your level journey</h3><span class="badge">${levelLabel(state.current)}</span></div>
      <p class="card-note">Finish unique lesson quick checks to unlock each level.</p>
      <ul class="level-list">${levels.map((level, index) => {
        const open = expandedLevels.has(index);
        const status = levelStatus(index, state);
        const dot = status === "locked" ? icon("lock") : status === "complete" ? icon("check") : index + 1;
        return `<li class="${status}">
          <button type="button" class="level-head" data-level="${index}" aria-expanded="${open}" aria-controls="level-${index}">
            <span class="level-dot" aria-hidden="true">${dot}</span>
            <span class="level-text"><strong>${level.name}</strong><small>${level.caption}</small>${levelProgress(index, state)}</span>
            <span class="level-chev">${icon("chevron-down")}</span>
          </button>
          <div class="level-modules" id="level-${index}" ${open ? "" : "hidden"}>
            ${levelModules[index].map(lesson => lessonRow(lesson, "path", state, { showLevel: false, module: true })).join("")}
          </div>
        </li>`;
      }).join("")}</ul>
    </section>
    ${garage(state)}
    <a class="pill browse" href="#learn">Browse learning ${icon("arrow-right")}</a>
    <section class="card account-card" aria-label="Your account">
      <div><h3>${escapeText(account.name)}</h3>
        <small class="card-note">${escapeText(account.email)} · ${escapeText(account.team)} ·
          ${state.start ? "Experienced at Škoda, starts at Level 2" : "New to Škoda"}</small></div>
      <button class="pill" id="sign-out" type="button">Sign out</button>
    </section>`;
}

function showProfile(state) {
  const startingPoint = state.start ? "Experienced at Škoda" : "New to Škoda";
  view.innerHTML = `<h2>Your profile</h2>
    <section class="card profile-card" aria-labelledby="profile-name">
      <div class="profile-identity">
        <span class="profile-avatar">${icon("user-round")}</span>
        <h3 id="profile-name">${escapeText(account.name)}</h3>
      </div>
      <dl class="profile-details">
        <div><dt>Company email</dt><dd>${escapeText(account.email)}</dd></div>
        <div><dt>Team</dt><dd>${escapeText(account.team)}</dd></div>
        <div><dt>Starting point</dt><dd>${startingPoint} · ${levels[state.start].name}</dd></div>
        <div><dt>Current level</dt><dd>${levelLabel(state.current)}</dd></div>
      </dl>
      <button class="auth-submit" id="sign-out" type="button">Sign out</button>
    </section>
    <p class="profile-foot">the rubber duck has approved this message</p>`;
}

function referenceCard([name, title, description]) {
  return `<article class="card reference-card"><h3>${icon(name)}${escapeText(title)}</h3><p>${escapeText(description)}</p></article>`;
}

function showContacts() {
  view.innerHTML = heading("People to turn to", "You're not leading alone.",
    "Use these prompts to find the right person in your organisation. Check your internal directory for current contact details.") +
    contacts.map(referenceCard).join("") + `
    <article class="card reference-card" id="facility-head" tabindex="-1">
      <h3>${icon("building-2")} Facility head</h3>
      <p>Show your cafeteria voucher code to collect your 100 points, a bag of coffee beans and merch. Also your contact for workplace, equipment and building questions.</p>
    </article>`;
}

function rewardMedal(level, earned) {
  return `<span class="reward-medal ${level.tone}${earned ? " earned" : ""}">${icon("badge-" + level.art)}</span>`;
}

function voucherMarkup() {
  let code = readValue("voucher", "");
  if (!code) {
    code = String(crypto.getRandomValues(new Uint32Array(1))[0] % 1_000_000).padStart(6, "0");
    saveValue("voucher", code);
  }
  return `<div class="voucher">
      <div><small>Škoda cafeteria</small><strong>100 points</strong><small>For ${escapeText(account.name)}</small></div>
      <div><small>Voucher code</small><code aria-label="Voucher code ${code.split("").join(" ")}">${code.slice(0, 3)} ${code.slice(3)}</code></div>
    </div>
    <p class="voucher-gift">${icon("gift")} A bag of coffee beans and some merch is waiting for you</p>
    <a class="pill browse facility-link" href="#contacts/facility">Contact your facility head</a>`;
}

function garage(state) {
  const earned = state.completed.filter(Boolean).length;
  return `<section class="card garage" aria-label="Your rewards">
    <div class="progress-top"><h3>Your garage</h3><span class="badge">${earned} / ${levels.length} badges</span></div>
    <div class="garage-grid">${levels.map((level, index) => {
      const unlocked = state.completed[index];
      const status = index < state.start ? "Completed" : unlocked ? "Earned" : level.name;
      return `<button class="reward-button${unlocked ? " earned" : ""}" type="button" data-reward="${index}"
        aria-label="${level.reward}, ${unlocked ? status.toLowerCase() : "not earned yet"}">
        ${rewardMedal(level, unlocked)}<span><strong>${level.reward}</strong><small>${status}</small></span>
      </button>`;
    }).join("")}</div>
    ${state.allDone ? voucherMarkup() : '<p class="card-note">Collect a car-part badge for every level. Finish the whole journey to unlock a 100-point cafeteria voucher.</p>'}
  </section>`;
}

function positionPhoneDialog(dialog) {
  const phone = document.querySelector(".phone").getBoundingClientRect();
  dialog.style.left = `${phone.left + phone.width / 2}px`;
  dialog.style.setProperty("--phone-center", `${phone.top + phone.height / 2}px`);
  dialog.style.setProperty("--phone-bottom", `${Math.max(0, innerHeight - phone.bottom) + 10}px`);
}

function openCelebration(reward, markup) {
  celebration.dataset.owner = account.email;
  celebration.dataset.reward = reward;
  celebration.innerHTML = markup;
  positionPhoneDialog(celebration);
  celebration.showModal();
}

function showCelebration(state) {
  if (!account || document.querySelector("dialog[open]")) return;
  if (state.start > 0 && !readValue("celebrated.fabia-credit", false)) {
    openCelebration("fabia-credit", `<h2 id="celebration-title">Level-1 already completed. Keep going!</h2>
      <form method="dialog"><button class="auth-submit" autofocus>OK</button></form>`);
    return;
  }
  const index = state.completed.findIndex((earned, index) => index >= state.start && earned && !readValue("celebrated." + index, false));
  const final = index < 0 && state.allDone && !readValue("celebrated.journey", false);
  if (index < 0 && !final) return;
  const level = levels[index];
  const markup = final
    ? `<span class="reward-medal earned gold">${icon("gift")}</span><div class="eyebrow">Journey complete</div>
      <h2 id="celebration-title">Mission accomplished!</h2><p class="subtext">All five badges in your garage. Here’s your 100-point cafeteria voucher.</p>
      ${voucherMarkup()}<form method="dialog"><button class="auth-submit" autofocus>Close</button></form>`
    : `${rewardMedal(level, true)}<div class="eyebrow">Level ${index + 1} · ${level.name} complete</div>
      <h2 id="celebration-title">${level.reward} earned!</h2><p class="subtext">You finished every module in ${level.name}.</p>
      <form method="dialog"><button class="auth-submit" autofocus>Keep going</button></form>`;
  openCelebration(final ? "journey" : String(index), markup);
}

celebration.addEventListener("close", () => {
  if (!account || account.email !== celebration.dataset.owner) return;
  saveValue("celebrated." + celebration.dataset.reward, true);
  showCelebration(progress());
  weeklyCheckIn.update();
});
celebration.addEventListener("click", event => {
  if (event.target.closest(".facility-link")) celebration.close();
});
window.addEventListener("resize", () => {
  const dialog = document.querySelector(".phone dialog[open]");
  if (dialog) positionPhoneDialog(dialog);
});

function highlight(text, query) {
  const start = query ? text.toLowerCase().indexOf(query) : -1;
  if (start < 0) return escapeText(text);
  const end = start + query.length;
  return `${escapeText(text.slice(0, start))}<mark>${escapeText(text.slice(start, end))}</mark>${escapeText(text.slice(end))}`;
}

function resourceRow(resource, query) {
  const content = `<span class="lesson-icon">${icon(resourceIcons[resource.icon])}</span>
    <span class="row-copy"><strong>${highlight(resource.title, query)}</strong>
    <small>${highlight(resource.description, query)}</small><small class="resource-meta">${escapeText(resource.meta)}</small></span>`;
  if (resource.url) {
    return `<a class="resource-row" href="${escapeText(resource.url)}" target="_blank" rel="noopener">${content}
      <span class="row-arrow">${icon("arrow-up-right")}</span></a>`;
  }
  return `<button type="button" class="resource-row" data-demo="${escapeText(resource.title)}">${content}
    <span class="row-arrow">${icon("chevron-right")}</span></button>`;
}

function updateToolkit() {
  const { source, query } = toolkitState;
  const term = query.trim().toLowerCase();
  const matches = text => text.toLowerCase().includes(term);
  const quick = source === "all" || source === "ref" ? references.filter(item => matches(item.slice(1).join(" "))) : [];
  const resources = toolkitResources.filter(item => (source === "all" || item.source === source) &&
    matches([item.title, item.description, item.meta, item.keywords].join(" ")));
  const groups = new Map();
  resources.forEach(item => {
    if (!groups.has(item.group)) groups.set(item.group, []);
    groups.get(item.group).push(item);
  });
  view.querySelector(".clear").hidden = !query;
  view.querySelectorAll("[data-source]").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.source === source)));
  view.querySelector("#resources").innerHTML =
    (quick.length ? `<section><div class="group-head"><h3>Quick reference</h3></div>${quick.map(referenceCard).join("")}</section>` : "") +
    [...groups].map(([group, items]) => `<section><div class="group-head"><h3>${escapeText(group)}</h3>
      <span class="badge">${items[0].source === "web" ? "Public site" : "Škoda Space · demo"}</span></div>
      ${items.map(item => resourceRow(item, term)).join("")}</section>`).join("");
  view.querySelector("#toolkit-empty").hidden = quick.length + resources.length > 0;
  view.querySelector("#resource-count").textContent = `${quick.length + resources.length} resources`;
}

function showToolkit() {
  view.innerHTML = heading("Quick reference", "Keep the useful<br>stuff close.",
    "Simple prompts to use during a busy shift or an important conversation.") + `
    <div class="search">${icon("search")}<input type="search" id="toolkit-search" aria-label="Search the toolkit"
      placeholder="Search documents, forms, guides…" autocomplete="off">
      <button class="clear" type="button" aria-label="Clear search" hidden>${icon("x")}</button>
    </div>
    <div class="filters toolkit-filters" aria-label="Resource types" role="group">
      ${toolkitFilters.map(([id, title]) => `<button type="button" class="filter" data-source="${id}" aria-pressed="false">${title}</button>`).join("")}
    </div>
    <span id="resource-count" class="sr-only" role="status"></span>
    <div id="resources"></div>
    <p class="card empty" id="toolkit-empty" hidden>No matches. Try another word, like “vacation” or “safety”, or ask ŠkoPilot in Škoda Space.</p>
    <p class="profile-foot">Škoda Space links are a demo. Škoda website links open the public sites.</p>`;
  const input = view.querySelector("#toolkit-search");
  input.value = toolkitState.query;
  input.addEventListener("input", () => {
    toolkitState.query = input.value;
    updateToolkit();
  });
  view.querySelector(".clear").addEventListener("click", () => {
    input.value = "";
    toolkitState.query = "";
    updateToolkit();
    input.focus();
  });
  updateToolkit();
}

function bulletList(items) {
  return `<ul>${items.map(item => `<li>${textWithEmphasis(item)}</li>`).join("")}</ul>`;
}

function lessonDeck(deck) {
  if (!deck) return "";
  return `<section class="card deck detail-section" aria-label="Presentation">
    <div class="progress-top"><span class="eyebrow">Presentation</span>${icon("presentation")}</div>
    <h3>${escapeText(deck.title)}</h3><p>${escapeText(deck.lead)}</p>
    ${(deck.tools || []).map(tool => `<div class="tool-tile">
      <strong><span class="badge">${escapeText(tool.b)}</span>${escapeText(tool.name)}</strong>
      <small>${escapeText(tool.sub)}</small>${tool.about ? `<p>${escapeText(tool.about)}</p>` : ""}${bulletList(tool.use)}
    </div>`).join("")}
    ${(deck.groups || []).map(group => `<div class="deck-group"><strong>${escapeText(group.h)}</strong>
      ${bulletList(group.items)}</div>`).join("")}
    <div class="deck-reco"><strong>Recommendation for managers</strong><p>${textWithEmphasis(deck.reco)}</p></div>
    ${deck.note ? `<p class="deck-note">${escapeText(deck.note)}</p>` : ""}
    <footer>${escapeText(deck.label)}</footer>
  </section>`;
}

function bindQuiz(lesson) {
  const box = view.querySelector(".quiz");
  const feedback = box.querySelector(".quiz-feedback");
  const questions = lesson.questions;
  const answered = new Set();
  const multi = questions.length > 1;

  box.addEventListener("click", event => {
    const button = event.target.closest("[data-answer]");
    if (!button) return;
    const group = button.closest(".quiz-question");
    const index = Number(group.dataset.question);
    const question = questions[index];
    const correct = Number(button.dataset.answer) === question.correct;

    group.querySelectorAll(".answer").forEach(choice => {
      choice.classList.remove("correct", "wrong");
      choice.setAttribute("aria-pressed", String(choice === button));
    });
    button.classList.add(correct ? "correct" : "wrong");

    if (correct) answered.add(index);
    const justCompleted = answered.size === questions.length && !isComplete(lesson);
    if (justCompleted) saveValue("complete." + lesson.id, true);

    const retry = "Not quite. Try another answer.";
    if (multi) {
      const explanation = group.querySelector(".feedback");
      explanation.textContent = correct ? question.why : retry;
      explanation.classList.toggle("wrong", !correct);
      feedback.textContent = answered.size === questions.length
        ? "All correct. Lesson completed!" : `${answered.size} of ${questions.length} answered correctly`;
    } else {
      feedback.textContent = correct ? "Exactly right. Lesson completed! Keep this in mind as you lead." : retry;
      feedback.classList.toggle("wrong", !correct);
    }
    if (justCompleted) refreshLessonProgress();
  });
}

function quizMarkup(lesson) {
  const multi = lesson.questions.length > 1;
  return `<section class="card quiz"><div class="eyebrow">Quick check</div>
    ${multi ? `<h3>${lesson.questions.length} questions · answer all to complete</h3>` : ""}
    ${lesson.questions.map((question, index) => `<div class="quiz-question" data-question="${index}">
      ${multi ? `<span class="eyebrow">Question ${index + 1}</span>` : ""}
      <${multi ? "h4" : "h3"}>${escapeText(question.q)}</${multi ? "h4" : "h3"}>
      ${question.answers.map((answer, position) => `<button type="button" class="answer" data-answer="${position}" aria-pressed="false">${escapeText(answer)}</button>`).join("")}
      ${multi ? '<p class="feedback" role="status"></p>' : ""}
    </div>`).join("")}
    <p class="feedback quiz-feedback" role="status">${isComplete(lesson) ? "Lesson completed." : ""}</p>
  </section>`;
}

function checklistMarkup(checklist) {
  if (!checklist) return "";
  return `<section class="card checklist detail-section">
    <span class="badge checklist-count" role="status"></span><div class="eyebrow">Practical checklist</div>
    <h3>${escapeText(checklist.title)}</h3><p class="subtext">${escapeText(checklist.sub)}</p>
    ${checklist.items.map((item, index) => `<button type="button" class="check-item" data-check="${index}" aria-pressed="false">
      <span class="module-dot" aria-hidden="true">${icon("check")}</span>
      <span class="row-copy"><strong>${escapeText(item.t)}</strong><small>${escapeText(item.d)}</small></span>
    </button>`).join("")}
  </section>`;
}

function bindChecklist(lesson) {
  const box = view.querySelector(".checklist");
  const buttons = [...box.querySelectorAll("[data-check]")];
  const key = button => `check.${lesson.id}.${button.dataset.check}`;
  function update() {
    let count = 0;
    buttons.forEach(button => {
      const checked = readValue(key(button), false);
      if (checked) count++;
      button.setAttribute("aria-pressed", String(checked));
    });
    box.querySelector(".checklist-count").textContent = `${count} / ${buttons.length}`;
  }
  box.addEventListener("click", event => {
    const button = event.target.closest("[data-check]");
    if (!button) return;
    saveValue(key(button), !readValue(key(button), false));
    update();
  });
  update();
}

function huntMarkup(lesson) {
  return `<section class="detail-section" aria-label="Scavenger hunt">
    <div class="card hunt-progress">
      <div class="progress-top"><span class="eyebrow">Your progress</span><strong class="hunt-count"></strong></div>
      <div class="hunt-track" role="progressbar" aria-label="Scavenger hunt tasks" aria-valuemin="0" aria-valuemax="${lesson.hunt.length}">
        ${lesson.hunt.map(() => "<span></span>").join("")}
      </div>
      <p class="subtext hunt-message" role="status"></p>
    </div>
    ${lesson.hunt.map((task, index) => `<article class="card hunt-task" data-task="${index}">
      <div class="task-head"><button type="button" class="task-check" aria-label="Mark task ${index + 1} done" aria-pressed="false">${icon("check")}</button>
        <div><div class="eyebrow">Task ${index + 1} · ${escapeText(task.kind)}</div><h3>${escapeText(task.title)}</h3></div>
      </div>
      <p class="subtext">${escapeText(task.task)}</p>
      <p class="subtext"><strong>Your mission:</strong> ${escapeText(task.clue)}</p>
      <textarea aria-label="Notes for task ${index + 1}" placeholder="Notes: who you met, what you learned, one tip…"></textarea>
      <p class="hunt-saved" role="status"></p>
    </article>`).join("")}
  </section>`;
}

function bindHunt() {
  const tasks = [...view.querySelectorAll("[data-task]")];
  function update() {
    const count = tasks.filter(task => readValue(huntTaskKey(task.dataset.task), false)).length;
    const total = tasks.length;
    const complete = count === total;
    view.querySelector(".hunt-count").textContent = `${count} / ${total}`;
    const track = view.querySelector(".hunt-track");
    track.setAttribute("aria-valuenow", count);
    [...track.children].forEach((segment, index) => segment.classList.toggle("done", index < count));
    view.querySelector(".hunt-message").textContent = complete ? "Hunt complete! Great work building your network."
      : count === 0 ? "Start with any task – order doesn’t matter." : `${total - count} to go. Keep exploring.`;
  }
  tasks.forEach(task => {
    const toggle = task.querySelector(".task-check");
    const notes = task.querySelector("textarea");
    const feedback = task.querySelector(".hunt-saved");
    const key = huntTaskKey(task.dataset.task);
    const noteKey = `hunt.note.${task.dataset.task}`;
    let timer;
    toggle.setAttribute("aria-pressed", String(readValue(key, false)));
    toggle.addEventListener("click", () => {
      const checked = !readValue(key, false);
      saveValue(key, checked);
      toggle.setAttribute("aria-pressed", String(checked));
      update();
      refreshLessonProgress();
    });
    notes.value = readValue(noteKey, "");
    notes.addEventListener("input", () => {
      feedback.textContent = saveValue(noteKey, notes.value) ? "Saved on this device" : "Saved for this visit";
      clearTimeout(timer);
      timer = setTimeout(() => { feedback.textContent = ""; }, 1600);
    });
  });
  update();
}

function upNext(lesson, from, state) {
  const index = coreLessons.indexOf(lesson);
  const ordered = [...coreLessons.slice(index + 1), ...coreLessons.slice(0, Math.max(index, 0))];
  const next = ordered.find(candidate => candidate.level >= state.start && candidate.level <= state.current && !isComplete(candidate));
  if (state.allDone) {
    return `<section class="card up-next"><div class="eyebrow">Journey complete</div>
      <h3>You’ve finished every module.</h3><p class="card-note">Your garage is full and your cafeteria voucher is waiting on Home.</p>
      <a class="pill browse" href="#home">See my rewards ${icon("arrow-right")}</a></section>`;
  }
  if (!next) {
    return `<section class="card up-next"><div class="eyebrow">Almost there</div>
      <h3>Finish this module’s activity to move on.</h3>
      <a class="pill browse" href="#path">View my path ${icon("arrow-right")}</a></section>`;
  }
  return `<section class="card up-next"><div class="eyebrow">Up next</div><h3>${escapeText(next.title)}</h3>
    <p class="card-note">${levelLabel(next.level)} · ${next.duration}</p>
    <a class="pill browse continue-learning" href="${lessonLink(next, from)}">Continue learning ${icon("arrow-right")}</a>
    <a class="text-link" href="#path">View my path</a></section>`;
}

function refreshLessonProgress() {
  const state = progress();
  const next = view.querySelector("#lesson-next");
  next.innerHTML = upNext(findLesson(next.dataset.currentLesson), next.dataset.origin, state);
  showCelebration(state);
}

function showLesson(lesson, from) {
  const duration = lesson.hunt ? lesson.duration : lesson.duration + " read";
  const label = lesson.level === undefined ? "Practical guide" : `Level ${lesson.level + 1} · ${levels[lesson.level].name} module`;
  const media = lesson.id === "vacation-approvals"
    ? `<section class="lesson-video" aria-labelledby="vacation-video-title">
        <h3 id="vacation-video-title">Watch the vacation approvals summary</h3>
        <video controls playsinline preload="metadata" src="media/vacation-approvals.mp4" aria-labelledby="vacation-video-title">
          You can read the lesson below.
        </video>
        <p class="subtext video-unavailable" role="status" hidden>The video is unavailable. You can read the lesson below.</p>
      </section>`
    : `<div class="detail-banner" data-topic="${lesson.category}">${icon(lesson.icon)}</div>`;
  view.innerHTML = backLink(from, "Back to learning") +
    heading(categoryName(lesson.category), escapeText(lesson.title), `${duration} · ${label}`) + `
    ${media}
    <p class="subtext lesson-intro">${escapeText(lesson.intro)}</p>
    ${lessonDeck(lesson.deck)}
    ${checklistMarkup(lesson.checklist)}
    ${lesson.actions.length ? `<section class="detail-section"><h3>Put it into practice</h3>
      <ul class="action-list">${lesson.actions.map(action => `<li>${icon("circle-check")}<span>${textWithEmphasis(action)}</span></li>`).join("")}</ul></section>` : ""}
    ${lesson.hunt ? huntMarkup(lesson) : quizMarkup(lesson)}
    <div id="lesson-next" data-current-lesson="${lesson.id}" data-origin="${from}">${upNext(lesson, from, progress())}</div>`;
  const videoSection = view.querySelector(".lesson-video");
  if (videoSection) {
    const player = videoSection.querySelector("video");
    player.addEventListener("error", () => {
      player.hidden = true;
      videoSection.querySelector(".video-unavailable").hidden = false;
    }, { once: true });
  }
  if (lesson.hunt) bindHunt();
  else bindQuiz(lesson);
  if (lesson.checklist) bindChecklist(lesson);
}

function showToast(symbol, html) {
  clearTimeout(toastTimer);
  toast.innerHTML = `${icon(symbol)}<span>${html}</span>`;
  toastTimer = setTimeout(() => { toast.textContent = ""; }, 3000);
}

function lockMessage(lesson) {
  return `<strong>${levels[lesson.level].name} is locked.</strong> Finish all ${levels[lesson.level - 1].name} modules to unlock it.`;
}

function findLesson(id) {
  const canonical = Object.prototype.hasOwnProperty.call(oldTitles, id) ? oldTitles[id] : id;
  return lessons.find(lesson => lesson.id === canonical || lesson.title === canonical);
}

function decode(value = "") {
  try {
    return decodeURIComponent(value);
  } catch {
    return "";
  }
}

function readCategory(value) {
  const category = categories.find(item => value === item.id || value === item.title);
  return category ? category.id : "";
}

function backRoute(query) {
  const from = new URLSearchParams(query).get("from") || "learn";
  return /^(home|profile|path|learn(?:\/(people|operations|policy))?)$/.test(from) ? from : "learn";
}

function render(focus = true) {
  if (!account) return;
  const [route, query] = (location.hash.slice(1) || "home").split("?");
  const [page, item] = route.split("/");
  const state = progress();

  if (page === "lesson") {
    const lesson = findLesson(decode(item));
    if (!lesson || lesson.level > state.current) {
      history.replaceState(null, "", "#" + backRoute(query));
      render(focus);
      if (lesson) showToast("lock", lockMessage(lesson));
      return;
    }
    showLesson(lesson, backRoute(query));
  } else if (page === "learn") {
    showCatalogue(readCategory(decode(item)), state);
  } else if (page === "path") {
    showPath(state);
  } else if (page === "profile") {
    showProfile(state);
  } else if (page === "contacts") {
    showContacts();
  } else if (page === "toolkit") {
    showToolkit();
  } else if (page === "progress") {
    showProgress(state);
  } else {
    showHome(state);
  }

  view.dataset.page = page;
  nav.querySelectorAll("a").forEach(link => {
    if (link.hash === "#" + page) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  if (page === "profile") avatar.setAttribute("aria-current", "page");
  else avatar.removeAttribute("aria-current");

  toast.textContent = "";
  view.scrollTop = 0;
  if (page === "contacts" && item === "facility") {
    view.querySelector("#facility-head").focus();
    view.querySelector("#facility-head").scrollIntoView({ block: "nearest" });
  } else if (focus) {
    const target = page === "learn" && lastRoute.startsWith("learn") && route !== lastRoute
      ? view.querySelector('.filter[aria-current="true"]') : view;
    target.focus({ preventScroll: true });
  }
  lastRoute = route;
  showCelebration(state);
  weeklyCheckIn.update();
}

view.addEventListener("click", event => {
  if (event.target.closest("#sign-out")) {
    signOut();
    setAccount(null);
    return;
  }
  const reward = event.target.closest("[data-reward]");
  if (reward) {
    const index = Number(reward.dataset.reward);
    const level = levels[index];
    const state = progress();
    const message = index < state.start ? "Your first drive is already completed."
      : state.completed[index] ? `Earned for finishing ${level.name}.` : `Unlocks when you finish ${level.name}.`;
    showToast("gift", `<strong>${level.reward}.</strong> ${message}`);
    return;
  }
  const lessonLink = event.target.closest("[data-lesson]");
  if (lessonLink) {
    const lesson = findLesson(lessonLink.dataset.lesson);
    if (lesson.level > progress().current) {
      event.preventDefault();
      showToast("lock", lockMessage(lesson));
    }
    return;
  }
  const level = event.target.closest("[data-level]");
  if (level) {
    const index = Number(level.dataset.level);
    const open = !expandedLevels.has(index);
    if (open) expandedLevels.add(index);
    else expandedLevels.delete(index);
    level.setAttribute("aria-expanded", String(open));
    document.getElementById(level.getAttribute("aria-controls")).hidden = !open;
    return;
  }
  const filter = event.target.closest("[data-source]");
  if (filter) {
    toolkitState.source = filter.dataset.source;
    updateToolkit();
    return;
  }
  const demo = event.target.closest("[data-demo]");
  if (demo) {
    showToast("circle-alert", `<strong>Demo link.</strong> “${escapeText(demo.dataset.demo)}” will open in Škoda Space once the intranet address is added.`);
  }
});

async function loadTeamManual() {
  try {
    const response = await fetch("catalogue.json", { cache: "no-cache" });
    if (!response.ok) return;
    const data = await response.json();
    const imported = data.find(item => item[0] === manualTitle);
    if (!imported) return;
    lessons.push({
      id: "team-manual", title: manualTitle, category: "people", duration: "5 min", icon: "book-open-check",
      intro: imported[2], actions: [],
      questions: [{
        q: "How should you follow up after the team manual workshop?",
        answers: ["Agree on an owner and a review date", "Leave next steps open", "Skip the discussion"],
        correct: 0,
      }],
    });
  } catch {
    // The nine onboarding modules also work without an imported catalogue.
  }
}

function setAccount(profile, goHome = true) {
  account = profile;
  weeklyCheckIn.setAccount(profile);
  if (celebration.open) {
    delete celebration.dataset.owner;
    celebration.close();
  }
  expandedLevels.clear();
  toolkitState.source = "all";
  toolkitState.query = "";
  auth.hidden = Boolean(account);
  [view, header, nav].forEach(element => { element.hidden = !account; });
  if (goHome) history.replaceState(null, "", "#home");
  if (account) {
    expandedLevels.add(progress().current);
    render(goHome);
  } else {
    view.textContent = "";
    toast.textContent = "";
    showLogin();
    if (goHome) auth.focus();
  }
}

async function start() {
  const catalogue = loadTeamManual();
  bindAccounts(async profile => {
    await catalogue;
    setAccount(profile);
  });
  const restored = restoreAccount();
  if (restored) {
    auth.inert = true;
    await catalogue;
    setAccount(restored, false);
    auth.inert = false;
  }
  window.addEventListener("hashchange", () => render());
}

start();
