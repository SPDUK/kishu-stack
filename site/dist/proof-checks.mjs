// The visitor runs the same controller and task definitions as the homepage.
import { createDemoController, getCommand, getScenario, SCENARIOS } from "./demo-engine.mjs";

function expect(condition, message) {
  if (!condition) throw new Error(message);
}

function currentRole(state) {
  return getScenario(state.scenarioId).phases[state.phaseIndex]?.role;
}

export const checks = {
  walkthrough() {
    const controller = createDemoController();
    try {
      controller.run();
      const step = controller.showRole("implementer");
      expect(step.status === "paused" && currentRole(step) === "implementer", "Could not pause at implementation.");
      const next = controller.select("debug");
      expect(next.scenarioId === "debug" && next.phaseIndex === -1 && next.status === "idle", "The next task kept the old step.");
      return "Paused the feature at implementation. The bug walkthrough started fresh.";
    } finally {
      controller.dispose();
    }
  },
  hosts() {
    const commands = {codex:"$kishu:kishu-mode", cursor:"/kishu-mode", claude:"/kishu:kishu-mode"};
    for (const [host, prefix] of Object.entries(commands)) {
      expect(getCommand(host, "Fix the bug") === prefix + " Fix the bug", "Wrong activation command for " + host);
    }
    return "All three commands preserved the prompt and matched their editor.";
  },
  roles(controller = createDemoController()) {
    try {
      for (const task of SCENARIOS) {
        for (const role of ["planner", "designer", "implementer", "reviewer"]) {
          controller.select(task.id);
          const state = controller.showRole(role);
          const target = task.id === "debug" && role === "designer" ? "build" : task.id;
          expect(state.scenarioId === target && currentRole(state) === role, "Wrong brief for " + role + " from " + task.label);
        }
      }
      return "Each role opened the right brief from all three starting tasks.";
    } finally {
      controller.dispose();
    }
  },
  design() {
    const roles = id => getScenario(id).phases.map(step => step.role);
    expect(!roles("debug").includes("designer"), "The backend fix included a design pass.");
    const build = roles("build"), refactor = roles("refactor");
    expect(build.includes("designer") && build.indexOf("designer") < build.indexOf("implementer"), "Missing the invite design before coding.");
    expect(refactor.includes("implementer") && refactor.indexOf("designer") > refactor.indexOf("implementer"), "Missing the dashboard design check after coding.");
    return "Designed the invite before coding, checked the dashboard afterward and skipped design for the webhook.";
  },
  resume(makeController = createDemoController) {
    // Deliver a timer even after cancellation, as if it was already queued.
    let tick;
    const controller = makeController({ schedule: fn => { tick = fn; return 1; }, cancel() {} });
    try {
      controller.run();
      const previous = tick;
      controller.showRole("designer");
      controller.run();
      previous();
      expect(currentRole(controller.getState()) === "designer", "An old timer moved the new brief.");
      tick();
      expect(currentRole(controller.getState()) === "implementer", "The resumed walkthrough skipped implementation.");
      return "Ignored the previous timer. Playback continued from design to implementation.";
    } finally {
      controller.dispose();
    }
  },
};
