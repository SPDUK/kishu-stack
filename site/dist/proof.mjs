import { checks } from "./proof-checks.mjs";

const button = document.querySelector("#run-checks");
const status = document.querySelector("#test-status");
const rows = [...document.querySelectorAll("[data-case]")];

button.disabled = false;
button.addEventListener("click", async () => {
  button.disabled = true;
  rows.forEach(row => row.removeAttribute("data-result"));
  status.textContent = "Checking the site modules…";
  let passed = 0;
  for (const row of rows) {
    // Yield the main thread between checks so the page can paint each result.
    await new Promise(resolve => requestAnimationFrame(resolve));
    const report = row.querySelector("p");
    try {
      const outcome = checks[row.dataset.case]();
      report.textContent = "Passed. " + outcome;
      row.dataset.result = "pass";
      passed++;
    } catch (error) {
      report.textContent = "Failed. " + error.message;
      row.dataset.result = "fail";
    }
  }
  status.textContent = passed + " of " + rows.length + " checks passed in this browser.";
  button.querySelector("span").textContent = "Run again";
  button.disabled = false;
});

// A scroll-linked line follows the build log. The text never depends on it.
const list = document.querySelector(".timeline");
const chapters = [...document.querySelectorAll(".chapters a")];
let currentChapter;
let frame;
function refresh() {
  if (frame) return;
  frame = requestAnimationFrame(() => {
    frame = null;
    const {top,height} = list.getBoundingClientRect();
    const cursor = innerHeight * .38;
    const progress = Math.max(0, Math.min(1, (cursor - top) / height));
    list.style.setProperty("--progress", progress);
    const current = chapters.findLast(link => document.querySelector(link.hash).getBoundingClientRect().top <= cursor) || chapters[0];
    if (current !== currentChapter) {
      currentChapter?.removeAttribute("aria-current");
      current.setAttribute("aria-current", "location");
      currentChapter = current;
    }
  });
}
window.addEventListener("scroll", refresh, {passive:true});
window.addEventListener("resize", refresh);
refresh();

const reveal = document.querySelector("#reveal");
const views = document.querySelectorAll("[data-reveal-at]");
function compareScreens() {
  reveal.parentElement.style.setProperty("--split", reveal.value + "%");
  reveal.setAttribute("aria-valuetext", reveal.value + "% before, " + (100 - reveal.valueAsNumber) + "% after");
  for (const button of views) button.setAttribute("aria-pressed", String(reveal.value === button.dataset.revealAt));
}
reveal.addEventListener("input", compareScreens);
for (const button of views) button.addEventListener("click", () => {
  reveal.value = button.dataset.revealAt;
  compareScreens();
});
window.addEventListener("pageshow", compareScreens);
compareScreens();
document.documentElement.classList.add("log-ready");

// Both cover images are captures of the same viewport. With no script
// they stay in document order and the turn control remains hidden.
const prints = document.querySelector(".drafts");
const turn = document.querySelector("#turn-print");
function showDraft(earlier) {
  prints.classList.toggle("earlier", earlier);
  prints.querySelectorAll("img").forEach((print, index) => {
    print.setAttribute("aria-hidden", String(index !== Number(earlier)));
  });
  turn.querySelector("span").textContent = earlier ? "See the current design" : "See the previous design";
}
showDraft(false);
turn.hidden = false;
turn.addEventListener("click", () => {
  prints.classList.add("turning");
  showDraft(!prints.classList.contains("earlier"));
});
