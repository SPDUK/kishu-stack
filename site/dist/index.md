# Kishu — AI workflows and model routing for coding agents

> Route coding tasks in Codex, Cursor and Claude Code with Kishu. Follow a handoff, see how shorter briefs can save tokens and try the site checks.

Kishu is an open-source workflow plugin, used inside an existing coding agent. It is not a hosted coding service. The examples illustrate the workflow without calling AI models.

## How Kishu works

1. Describe the outcome in one prompt.
2. Kishu mode selects the workflow and applies your preferences.
3. Assign planning, implementation and review when useful.
4. Kishu’s design taste engine guides interface work.
5. Read what changed, what was checked and what remains.

## Roles and token usage

You can choose a supported model and reasoning effort for each role. Unset roles inherit the parent model. A small task can stay with the current agent.

[See how Kishu splits the work](https://spduk.github.io/kishu-stack/#subagents). Kishu uses pstack’s playbooks to decide when to bring in subagents. The planner identifies dependencies, the designer shapes the interface, implementers can build separate parts in parallel and a reviewer checks the changes. The main agent integrates and tests the result.

You can use a frontier model to plan a feature and a faster coding model to implement it. Each subagent gets the goal, relevant files and checks. Leaving out unrelated chat history can save input tokens.

## Installation and activation

The commands below install the v0.1.8 release. You need Python 3.11+ and Git. Choose one native plugin or standalone export per harness.

```sh
git clone --branch v0.1.8 --single-branch https://github.com/SPDUK/kishu-stack.git
cd kishu-stack
python scripts/kishu.py install --harness codex
```

Use `--harness cursor` or `--harness claude` for those hosts. Start a fresh session after installation. To refresh an existing development install, run the install command from that checkout. Kishu’s update command installs the latest published stable release.

| Host | Work command | Model setup |
| --- | --- | --- |
| Codex plugin | `$kishu:kishu-mode` | `$kishu:kishu setup` |
| Cursor | `/kishu-mode` | `/kishu setup` |
| Claude Code | `/kishu:kishu-mode` | `/kishu:kishu setup` |

## Common questions

### What is Kishu?

Kishu is an open-source workflow plugin for AI coding agents. It brings task routing, customizable model roles, design guidance, and ADHD-aware communication together in Kishu mode.

### Which coding agents does Kishu support?

Kishu provides native plugin entrypoints for Codex, Cursor, and Claude Code, plus a standalone skill export. It works inside your existing agent with the code and tools available in that environment.

### Can I choose different AI models for different roles?

Yes. Kishu setup helps you choose supported models and reasoning effort for planning, implementation, review, and other roles. Saved preferences guide delegation when it is useful. Available models depend on your host. Role preferences leave the model running your current chat unchanged.

### Can I ask for a plan before Kishu writes code?

Yes. Try “Plan the dashboard migration across three pull requests.” Kishu writes a Markdown checklist with each PR’s scope, dependencies, and verification steps. The bundled checker validates the plan’s structure. Live checks use your configured worker model. Implementation waits for your go-ahead.

### How can Kishu save tokens?

You can use a frontier model to plan the difficult parts and a faster coding agent to carry out the plan. A focused brief can save tokens by leaving out unrelated chat history. Savings depend on which steps need that context.

### What happens on a simple task?

Kishu can handle a quick question or a small edit in your current chat. It brings in another agent when the work benefits from a separate assignment and your host and instructions allow it.

## A real project

This website was built using Kishu mode. [Trace the actual handoffs and run five browser checks](https://spduk.github.io/kishu-stack/built-with-kishu.html). See [how focused briefs can save tokens](https://spduk.github.io/kishu-stack/#tokens) or [explore the three case studies](https://spduk.github.io/kishu-stack/case-studies/mmo.html).

## Open-source foundations

- pstack, Lauren Tan, MIT: engineering playbooks, adapted by Kishu.
- Impeccable, Paul Bakaus, Apache-2.0: design guidance.
- i-have-adhd, Ayoub G., MIT: the starting point for ADHD-aware communication.

Kishu’s code is MIT licensed. Original upstream licenses and notices remain with the bundle. Attribution does not imply endorsement.

## Source and documentation

- [Website](https://spduk.github.io/kishu-stack/)
- [Repository and setup guide](https://github.com/SPDUK/kishu-stack)
- [Build story](https://github.com/SPDUK/kishu-stack/blob/main/site/BUILD_STORY.md)
- [Verification record](https://github.com/SPDUK/kishu-stack/blob/main/site/VERIFICATION.md)
- [Licenses and attribution](https://github.com/SPDUK/kishu-stack/blob/main/THIRD_PARTY_NOTICES.md)
