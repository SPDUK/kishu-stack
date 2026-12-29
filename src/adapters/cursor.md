# Cursor

Use the plugin's registered skill names, including `/kishu-mode`, `/poteto-mode`, `/poteto-help` and `/setup-pstack`. Resolve the bundled skill tree and worker paths in this installation. Avoid a second copy from a separately installed plugin.

Use Cursor's native Task, AskQuestion, todo list, agent roles, worktrees, and supported cloud or loop tools as the workflow specifies. Pass the absolute worker and mode paths. Use the registered `poteto-agent` and `comment-sicko` roles. If a role is unavailable, provide its file in `lib/pstack/agents/` to a general agent. Set background and model fields on the call when supported. Use a fresh agent per the mode rules.

Use the upstream defaults and `~/.cursor/rules/pstack-models.mdc` for native model setup, subject to explicit and portable preferences. Confirm slugs before passing them. Honor inheritance and the upstream fallback order. Report missing model diversity. Use only authorized workspace transcripts and installed integrations. Map unavailable team-kit commands to equivalent local tools. Keep optional automations dormant until explicitly requested.

For optional always-on use, point one Cursor rule at Kishu mode.
