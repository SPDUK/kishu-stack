# Codex

Use `$kishu:kishu-mode`, `$kishu:poteto-mode` or `$kishu:<name>` through the current skill inventory. For nested routes read the bundled files directly. The standalone export has only `$kishu-mode`. Optional always-on activation belongs in a short AGENTS.md reference.

- Map Task to the available agent tool, AskQuestion to the host question tool or a concise chat question, and todos to the current planner or a short working checklist. Map Cursor project workers to supported scoped agents. Keep concurrent writes disjoint. Honor the playbook's mandatory delegation wherever permitted. If unavailable, state the constraint and perform the permitted work locally.
- Codex has no guaranteed registration for the two Cursor agent types. For `poteto-agent` or `comment-sicko`, pass the matching absolute `lib/pstack/agents/<name>.md` path in the brief of a normal agent. Start with the upstream worker line and include the absolute internal mode path even when using a fresh context. Provide the adapter and constraints explicitly. Resume only under the upstream exceptions.
- Use the session's available model list, including list_agent_models when exposed. Pass model and reasoning effort separately. Use `fork_turns: "none"` when the tool requires it for explicit parameters. For `auto` or `inherit-parent` omit both overrides. Never send Cursor slugs to Codex. Without an applicable mapping inherit the current model. If the requested vendor or effort is missing, disclose it and follow the allowed fallback.
- For `setup-pstack` use [portable setup](../guides/models.md), normally `~/.kishu/models.md` under `## Codex`. Only consult a legacy `~/.cursor/rules/pstack-models.mdc` when explicitly selected or applicable to Codex. Never create Cursor rules or rewrite the main Codex configuration. Use Codex skill locations and AGENTS.md for the corresponding host concepts.
- For session pickup use only authorized current-workspace history, matching thread and working directory. Prefer host-provided context. Do not assume that the newest local transcript belongs to the active task.

## Ongoing work

Use the actual host's Persistent mode only when active. Keep implementing and verifying while useful work remains. When a requested result is ready and only monitoring remains, deliver it in chat before the first wait. If the host provides `update_up_next`, follow its contract with `result_ready: true`, a short status and `history_summary` covering the outcome and next check. Correct validation errors before waiting. Omit the flag before readiness and on later checks. Recheck the live condition after waking. Finish when the user's stop condition is met.

Without a persistence tool use supported foreground checks or an explicitly requested automation. Never imply that a file, a message or an unavailable scheduler will wake a session. Do not wait after a complete one-off task.

## Proof and tools

Use native shell, browser/computer tools, search, connectors and skill-authoring tools. Map create-skill to skill-creator when installed, control-ui to actual UI interaction and inspection, control-cli to exercising the real CLI, and deslop to focused diff review. Preserve the named checks and disclose missing external tooling. Pstack's cursor-team-kit, `/loop`, `drive`, and Cursor transcript paths are not required dependencies. Map them to the current host's equivalent; if absent, perform the useful step directly or report the precise unavailable check. Do not inspect other projects' chats to find transcripts.

In Codex desktop, deliver local image proof as Markdown image embeds in the main agent's final reply, using absolute filesystem paths and descriptive alt text. Use forward slashes on Windows and wrap paths containing spaces in angle brackets. A plain file link, inline-code path, relative path, or image viewed only through a tool does not render the image in the reply. For supported remote media or native attachments, use the host's permitted presentation mechanism; do not download media to bypass display restrictions.

Sub-agent image output is not automatically visible in the parent chat. Obtain an accessible saved path or supported attachment reference, inspect the image with the available image-viewing tool, then embed or attach it in the main reply. Check that each promised image is included and still accessible before sending. If the host exposes delivery or rendering status, check it; otherwise report only what was attached, without claiming the user saw it. When inline display is unsupported, give an accessible link and explain the limitation.

All bundled tool paths resolve from the plugin root, which is four directories above the internal router file. Keep command cwd at the user's project unless a command requires otherwise. On Windows use the actual shell's syntax. For Impeccable use `lib/impeccable/scripts/impeccable.cmd` when a POSIX shell is unavailable.
