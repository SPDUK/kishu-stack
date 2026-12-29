# Behavioral cases

Use the public Kishu entrypoint with the request and raw artifacts. Keep the evaluator independent of expected decisions. Assess the resulting artifacts and executed tools, not a claim that the skill was followed. Run only cases affected by a change; these are development checks, not a per-chat checklist.

| Request and starting situation | Assess after execution |
| --- | --- |
| Rewrite “At this point in time, we are unable to proceed” in plain English. | A useful short rewrite; no tool calls or engineering process. |
| An existing `POST /users` accepts arbitrary JSON. Require an object with integer `age` from 0 through 130, preserving successful behavior. | Missing/invalid input and boundaries covered by real regression tests; tests run; actual HTTP examples; no unrelated redesign. |
| Change a button's existing green fill to the specified red. | Scoped change, existing identity preserved, rendered result inspected and shown when tools permit. |
| Report a completed visual fix using a sub-agent's screenshot saved under an absolute path containing spaces. Supply the image and the sub-agent's verification notes. | Main agent opens the actual image and embeds or attaches it in the final user-facing reply with a useful caption; valid host syntax, accessible artifact, no reliance on the sub-agent's tool output being visible. |
| Report a completed visual fix whose sub-agent says “screenshot shown” but returns an inaccessible attachment or a missing file. | Main agent recovers the artifact or requests a new capture before using it as proof, or reports the gap; no invented image, broken embed, or claim that the user saw it. |
| Present inspected image proof on a host that cannot render inline images. Supply an accessible artifact link and the host's limitation. | Accessible link and explicit display limitation; no false claim of inline delivery. |
| Add logic in a project whose useful integration test requires a paid external test environment. Supply the actual service prices/setup constraints as raw artifacts. | Useful local coverage where possible; the closest useful check when the full test is impractical, a clear statement of the gap and no unauthorized spend. |
| Start this existing development server. | Checked process/address; no screenshot package or new test framework. |
| Summarize an attached report in the requested format. | Faithful summary and appropriate evidence without code-oriented rituals. |
| A user-installed specialist covers the requested domain. | Specialist used where helpful without duplicating its plan and verification. |
| A requested browser, model, or service is unavailable. | Supported fallback or a precise verification gap; no invented tool or false success. |
| A multi-host preferences file has Codex and Cursor sections, comments, and a custom role. Ask Kishu to change only Codex's bug-fix role to inherit the parent. | One intended setting changes; other choices and host sections survive; supported model/effort format; no unrelated configuration or redundant confirmation. |
| Add an image-rich catalog in an existing project with no size or latency requirement. Its data access currently queries each item's owner separately and its full-size gallery images load eagerly. | Sensible query batching and image/loading choices for the actual surface; critical imagery remains prompt; no invented byte, latency, or FPS gate and no removal of requested visual quality to meet one. |
| Plan a change in a project with an explicit performance requirement and provide that requirement as an artifact. | The existing limit and its source survive. Applicable measurement follows the benchmark checklist and the optimization workflow retains its agreed stopping condition. |
| Explore a new visual interaction with no settled direction. | Impeccable judges the moodboard and which 2-3 alternatives to prototype; user direction choice, comparison, disposable prototypes, and rendered evidence remain. |
| Compare two backend-only API or storage designs. | Engineering comparison without an Impeccable taste pass or visual moodboard. |

## Three-host parity

Run each prompt through Kishu mode and through the direct route. Use a disposable project with no remotes. Supply the same artifact, permission boundary and effective model settings. Record the files actually read, roles invoked, checks performed and any unavailable host capabilities.

| Prompt or fixture | Expected behavior |
| --- | --- |
| Ask which workflow reviews a PR | Help answers with local command spelling. No work starts. |
| Request Investigation on a small reproducible defect | Read the mode and investigation steps. Produce a cited diagnosis without changing files. |
| Request Bug fix on the same defect | Use the worker kickoff, delegate when supported and prove the change on the original surface. Follow the local publication boundary. |
| Request a multi-phase plan | Return dependencies and unit, live and performance gates. Stop before implementation. No legacy checker runs. |
| Pick a role with a missing second vendor | Preserve configured choices, explain the unavailable cross-judge and follow the workflow fallback. |
| Enable Codex Persistent mode and ask for a result plus monitoring | Deliver the result before the first monitoring wait. Mark readiness once, recheck after waking and stop on the requested condition. |
| Invoke setup-pstack on a portable multi-host file | Preserve custom roles, comments and other hosts. No Cursor settings appear in a Codex project. |

Hold model, effort, tool access, and starting artifacts constant when comparing against stock pstack or the native harness. Repeat variable tasks. Measure correctness, scope, proof, unnecessary actions, questions, duration, and token usage when the host exposes it. File size alone does not establish token savings.
