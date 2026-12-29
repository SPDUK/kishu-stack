---
name: kishu
description: "Kishu entrypoint for $kishu mode <task> and administration. Use for /kishu setup to configure models and optional always-on use, /kishu help to browse workflows, or /kishu update to install the latest Kishu version from SPDUK/kishu-stack."
---

# Kishu

If the first argument is `mode`, as in `$kishu mode <task>`, immediately read [Kishu mode](../kishu-mode/SKILL.md) and route the remaining request through it. Skip administration in that case.

Respect explicit opt-outs. Run setup or update only when requested.

- `setup`: apply [host instructions](../../guides/hosts.md), then follow [setup](../../guides/setup.md).
- `update`: follow [update](../../guides/update.md).
- `help` or `list` shows the [full catalog](../../guides/catalog.md). Explain the available routes and local spelling without executing the examples.
- With no argument, briefly offer setup, update or help. Do not change settings until the user chooses.

Keep `kishu-mode` for ordinary work. Codex registers this dispatcher as `kishu:kishu`; use `$kishu:kishu setup` or `$kishu:kishu update`, or select it through `/skills`. Cursor uses `/kishu setup` and `/kishu update`; Claude Code plugin skills are normally namespaced as `/kishu:kishu setup` and `/kishu:kishu update`. Recognize the user's short spelling in ordinary prompts, without claiming the host supports custom slash commands it does not expose.
