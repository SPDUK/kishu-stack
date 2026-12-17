import test from "node:test";
import assert from "node:assert/strict";
import { SCENARIOS, getScenario } from "../dist/demo-engine.mjs";
import { renderSample } from "../dist/samples.mjs";

function sample(id, role) {
  const task = getScenario(id);
  return renderSample(task, task.phases.find(phase => phase.role === role));
}

test("each step shows its own local example without submissions or external links", () => {
  const examples = SCENARIOS.flatMap(task => task.phases.map(phase => renderSample(task, phase)));
  assert.equal(new Set(examples).size, examples.length);
  for (const example of examples) {
    assert.match(example, /class="work-sample"/);
    assert.doesNotMatch(example, /<(?:a|form|script|iframe)\b|\bundefined\b/);
  }
});

test("assignments follow the actual route, including omitted and late design work", () => {
  for (const task of SCENARIOS) {
    const html = sample(task.id, "router");
    const people = [...html.matchAll(/Planner|Designer|Implementer|Reviewer/g)];
    assert.deepEqual(people.map(([name]) => name.toLowerCase()), task.phases.slice(1).map(phase => phase.role));
  }
});

test("each implementation shows a patch for its own task", () => {
  const files = {
    build: ["invites.ts"],
    debug: ["webhook.ts"],
    refactor: ["Dashboard.tsx", "dashboard.test.ts"],
  };
  for (const task of SCENARIOS) {
    const html = sample(task.id, "implementer");
    const patches = [...html.matchAll(/<figcaption>([^<]+)<\/figcaption>.*?<code>(.*?)<\/code>/gs)];
    assert.deepEqual(patches.map(([, file]) => file), files[task.id]);
    for (const [, , diff] of patches) assert.match(diff, />\+\s/);
  }
});

test("review examples label expectations and do not claim a real test run", () => {
  for (const task of SCENARIOS) {
    const html = sample(task.id, "reviewer");
    assert.match(html, /expected/i);
    assert.doesNotMatch(html, /passed|\bverified\b/i);
  }
});
