---
name: correct
description: "Find the mistakes agents keep repeating in this repo and make each one impossible. Try architecture first, then types, then a lint whose error names the fix, then a test, and write docs last. Prove each check fails on a real past mistake. Repeat this each time the operator corrects you. Use for /correct."
disable-model-invocation: true
---

Apply [host instructions](../../guides/hosts.md) first. Read and follow the full [correct workflow](../../lib/pstack/skills/correct/SKILL.md) with the user's arguments. Resolve its resources relative to that file.
