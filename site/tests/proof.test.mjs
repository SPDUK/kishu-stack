import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { checks } from "../dist/proof-checks.mjs";
import { createDemoController, getScenario } from "../dist/demo-engine.mjs";

test("each public check has a working example and an evidence line", async () => {
  const page = await readFile(new URL("../dist/built-with-kishu.html", import.meta.url), "utf8");
  const ids = [...page.matchAll(/data-case="([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(ids, Object.keys(checks));
  for (const id of ids) assert.ok(checks[id]().length > 10);
});

test("the public role check catches a route that misses the designer", () => {
  const controller = createDemoController();
  const jump = controller.showRole;
  controller.showRole = role => jump(role === "designer" ? "implementer" : role);
  assert.throws(() => checks.roles(controller), /designer/i);
});

test("the public walkthrough check catches old timers interrupting a handoff", () => {
  function brokenController(clock) {
    const controller = createDemoController(clock);
    const run = controller.run;
    controller.run = () => {
      const state = run();
      clock.schedule(() => controller.seek(1));
      return state;
    };
    return controller;
  }
  assert.throws(() => checks.resume(brokenController), /timer/i);
});

test("the cover, route map, subagent guide and feature example agree on the roles", async () => {
  const page = await readFile(new URL("../dist/index.html", import.meta.url), "utf8");
  const graph = page.split('<div class="agents">')[1].split('</div>')[0];
  const roles = [...graph.matchAll(/data-jump="([^"]+)"/g)].map(match => match[1]);
  const cover = [...page.matchAll(/<a class="player"[^>]* data-jump="([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(cover, roles);
  const guide = page.match(/<section id="subagents"[^>]*>([\s\S]*?)<\/section>/)?.[1] ?? "";
  const descriptions = [...guide.matchAll(/<h3>([^<]+)<\/h3>\s*<p>([^<]+)<\/p>/g)];
  assert.deepEqual(descriptions.map(([, name]) => name.toLowerCase()), roles);
  assert.deepEqual(roles, ["planner", "designer", "implementer", "reviewer"]);
  assert.deepEqual(roles, getScenario("build").phases.slice(1).map(phase => phase.role));
});
