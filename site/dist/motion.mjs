// Small, dependency-free ports of the interactions credited in site/COMPONENTS.md.
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const $ = (q, scope = document) => scope.querySelector(q);
const all = (q, scope = document) => [...scope.querySelectorAll(q)];
const menu = $(".menu");
const nav = $("#navigation");

function setMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("open", open);
}
menu.hidden = false;
menu.addEventListener("click", event => {
  const open = !nav.classList.contains("open");
  setMenu(open);
  // The nav appears before its toggle in the tab order.
  if (open && event.detail === 0) $("a", nav).focus();
});
matchMedia("(max-width:900px)").addEventListener("change", () => setMenu(false));
document.addEventListener("click", event => { if (!menu.contains(event.target)) setMenu(false); });
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener("focusin", e => {
  if (!nav.contains(e.target) && !menu.contains(e.target)) setMenu(false);
});

// Kokonut UI Swipe Tabs. The thumb follows the measured label widths.
// Horizontal gestures move between tasks without intercepting vertical scroll.
function swipeTabs(group) {
  const tabs = all('[role="tab"]', group);
  const active = () => tabs.findIndex(t => t.ariaSelected === "true" || t.getAttribute("aria-selected") === "true");
  const position = (x, width) => {
    group.style.setProperty("--x", x + "px");
    group.style.setProperty("--w", width + "px");
  };
  function align() {
    const tab = tabs[active()];
    position(tab.offsetLeft, tab.offsetWidth);
    group.classList.add("measured");
  }
  new ResizeObserver(align).observe(group);
  new MutationObserver(align).observe(group, { attributes:true, attributeFilter:["aria-selected"], subtree:true });
  align();

  const panel = document.getElementById(tabs[0].getAttribute("aria-controls"));
  let origin;
  panel.addEventListener("touchstart", e => {
    if (e.touches.length !== 1 || e.target.closest("input,button,a,pre,select,code,summary,.work-sample")) return;
    origin = e.touches[0];
  }, { passive:true });
  panel.addEventListener("touchmove", e => {
    if (!origin || motion.matches) return;
    const dx = origin.clientX - e.touches[0].clientX;
    if (Math.abs(dx) <= Math.abs(origin.clientY - e.touches[0].clientY)) return;
    const a = tabs[active()], b = tabs[active() + Math.sign(dx)];
    if (!b) return;
    const amount = Math.min(1, Math.abs(dx) / (panel.clientWidth * .4));
    position(a.offsetLeft + (b.offsetLeft - a.offsetLeft) * amount, a.offsetWidth + (b.offsetWidth - a.offsetWidth) * amount);
  }, { passive:true });
  panel.addEventListener("touchend", e => {
    if (!origin) return;
    const dx = origin.clientX - e.changedTouches[0].clientX;
    const dy = origin.clientY - e.changedTouches[0].clientY;
    if (Math.abs(dx) > Math.max(44, Math.abs(dy) * 1.4)) tabs[active() + Math.sign(dx)]?.click();
    origin = null;
    align();
  });
  panel.addEventListener("touchcancel", () => { origin = null; align(); });
}
all(".switch").forEach(swipeTabs);

// Animated Beam. Follow live endpoints as the map turns from left-to-right
// to top-to-bottom. Start each flight just inside the edge of its source.
function connect(map) {
  const svg = $(".beams", map);
  const input = $("#input-node .ring"), router = $("#router-node .ring"), output = $("#result-node .ring");
  const agents = all(".agents a", map);
  const links = [
    { from: input, to: router, wait: 0 },
    ...agents.map((agent, i) => ({ from: router, to: agent, wait: 1.12 + i * .16, agent })),
    ...agents.map((agent, i) => ({ from: agent, to: output, wait: 2.36 + i * .16, agent })),
  ];
  let lastPaths = "";
  function draw() {
    const rect = map.getBoundingClientRect();
    const vertical = getComputedStyle(map).flexDirection === "column";
    function edge(el, direction) {
      if (vertical && el.classList.contains("ring")) el = el.parentElement;
      const box = el.getBoundingClientRect();
      const x = box.left - rect.left + box.width / 2;
      const y = box.top - rect.top + box.height / 2;
      return vertical
        ? [y + direction * (box.height / 2 - 4), x]
        : [x + direction * (box.width / 2 - 4), y];
    }
    const point = (x,y) => vertical ? y + " " + x : x + " " + y;
    const paths = links.map(({ from, to, wait, agent }) => {
      const [x,y] = edge(from, 1), [endX,endY] = edge(to, -1);
      const middle = (x + endX) / 2;
      const d = "M" + point(x,y) + "C" + point(middle,y) + " " + point(middle,endY) + " " + point(endX,endY);
      const color = agent ? getComputedStyle(agent).getPropertyValue("--signal") : "#ff9068";
      return `<g class="branch" data-edge="${agent?.dataset.jump ?? "prompt"}" style="--wait:${wait}s;--signal:${color}">
        <path class="wire" d="${d}"/><path class="pulse" d="${d}" pathLength="100"/>
        <g class="plane" style="offset-path:path('${d}')">
          <path fill="var(--signal)" d="M-12-8 12 0-12 8-6 0Z"/>
          <path fill="#fff4df" d="M-12-8 12 0-6 0Z"/>
          <path fill="#183344" d="M-6 0 8 0-7 3Z"/>
        </g>
      </g>`;
    }).join("");
    if (paths !== lastPaths) svg.innerHTML = lastPaths = paths;
  }
  const resize = new ResizeObserver(draw);
  [map, input, router, output, ...agents].forEach(el => resize.observe(el));
  draw();

  // Leave each animation on its own timeline when scrolled away. Explicit
  // pause persists independently of visibility and the OS motion setting.
  const button = $("#flight-control");
  const visibility = new IntersectionObserver(([entry]) => map.classList.toggle("in-view", entry.isIntersecting));
  visibility.observe(map);
  button.addEventListener("click", () => {
    const paused = map.classList.toggle("paused");
    button.setAttribute("aria-label", (paused ? "Resume" : "Pause") + " route animation");
  });
  button.hidden = false;

  // Engraved lines echo the ridges in the illustration above.
  $(".contours").innerHTML = Array.from({length:28}, (_, i) =>
    '<path d="M-10 ' + (52 + i * 9) + ' C225 ' + (520 - i * 11) +
    ' 400 ' + (198 + i * 9) + ' 625 363M920 -12C1180 ' + (-210 + i * 12) +
    ' 1270 ' + (430 - i * 11) + ' 1470 ' + (66 + i * 8) + '"/>'
  ).join("");
}
if ($(".route-map")) connect($(".route-map"));

// Magic UI Highlighter, using a printed brushstroke from the Kishu palette.
const underline = $(".token-copy em");
if (underline) {
  const once = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    once.disconnect();
    if (!motion.matches) underline.classList.add("marked");
  }, {threshold:.6});
  once.observe(underline);
}
document.addEventListener("visibilitychange", () => document.body.classList.toggle("sleep", document.hidden));

// Keep every project a normal link in the static document. With scripting
// the front print is the link, and the pages on either side turn the stack.
function showcase(stage) {
  const projects = all(".gallery a", stage);
  const previous = $(".previous", stage), next = $(".next", stage);
  const status = $("[aria-live]", stage);
  const title = index => $("h3", projects[index]).textContent;
  let current = 0;
  function turn(by) {
    const restoreFocus = projects[current] === document.activeElement;
    const index = offset => (current + offset + projects.length) % projects.length;
    current = index(by);
    projects.forEach((project, i) => {
      project.dataset.position = i === current ? "front" : i === index(-1) ? "left" : "right";
      project.inert = i !== current;
    });
    previous.setAttribute("aria-label", "Previous project, " + title(index(-1)));
    next.setAttribute("aria-label", "Next project, " + title(index(1)));
    if (restoreFocus) projects[current].focus({preventScroll:true});
    else if (by) status.textContent = title(current) + ", " + (current + 1) + " of " + projects.length;
  }
  previous.addEventListener("click", () => turn(-1));
  next.addEventListener("click", () => turn(1));
  stage.addEventListener("keydown", event => {
    if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    turn(event.key === "ArrowLeft" ? -1 : 1);
  });
  let origin;
  stage.addEventListener("touchstart", event => {
    origin = event.touches.length === 1 ? event.touches[0] : null;
  }, {passive:true});
  stage.addEventListener("touchend", event => {
    if (!origin) return;
    const dx = origin.clientX - event.changedTouches[0].clientX;
    const dy = origin.clientY - event.changedTouches[0].clientY;
    if (Math.abs(dx) > Math.max(40, Math.abs(dy) * 1.4)) turn(Math.sign(dx));
    origin = null;
  });
  stage.addEventListener("touchcancel", () => { origin = null; });
  turn(0);
  previous.hidden = next.hidden = false;
  stage.classList.add("stacked");
}
if ($(".exhibit")) showcase($(".exhibit"));
