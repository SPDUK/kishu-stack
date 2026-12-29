# Set up Kishu models

Configure pstack's role choices using the current harness's actual delegation capabilities. Use this for Kishu setup and portable storage of setup-pstack choices. It does not install the plugin or change the model selected for the main chat. If the user only asks how setup works, explain it without changing anything.

## Read the current choices

Use the first applicable configuration in the [host guide](hosts.md). Read only the current host's section in a multi-host file. Treat an unsectioned legacy rule as applying to its declared host, or the current host if no host is declared.

Follow `lib/pstack/skills/setup-pstack/SKILL.md` for the current roles, budget scales and migration rules. The portable file maps the roles pstack selects to models available on this host. Preserve custom settings on disk, but do not use retired roles to override pstack's decisions.

Keep an existing selected path when updating choices. For new personal configuration, use `~/.kishu/models.md`; use project `.kishu/models.md` when the user asks for project-scoped choices. Resolve `~` through the current host's home directory. The Kishu router reads these files, so Codex does not need to understand Cursor `.mdc` rules for the legacy fallback to work.

## Discover capabilities, then choose

1. Inspect the subagent tool's accepted model IDs and reasoning settings. A model available in the main-chat picker is not necessarily available for delegation. Use a host entitlement API when available. Never invent a model ID or infer an accepted reasoning field from a model name.
2. Retain the user's supported role choices. For `inherit-parent` or `auto`, omit both overrides. If a model or effort is unavailable, show the affected role and supported alternatives. Preserve cross-vendor requirements.
3. Ask for missing preferences using pstack's budget choices. Reuse choices already given in this chat.
4. Show the concrete role/model/effort changes. Resolve missing decisions; an explicit request for supported choices already authorizes those edits and does not need a second approval. A general question does not authorize choosing new preferences for the user.

On **Codex**, store a real model ID and reasoning effort separately, for example `<confirmed-model-id> <confirmed-effort>`. Pass them as separate tool arguments. Use `fork_turns: "none"` with an explicit override where required, and provide the task context in the brief. Do not append `-xhigh`, `-max`, or `-fast` to a GPT ID. On another host, use the format its tools actually accept; preserve its host section separately instead of reinterpreting one host's model IDs for another.

## Save only the requested settings

Preserve unrelated rules, comments, custom roles and other host sections. Update only the selected section. For example, a user who explicitly wants the parent model for bug fixes can record that choice as follows.

```markdown
# Kishu model preferences

## Codex
bug-fix: inherit-parent
```

Use `## Cursor`, `## Claude Code`, or the actual host name for another section. Panel roles accept comma-separated entries; each runner/reviewer entry counts as a candidate. The cross-judge pool selects one available model from a different vendor from the parent; an inherited alias cannot satisfy that requirement. If no such judge is available, disclose the limit and use the workflow's supported fallback. A configured panel does not make delegation mandatory for ordinary tasks.

If the configuration lives outside the plugin's built-in discovery paths, preserve or add one small reference in the host instructions so later Kishu chats can find it. Never copy personal model choices into the generated plugin. Read back the saved host section and report the changed roles, actual path, and any unsupported choices left unresolved. The choices can apply to subsequent delegations after reloading the file; start a new chat if the host has cached an old rule. For direct setup-pstack requests, retain its optional onboarding offers. Keep Kishu-only model changes focused on the selected settings.
