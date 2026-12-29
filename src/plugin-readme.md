# Kishu

Kishu mode uses the bundled pstack router to choose the workflow for your request. Its design taste engine guides interface work, and its communication guidance keeps results easy to follow.

Use the [Kishu entrypoint](skills/kishu-mode/SKILL.md) for your task. Codex exposes it as `$kishu:kishu-mode` or through `/skills`; Cursor uses `/kishu-mode`; Claude Code uses `/kishu:kishu-mode`. Kishu also recognizes `/kishu-mode` in ordinary prompts once activated. Native command spelling is controlled by the harness.

Use [Kishu administration](skills/kishu/SKILL.md) to configure models and optional always-on activation, or to install the latest published stable release. In Cursor, use `/kishu setup` and `/kishu update`. In Codex, use `$kishu:kishu setup` and `$kishu:kishu update`. In Claude Code, use `/kishu:kishu setup` and `/kishu:kishu update`. The updater uses the dependency revisions reviewed for that release and preserves your personal model preferences.

## Workflow catalog

The [catalog](guides/catalog.md) links every bundled skill, playbook and delegate role. Choose Kishu mode for routing and design guidance or call a workflow directly. For example, use `$kishu:architect` in Codex, `/kishu:architect` in Claude Code or `/architect` in Cursor. For the original router use `poteto-mode` with the same host prefix. Give Kishu mode a playbook title and the task to request a specific route.

The [host guide](guides/hosts.md) maps model roles, native tools, worker prompts and paths. Direct and routed calls use the same [upstream workflows](lib/pstack/skills/poteto-mode/SKILL.md). If Kishu guidance conflicts with a routing or workflow decision, pstack takes precedence. User instructions, project requirements and host permissions govern every step.

## Multi-PR planning

The [planner](lib/pstack/skills/poteto-mode/playbooks/multi-phase-plan.md) lists dependencies and verification for each pull request. Implementation waits for your go-ahead. The [legacy plan checker](lib/pstack/skills/poteto-mode/scripts/check-plan.mjs) remains available for older plans that use its ten-scenario format. The current planner has its own criteria.

## Foundations and credits

- **Routing and engineering:** pstack, by Lauren Tan (MIT), with Kishu host adapters, public entrypoints and dependency fixes.
- **Design taste engine:** Impeccable, by Paul Bakaus (Apache-2.0), integrated into Kishu's workflow with permission-aware live copy editing.
- **ADHD-aware communication:** i-have-adhd, by Ayoub G. (MIT), adapted into Kishu's default communication guidance without its independent startup hooks.

Original licenses and notices remain included. See [third-party notices](THIRD_PARTY_NOTICES.md) for upstream links and adaptation details. Attribution does not imply endorsement.

This entire directory is the installable plugin. Keep its library and adapter directories together. The source repository provides installation, standalone export, optional always-on activation, and pinned-upstream update commands. See [source revisions](upstreams.lock.json) and [third-party notices](THIRD_PARTY_NOTICES.md).
