---
name: principle-guard-the-context-window
description: "Apply when context is filling up: large outputs, long files, repeated reads, fan-out planning. Route bulk to subagents; keep summaries in the main thread, not raw payloads."
disable-model-invocation: true
---

Apply [host instructions](../../guides/hosts.md) first. Read and follow the full [principle-guard-the-context-window workflow](../../lib/pstack/skills/principle-guard-the-context-window/SKILL.md) with the user's arguments. Resolve its resources relative to that file.
