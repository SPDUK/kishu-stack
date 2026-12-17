import { renderSample } from "./samples.mjs";
import { getScenario, getCommand, getInstallCommand, createDemoController } from "./demo-engine.mjs";
const $ = (selector) => document.querySelector(selector);
const icon = (name) => '<svg class="icon" aria-hidden="true"><use href="#i-' + name + '"/></svg>';
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
const roleNames = { router: "Kishu router", planner: "Planner", designer: "Designer", implementer: "Implementer", reviewer: "Reviewer" };
const shortNames = { router: "Route", planner: "Plan", designer: "Design", implementer: "Build", reviewer: "Review" };
const symbols = { router: "terminal", planner: "plan", designer: "design", implementer: "code", reviewer: "verify" };
let host = "codex";
let toastTimer;
let renderedScenario;
let renderedDetail;
let detailAnimation;
function announce(message) { $("#announcement").textContent = message; }
function toast(message) {
  clearTimeout(toastTimer);
  $("#toast").textContent = message;
  $("#toast").classList.add("visible");
  announce(message);
  toastTimer = setTimeout(() => $("#toast").classList.remove("visible"), 2600);
}
async function copy(text, button) {
  try {
    if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(text);
    else {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      textarea.setAttribute("readonly", "");
      document.body.append(textarea);
      textarea.select();
      let copied;
      try { copied = document.execCommand("copy"); }
      finally { textarea.remove(); button?.focus({ preventScroll: true }); }
      if (!copied) throw new Error("Clipboard unavailable");
    }
    toast("Copied. Ready for your next chat.");
  } catch { toast("Clipboard unavailable. Select and copy the text directly."); }
}
function updateDetail(html, key) {
  if (renderedDetail === key) return;
  const hasPrevious = renderedDetail !== undefined;
  renderedDetail = key;
  detailAnimation?.cancel();
  $("#handoff-content").innerHTML = html;
  if (hasPrevious && !motion.matches) {
    detailAnimation = $("#handoff-content").animate([
      { opacity: .35, transform: "translateX(10px)", clipPath: "inset(0 0 0 8px)" },
      { opacity: 1, transform: "translateX(0)", clipPath: "inset(0 0 0 0)" },
    ], { duration: 360, easing: "cubic-bezier(.16,1,.3,1)" });
  }
}
function renderDemo(state) {
  const scenario = getScenario(state.scenarioId);
  const complete = state.status === "complete";
  const running = state.status === "running";
  const index = Math.max(0, state.phaseIndex);
  const phase = scenario.phases[index];
  document.querySelectorAll("[data-scenario]").forEach((tab) => {
    const selected = tab.dataset.scenario === state.scenarioId;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
  });
  $("#demo-panel").setAttribute("aria-labelledby", "tab-" + state.scenarioId);
  $("#scenario-prompt").textContent = scenario.prompt;
  $("#route-label").textContent = scenario.route;
  $("#workflow-state").textContent = complete ? "Complete" : running ? "Playing" : state.status === "paused" ? "Paused" : "Ready";
  $("#run-demo").innerHTML = icon(running ? "pause" : complete ? "replay" : "play") + "<span>" + (running ? "Pause flow" : complete ? "Replay flow" : state.status === "paused" ? "Resume flow" : "Play the flow") + "</span>";
  if (renderedScenario !== state.scenarioId) {
    renderedScenario = state.scenarioId;
    $("#workflow-steps").innerHTML = scenario.phases.map((step, i) =>
      '<li><button class="step-button" data-step="' + i + '" aria-controls="demo-detail">' +
      '<span class="step-symbol">' + icon(symbols[step.role]) + icon("check") + '</span>' +
      '<span class="step-text"><strong>' + roleNames[step.role] + '</strong>' +
      '<strong class="compact" aria-hidden="true">' + shortNames[step.role] + '</strong><small>' +
      escapeHtml(step.action) + '</small></span></button></li>'
    ).join("");
    document.querySelectorAll("[data-step]").forEach((button) => button.addEventListener("click", () => controller.seek(Number(button.dataset.step))));
    $("#workflow-steps").style.setProperty("--steps", scenario.phases.length);
  }
  document.querySelectorAll("[data-step]").forEach((button, i) => {
    const done = complete || i < index;
    button.classList.toggle("done", done);
    if (!complete && i === index) button.setAttribute("aria-current", "step");
    else button.removeAttribute("aria-current");
  });
  const next = scenario.phases[index + 1];
  $("#next-step span").textContent = complete ? "Back to the start" : next ? "Open the " + roleNames[next.role].toLowerCase() + "’s brief" : "See the result";
  if (complete) {
    updateDetail('<div class="handoff-meta">' + icon("gem") + 'Polished output</div>' +
      '<h3 class="handoff-content-title">' + escapeHtml(scenario.result.title) + '</h3>' +
      '<dl class="result-list">' + [["Changed", "summary"], ["Checked", "checks"], ["Still to do", "gap"]]
        .map(([label, key]) => '<div><dt>' + label + '</dt><dd>' + escapeHtml(scenario.result[key]) + '</dd></div>').join("") +
      '</dl>', state.scenarioId + ":complete");
    announce(scenario.label + " walkthrough complete. " + scenario.result.title);
  } else {
    const name = roleNames[phase.role];
    const html = '<div class="handoff-meta">' + icon(symbols[phase.role]) + name +
      '<span>Step ' + (index + 1) + ' of ' + scenario.phases.length + '</span></div>' +
      '<h3 class="handoff-content-title">' + escapeHtml(phase.title) + '</h3>' +
      '<p class="handoff-description">' + escapeHtml(phase.detail) + '</p>' +
      renderSample(scenario, phase);
    updateDetail(html, state.scenarioId + ":" + index);
    if (state.status === "idle") announce(scenario.label + " selected. Choose a step or play the flow.");
    else announce(scenario.label + ". " + name + ". " + phase.title);
  }
}
// Consult the live motion preference on Play. It may change after page load.
const controller = createDemoController({ onChange: renderDemo, stageDelay: 3900 });
renderDemo(controller.getState());

// Leave interactive examples in place while someone explores them.
function pauseSample(event) {
  const state = controller.getState();
  if (state.status === "running" && event.target.closest(".work-sample")) controller.seek(state.phaseIndex);
}
$("#handoff-content").addEventListener("pointerdown", pauseSample);
$("#handoff-content").addEventListener("focusin", pauseSample);
$("#run-demo").addEventListener("click", () => {
  const state = controller.getState();
  if (state.status === "running") controller.seek(state.phaseIndex);
  else if (motion.matches) controller.finish();
  else controller.run();
});
$("#next-step").addEventListener("click", () => {
  const state = controller.getState();
  const next = Math.max(0, state.phaseIndex) + 1;
  if (state.status === "complete") controller.reset();
  else if (next < getScenario(state.scenarioId).phases.length) controller.seek(next);
  else controller.finish();
});
$("#show-result").addEventListener("click", () => controller.finish());
document.querySelectorAll("[data-scenario]").forEach((tab) => tab.addEventListener("click", () => controller.select(tab.dataset.scenario)));
$("#hero-demo").href = "#demo-panel";
$("#hero-demo").addEventListener("click", () => {
  if (motion.matches) controller.reset();
  else controller.run();
});
for (const link of document.querySelectorAll("[data-jump]")) {
  link.href = "#demo-panel";
  link.addEventListener("click", () => controller.showRole(link.dataset.jump));
}
$("#copy-demo").addEventListener("click", (event) => copy(getCommand(host, getScenario(controller.getState().scenarioId).prompt), event.currentTarget));
const installDetails = {
  codex: "Select Kishu through /skills, or use the command above. Python 3.11+ and Git are needed for installation.",
  cursor: "Reload Cursor and check Customize after installation. Local plugin imports must be allowed by your organization. Python 3.11+ and Git are needed.",
  claude: "The installer uses the Claude Code CLI marketplace flow. Refresh the plugin or start a new session after installation. Python 3.11+ and Git are needed.",
};
document.querySelectorAll("[data-host]").forEach((tab) => tab.addEventListener("click", () => {
  host = tab.dataset.host;
  document.querySelectorAll("[data-host]").forEach((item) => {
    const selected = item.dataset.host === host;
    item.setAttribute("aria-selected", String(selected));
    item.tabIndex = selected ? 0 : -1;
  });
  $("#install-content").setAttribute("aria-labelledby", "host-" + host);
  $("#host-install").textContent = getInstallCommand(host);
  $("#invoke-command").textContent = getCommand(host);
  $("#demo-invocation").textContent = getCommand(host);
  $("#install-detail").textContent = installDetails[host];
}));
$("#copy-install").addEventListener("click", (event) => copy($("#install-command").textContent, event.currentTarget));
$("#copy-invoke").addEventListener("click", (event) => copy(getCommand(host), event.currentTarget));
document.querySelectorAll('[role="tablist"]').forEach((tablist) => tablist.addEventListener("keydown", (event) => {
  const tabs = [...tablist.querySelectorAll('[role="tab"]')];
  const index = tabs.indexOf(document.activeElement);
  if (index < 0) return;
  let next;
  if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
  if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
  if (event.key === "Home") next = 0;
  if (event.key === "End") next = tabs.length - 1;
  if (next === undefined) return;
  event.preventDefault();
  tabs[next].focus();
  tabs[next].click();
}));
motion.addEventListener("change", () => {
  if (motion.matches) {
    detailAnimation?.cancel();
    if (controller.getState().status === "running") controller.finish();
  }
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden && controller.getState().status === "running") controller.seek(controller.getState().phaseIndex);
});
window.addEventListener("pagehide", (event) => {
  clearTimeout(toastTimer);
  $("#toast").classList.remove("visible");
  detailAnimation?.cancel();
  if (!event.persisted) controller.dispose();
});

document.documentElement.classList.add("interactive-ready");
