// Each example follows the actual work. Interface design can happen before
// implementation or as a check on an existing view.
export const SCENARIOS = [
  {
    id: "build", label: "Build a feature", route: "Team invitations",
    prompt: "Add team workspaces with roles and email invites.",
    phases: [
      {
        role: "router", action: "Choose the team", title: "Who can invite a teammate?",
        detail: "Kishu spots a permissions decision, an invitation form and a link that needs to expire. Each calls for a different kind of work.",
      },
      {
        role: "planner", action: "Set permissions", title: "Decide who can send invites.",
        detail: "The planner settles the rules once, so the designer and implementer can work from the same decisions.",
      },
      {
        role: "designer", action: "Design the invite", title: "Give expired links a way out.",
        detail: "The designer needs the invitation rules and the existing form style. Kishu can leave the database discussion out of this brief.",
      },
      {
        role: "implementer", action: "Build the flow", title: "Connect the form to the rules.",
        detail: "The implementer gets the agreed permissions, screen states and relevant files.",
      },
      {
        role: "reviewer", action: "Try the edge cases", title: "Try to reuse an invite.",
        detail: "The reviewer gets the changes and the original rules. A fresh pass can catch failures the implementer missed.",
      },
    ],
    result: { title: "Owners can invite teammates.", summary: "An owner can send a single-use link that expires in seven days.", checks: "Member permissions, reused links, expiry and keyboard access.", gap: "Email delivery still needs verification with your provider." },
  },
  {
    id: "debug", label: "Fix a bug", route: "Duplicate webhooks",
    prompt: "Our webhook sometimes applies the same event twice. Fix the race.",
    phases: [
      {
        role: "router", action: "Trace the failure", title: "Start with the duplicate event.",
        detail: "The bug is in a background job. Kishu skips the design pass and sends the failing case straight to the planner.",
      },
      {
        role: "planner", action: "Find the race", title: "Two deliveries pass the same check.",
        detail: "Both requests can read an empty event history before either one writes its result.",
      },
      {
        role: "implementer", action: "Patch the transaction", title: "Apply the event once.",
        detail: "With the race isolated, the implementer can go straight to the handler and its tests.",
      },
      {
        role: "reviewer", action: "Test retries", title: "What happens when a write fails?",
        detail: "The reviewer checks both duplicate deliveries and legitimate retries after failure.",
      },
    ],
    result: { title: "Two deliveries, one update.", summary: "The event claim and update now share a transaction.", checks: "Concurrent deliveries and retries after a failed write.", gap: "The webhook still needs testing against the live provider." },
  },
  {
    id: "refactor", label: "Refactor a dashboard", route: "Dashboard data",
    prompt: "Untangle our dashboard data flow and keep the screen familiar.",
    phases: [
      {
        role: "router", action: "Identify constraints", title: "Keep the dashboard familiar.",
        detail: "The code can change. The screen should still look and behave the way people expect.",
      },
      {
        role: "planner", action: "Map requests", title: "Give the data one owner.",
        detail: "The planner traces requests shared by dashboard widgets and defines the fields each view needs.",
      },
      {
        role: "implementer", action: "Separate the changes", title: "Split the work by file.",
        detail: "With the interface agreed, the implementation and test work can happen in parallel.",
      },
      {
        role: "designer", action: "Compare the screens", title: "Check the screen after the change.",
        detail: "Here the designer comes in after implementation to check that the refactor preserved the existing layout.",
      },
      {
        role: "reviewer", action: "Verify requests", title: "Count the requests.",
        detail: "The reviewer watches the network while loading the dashboard and compares the results with the plan.",
      },
    ],
    result: { title: "One loader feeds the dashboard.", summary: "Components share a loader and keep their existing layouts.", checks: "Screen states and the number of requests per load.", gap: "Latency still needs to be measured." },
  },
];

export function getScenario(id) {
  return SCENARIOS.find((scenario) => scenario.id === id) ?? SCENARIOS[0];
}
const ENTRYPOINTS = { codex: "$kishu:kishu-mode", cursor: "/kishu-mode", claude: "/kishu:kishu-mode", standalone: "$kishu-mode" };
export function getCommand(host, prompt = "") {
  const entrypoint = Object.hasOwn(ENTRYPOINTS, host) ? ENTRYPOINTS[host] : ENTRYPOINTS.codex;
  const request = String(prompt).trim();
  return request ? entrypoint + " " + request : entrypoint;
}
export function getInstallCommand(host) {
  if (host === "standalone") return "python scripts/kishu.py install --destination /absolute/path/to/skills/kishu-mode";
  return "python scripts/kishu.py install --harness " + (["codex", "cursor", "claude"].includes(host) ? host : "codex");
}
export function createDemoController({ onChange = () => {}, schedule = setTimeout, cancel = clearTimeout, stageDelay = 2200 } = {}) {
  let state = { scenarioId: SCENARIOS[0].id, status: "idle", phaseIndex: -1 };
  let pending = null;
  let generation = 0;
  let disposed = false;
  const delay = Number.isFinite(stageDelay) ? Math.max(0, stageDelay) : 2200;
  const lastPhase = () => getScenario(state.scenarioId).phases.length - 1;
  const getState = () => ({ ...state });
  const emit = () => onChange(getState());
  function invalidate() {
    generation += 1;
    if (pending !== null) cancel(pending);
    pending = null;
  }
  function advance(version) {
    pending = schedule(() => {
      if (disposed || version !== generation) return;
      pending = null;
      state = state.phaseIndex < lastPhase()
        ? { ...state, phaseIndex: state.phaseIndex + 1 }
        : { ...state, status: "complete" };
      emit();
      if (state.status === "running" && !disposed && version === generation) advance(version);
    }, delay);
  }
  return {
    select(id) {
      if (disposed) return getState();
      invalidate();
      state = { scenarioId: getScenario(id).id, status: "idle", phaseIndex: -1 };
      emit();
      return getState();
    },
    run() {
      if (disposed || state.status === "running") return getState();
      invalidate();
      const version = generation;
      const resumeIndex = state.status === "paused" ? state.phaseIndex : 0;
      state = { ...state, status: delay === 0 ? "complete" : "running", phaseIndex: delay === 0 ? lastPhase() : resumeIndex };
      emit();
      if (delay > 0 && !disposed && version === generation) advance(version);
      return getState();
    },
    showRole(role) {
      if (disposed) return getState();
      const hasRole = phase => phase.role === role;
      let task = getScenario(state.scenarioId);
      // The map shows all four roles. A backend fix has no design step.
      if (!task.phases.some(hasRole)) task = SCENARIOS.find(item => item.phases.some(hasRole));
      if (!task) return getState();
      invalidate();
      state = { scenarioId: task.id, status: "paused", phaseIndex: task.phases.findIndex(hasRole) };
      emit();
      return getState();
    },
    seek(index) {
      if (disposed || !Number.isInteger(index) || index < 0 || index > lastPhase()) return getState();
      invalidate();
      state = { ...state, status: "paused", phaseIndex: index };
      emit();
      return getState();
    },
    finish() {
      if (disposed) return getState();
      invalidate();
      state = { ...state, status: "complete", phaseIndex: lastPhase() };
      emit();
      return getState();
    },
    reset() {
      if (disposed) return getState();
      invalidate();
      state = { ...state, status: "idle", phaseIndex: -1 };
      emit();
      return getState();
    },
    dispose() {
      if (disposed) return;
      invalidate();
      disposed = true;
      state = { ...state, status: "idle", phaseIndex: -1 };
    },
    getState,
  };
}
