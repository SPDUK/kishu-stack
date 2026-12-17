const hero = document.querySelector(".hero");
const scene = document.querySelector(".panorama");
const daylight = document.querySelector("#daylight");
const pause = document.querySelector("#sky-motion");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const isDay = () => document.body.classList.contains("daylight");

// Fetch only the chosen orientation. The evening scene is also the no-JS view.
let alternate;
function dayArt() {
  if (!alternate) {
    const template = document.querySelector("#day-plate");
    template.replaceWith(template.content.cloneNode(true));
    alternate = scene.querySelector(".day img");
  }
  return alternate;
}

let switching = false;
daylight.addEventListener("click", async () => {
  if (switching) return;
  switching = true;
  const apply = () => {
    document.body.classList.toggle("daylight");
    document.querySelector('meta[name="theme-color"]').content = getComputedStyle(document.body).getPropertyValue("--sky").trim();
    daylight.title = isDay() ? "Switch to moonlight" : "Switch to daylight";
    daylight.setAttribute("aria-label", daylight.title);
  };
  try {
    await (isDay() ? scene.querySelector(".night img") : dayArt()).decode();
    if (!document.startViewTransition || reduced.matches) return apply();
    const root = document.documentElement;
    const { x, y, width, height } = daylight.getBoundingClientRect();
    root.style.setProperty("--light-x", x + width / 2 + "px");
    root.style.setProperty("--light-y", y + height / 2 + "px");
    root.classList.add("changing-sky");
    await document.startViewTransition(apply).finished;
  } catch {
    document.querySelector("#announcement").textContent = "Couldn’t load the other illustration. Try again.";
  } finally {
    document.documentElement.classList.remove("changing-sky");
    switching = false;
  }
});
daylight.addEventListener("pointerenter", dayArt, {once:true});
daylight.addEventListener("focus", dayArt, {once:true});
daylight.hidden = false;

// The mountains, painted characters and type stay sharp at rest. Only the
// airborne ink and points of light need repainting.
function animatePrint(canvas) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const leaf = new Path2D("M0 6 Q-3 8 -8 7 L-5 5 -13 1 -6 1 -10 -8 -3 -3 0 -14 3 -3 10 -8 6 1 13 1 5 5 8 7 Q3 8 0 6Z");
  const veins = new Path2D("M0 11 Q1 6 0 -11 M0 5 -8 -5 M0 5 8 -5 M0 5 -10 2 M0 5 10 2");
  const glint = new Path2D("M0 -8 Q.5 0 5 0 Q.5 0 0 8 Q-.5 0 -5 0 Q-.5 0 0 -8");
  const { sin, cos, PI } = Math;
  const motes = Array.from({ length:54 }, (_, i) => ({
    u:Math.random(), v:Math.random(), phase:i * 2.4, depth:.45 + Math.random() * .7,
  }));
  let width, height, narrow, pointer, frame, lastTime, visible = false, paused = false, time = 0;
  const sparks = [];
  const palette = ["#e63913","#ff6024","#db3213","#f8972f"];

  function resize() {
    width = hero.clientWidth;
    height = hero.clientHeight;
    narrow = width <= 740;
    const resolution = Math.min(1.5, window.devicePixelRatio, 2200 / width);
    canvas.width = Math.round(width * resolution);
    canvas.height = Math.round(height * resolution);
    ctx.setTransform(resolution, 0, 0, resolution, 0, 0);
    if (paused && !reduced.matches) paint();
  }

  function paint() {
    ctx.clearRect(0, 0, width, height);
    const day = isDay();
    const count = narrow ? 25 : motes.length;
    for (let i = 0; i < count; i++) {
      const { u, v, phase, depth } = motes[i];
      const maple = i % 6 === 0;
      const t = time * depth;
      const drift = t * 1.5 + phase;
      const y = ((v + t * (maple ? .054 : .017)) % 1) * (height + 52) - 26 + 12 * sin(drift);
      const x = ((u + t * (maple ? .027 : .008)) % 1) * (width + 80) - 40 + (maple ? 44 : 16) * cos(drift);
      const edge = Math.abs(x / width - .5);
      // Leave the headline and controls a clear patch of sky.
      const opacity = Math.min(1, Math.max(0, (edge - (narrow ? .37 : .2)) * 16, (y / height - (narrow ? .54 : .7)) * 10));
      if (!opacity) continue;
      ctx.save();
      ctx.translate(x, y);
      const scale = depth * (narrow ? .68 : 1);
      ctx.scale(scale, scale);
      ctx.globalAlpha = opacity;
      if (maple) {
        ctx.rotate(phase + .92 * sin(drift) + t * .56);
        ctx.scale(1, cos(drift * 1.03));
        ctx.fillStyle = palette[(i / 6) % 4];
        ctx.fill(leaf);
        ctx.strokeStyle = "#8c2416a6";
        ctx.lineWidth = .9;
        ctx.stroke(veins);
      } else {
        const glow = .54 + .4 * sin(t * 2.9 + phase);
        ctx.globalAlpha *= glow;
        ctx.fillStyle = day ? "#b34217" : "#ffe9a3";
        if (!day) {
          ctx.shadowColor = "#ffb41c";
          ctx.shadowBlur = 7;
        }
        if (i % 5 === 0) ctx.fill(glint);
        else {
          ctx.beginPath();
          ctx.arc(0, 0, day ? 1.5 : 2.15, 0, PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
    }
    // Pick up a few flecks of ink when a pointer brushes past the print.
    while (sparks.length && time - sparks[0].born > .55) sparks.shift();
    for (const { x, y, born, angle } of sparks) {
      const age = (time - born) / .55;
      ctx.save();
      ctx.translate(x + cos(angle) * age * 19, y + sin(angle) * age * 13 - 16 * age);
      ctx.globalAlpha = .9 * (1 - age);
      ctx.scale(.65 - .5 * age, .65 - .5 * age);
      ctx.fillStyle = day ? "#db3314" : "#ffcb6b";
      ctx.fill(glint);
      ctx.restore();
    }
  }
  hero.addEventListener("pointermove", event => {
    if (!frame || event.pointerType === "touch" || event.target.closest(".hero-copy")) return;
    const box = hero.getBoundingClientRect();
    const x = event.clientX - box.left, y = event.clientY - box.top;
    if (pointer && Math.hypot(x - pointer.x, y - pointer.y) < 14) return;
    pointer = { x, y };
    sparks.push({ x, y, born:time, angle:Math.random() * 2 * PI });
    if (sparks.length > 24) sparks.shift();
  }, { passive:true });

  function tick(now) {
    // Cap the decorative layer at 30fps even on high refresh displays.
    if (now - lastTime >= 32) {
      time += Math.min(65, now - lastTime) / 1000;
      lastTime = now;
      paint();
    }
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    frame = null;
    if (reduced.matches) ctx.clearRect(0, 0, width, height);
    if (paused || document.hidden || !visible || reduced.matches) return;
    lastTime = performance.now();
    frame = requestAnimationFrame(tick);
  }
  pause.addEventListener("click", () => {
    paused = !paused;
    pause.classList.toggle("paused", paused);
    pause.setAttribute("aria-label", paused ? "Resume scenery" : "Pause scenery");
    sync();
  });
  pause.hidden = false;
  reduced.addEventListener("change", sync);
  document.addEventListener("visibilitychange", sync);
  new ResizeObserver(resize).observe(hero);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(hero);
}
animatePrint(document.querySelector(".breeze"));
