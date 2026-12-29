---
name: principle-separate-before-serializing-shared-state
description: "Apply when concurrent actors might write to the same file, branch, key, or state object. Eliminate the sharing first; serialize structurally only when one shared writer is a real invariant."
disable-model-invocation: true
---

Apply [host instructions](../../guides/hosts.md) first. Read and follow the full [principle-separate-before-serializing-shared-state workflow](../../lib/pstack/skills/principle-separate-before-serializing-shared-state/SKILL.md) with the user's arguments. Resolve its resources relative to that file.
