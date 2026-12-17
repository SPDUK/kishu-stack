// Illustrative work for the walkthrough. Keep the team order in demo-engine.
const specialists = {
  planner: ["Planner", "plan"], designer: ["Designer", "design"],
  implementer: ["Implementer", "code"], reviewer: ["Reviewer", "verify"],
};

const assignments = {
  build: {
    planner: "Decide who can invite", designer: "Show how to renew",
    implementer: "Block link reuse", reviewer: "Try an expired link",
  },
  debug: {
    planner: "Reproduce the race", implementer: "Claim each event",
    reviewer: "Retry a failed write",
  },
  refactor: {
    planner: "Trace shared requests", implementer: "Share one loader",
    designer: "Compare both layouts", reviewer: "Count the requests",
  },
};

function team(scenario) {
  const jobs = assignments[scenario.id];
  const rows = scenario.phases.slice(1).map(({ role }) => {
    const [name, symbol] = specialists[role];
    return `<div>
      <dt class="ws-${symbol}"><svg class="icon" aria-hidden="true"><use href="#i-${symbol}"/></svg>${name}</dt>
      <dd>${jobs[role]}</dd>
    </div>`;
  });
  return `<dl class="ws-jobs" aria-label="Assignments">${rows.join("")}</dl>`;
}

function ticket() {
  return `<div class="ws-ticket">
    <div><strong>Team invitation</strong>Only an owner can send one.</div>
    <dl>
      <div><dt>Valid for</dt><dd>7 days</dd></div>
      <div><dt>Uses</dt><dd>1</dd></div>
    </dl>
  </div>`;
}

function letter() {
  return `<div class="ws-letter">
    <div class="ws-postmark" aria-hidden="true">
      <img width="64" height="64" src="./assets/kishu-stamp-128.png" alt="">
      <svg viewBox="0 0 100 50" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M1 14q11-8 22 0t22 0 22 0 22 0M1 22q11-8 22 0t22 0 22 0 22 0M1 30q11-8 22 0t22 0 22 0 22 0"/>
      </svg>
    </div>
    <div>
      <strong>This invite expired.</strong>
      <span>Preview only. No email is sent.</span>
      <details>
        <summary><span>Request a new link</span><span>Reset preview</span></summary>
        <span>An owner would get your request.</span>
      </details>
    </div>
  </div>`;
}

// Native radios make each comparison usable with a keyboard and no extra timers.
function compare(name, title, first, second) {
  return `<div class="ws-compare">
    <div class="ws-choices" role="radiogroup" aria-label="${title}">
      ${[first, second].map(([label], i) => `<label>
        <input type="radio" name="sample-${name}" ${i === 0 ? "checked" : ""}>${label}
      </label>`).join("")}
    </div>
    <div aria-live="polite" aria-atomic="true">${first[1]}${second[1]}</div>
  </div>`;
}

function race() {
  function trace(a, b, result) {
    return `<div class="ws-trace">
      <div><strong>A</strong><span>${a[0]}</span><b>${a[1]}</b></div>
      <div><strong>B</strong><span>${b[0]}</span><b>${b[1]}</b></div>
      <p>${result}</p>
    </div>`;
  }
  return compare("event", "Two deliveries of one event",
    ["Read first", trace(["Sees no key", "Writes"], ["Sees no key", "Writes again"], "Both deliveries apply the update.")],
    ["Claim first", trace(["Claims key", "Writes"], ["Waits for A", "Skips"], "If A fails, the key is free for a retry.")],
  );
}

function loader() {
  const fork = `<svg aria-hidden="true" viewBox="0 0 100 20" preserveAspectRatio="none">
    <path vector-effect="non-scaling-stroke" d="M25 0v3q0 7 3 7h44q3 0 3-7V0M50 10v10"/>
  </svg>`;
  return `<div class="ws-loader">
    <div><code>/projects</code><code>/activity</code></div>${fork}
    <code>loadDashboard()</code>${fork}
    <div><span>Project list</span><span>Activity feed</span></div>
  </div>`;
}

function dashboard() {
  function view(loading) {
    const project = (name, activity) => loading ? '<div><i></i><i></i></div>' : `<div><b>${name}</b><span>${activity}</span></div>`;
    return `<div class="ws-projects">
      <div>Project<span>Latest activity</span></div>
      ${project("Studio", "File shared")}${project("Garden", "Invite sent")}
    </div>`;
  }
  return compare("dashboard", "Check the dashboard for layout shifts",
    ["Ready", view(false)], ["Loading", view(true)],
  );
}

// The leading +/- is part of the example diff, including when colors are off.
const patches = {
  build: {
    "invites.ts": [
      "  UPDATE invites",
      "  SET used_at = now()",
      "  WHERE id = $1",
      "+   AND used_at IS NULL",
      "+   AND expires_at > now()",
      "  RETURNING id;",
    ],
  },
  debug: {
    "webhook.ts": [
      "- await apply(event);",
      "+ await db.tx(async tx => {",
      "+   if (await tx.claim(id)) {",
      "+     await tx.apply(event);",
      "+   }",
      "+ });",
    ],
  },
  refactor: {
    "Dashboard.tsx": ["- const data = useWidgets()", "+ const data = useLoader()"],
    "dashboard.test.ts": ["+ expect(projectCalls).toBe(1)", "+ expect(feedCalls).toBe(1)"],
  },
};

function patch(id) {
  const files = Object.entries(patches[id]).map(([file, lines]) => {
    const diff = lines.map(line => {
      const change = line.startsWith("+") ? "add" : line.startsWith("-") ? "cut" : "context";
      const text = line.replaceAll("&", "&amp;").replaceAll("<", "&lt;");
      return `<span class="ws-${change}">${text}</span>`;
    });
    return `<figure><figcaption>${file}</figcaption><pre><code>${diff.join("\n")}</code></pre></figure>`;
  });
  return `<div class="ws-patch">${files.join("")}</div>`;
}

const cases = {
  build: [
    ["Member tries to invite", "Blocked"], ["Link used twice", "Reuse blocked"],
    ["After seven days", "Expired"], ["Tab and Enter", "Invite sent"],
  ],
  debug: [
    ["Simultaneous deliveries", "One update"], ["Write fails", "Key released"],
    ["Next delivery", "Can retry"],
  ],
  refactor: [
    ["Projects and activity", "One call each"], ["Empty project list", "Can add project"],
    ["Request fails", "Retry visible"],
  ],
};

function review(id) {
  const rows = cases[id].map(([test, expected]) => `<tr>
    <th scope="row">${test}</th><td><svg class="icon" aria-hidden="true"><use href="#i-check"/></svg>${expected}</td>
  </tr>`);
  return `<table class="ws-tests">
    <thead><tr><th scope="col">Test case</th><th scope="col">Expected result</th></tr></thead>
    <tbody>${rows.join("")}</tbody>
  </table>`;
}

export function renderSample(scenario, phase) {
  const { id } = scenario;
  const render = {
    router: () => team(scenario),
    planner: { build: ticket, debug: race, refactor: loader }[id],
    designer: { build: letter, refactor: dashboard }[id],
    implementer: () => patch(id),
    reviewer: () => review(id),
  }[phase.role];
  return `<div class="work-sample">${render()}</div>`;
}
