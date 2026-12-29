---
name: make-bot-ui
description: >-
  Use when building a custom UI (page, dashboard, buttons) that should wake a
  Grok Bot over a webhook, when the user must provide a webhook sender key, or
  when exposing that UI on Tailscale.
disable-model-invocation: true
---

Apply [host instructions](../../guides/hosts.md) first. Read and follow the full [make-bot-ui workflow](../../lib/pstack/skills/make-bot-ui/SKILL.md) with the user's arguments. Resolve its resources relative to that file.
