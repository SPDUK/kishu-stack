# This site is a Kishu case study

The Kishu demo website in this repository was built using Kishu mode in Codex. The user explicitly confirmed that this work may be used as a real-world example in future site copy and demonstrations.

## December 17, 2026 redesign

The [public build log](dist/built-with-kishu.html) describes this revision. It records an actual single-model build. The lead assigned four workers at the same Max effort setting. This run had no measured token or billing benchmark. The following table records the initial redesign before the follow-up below.

| Assignment | Contribution | What the lead used |
| --- | --- | --- |
| Site planning | Ran 38 baseline tests. Mapped existing links, discovery generation and controls. Reproduced a motion preference edge case at controller level. Proposed shared budgets plus a handoff allowance. | Passed the budgets to the comparison implementer. Preserved the demo anchors and stable install. Reproduced the playback bug in Edge. |
| Comparison implementation | Wrote the original calculator and seven tests. Checked 8,181 combinations. | Connected the same choices to the graph, walkthrough, model setup request and estimate. Kept the case where tokens fall and cost rises. |
| Dependency implementation | In parallel, kept the plugin refresh narrow. Reproduced a Windows batch failure and preserved CRLF in the bundle. | Read the project design files directly when the installed launcher failed. The local launcher check used stand-in engines. See [package verification](../docs/verification.md). |
| Independent review | A read-only reviewer found a tab order that skipped every mobile menu link and a restored form with stale results after Back. Rechecked both repairs and found a narrow comparison-handle overflow. | Corrected focus, recalculated from restored inputs and reduced the handle at the smallest sizes. Published neither the candidate package nor the preview. |

The lead produced the artwork, component adaptations, page layouts and integration. The [reference notes](COMPONENTS.md) explain how the team used recent site showcases. The [verification record](VERIFICATION.md) separates browser results from unit tests. The before and after captures are actual local renders. Recheck both a feature’s underlying calculations and its state after a round trip through browser history.

### Follow-up after the first preview

The initial calculator compared different rates as well as different token counts. Assigning the example reasoning profile to every role raised the hypothetical price even as the shorter brief reduced input. That distracted from the reason to route. The follow-up retired the calculator, the switch, the rates, the generated setup request and the price-based checks. The night flight now illustrates how an agent can work from a shorter brief. Previous verification totals describe the original prototype.

The map showed only three roles and ran once. It now loops on screen with a pause control and exposes four briefs. Designer opens the current interface task or falls back to the invitation example for a backend task. A phone screenshot caught a second problem that iteration counts missed. Scaling the moving group had also scaled its position. Scaling just the geometry put each plane back on its line. The [route comparison](dist/built-with-kishu.html#history) uses local captures made about seven seconds after the route came into view. The live checks now cover role selection, placement of design work and playback as well as command handling.

The lead made this follow-up directly. The four original assignments above belong to the initial redesign.

### Second design pass

The first cover promised a team and pictured a single dog. The revised scene gives the four roles a map, a brush, a laptop and a magnifying glass. Each illustration opens the corresponding brief. The lead used the original Kishu stamp to guide the art, paired daylight and night compositions for two aspect ratios, and drew the flying leaves and glints independently of the static image. Compare the [previous](dist/assets/draft-before.jpg) and [current](dist/assets/draft-after.jpg) covers in the build log.

One additional implementation agent owned the sample renderer, its styles and tests. The lead retained the shared controller, page integration, visual direction and browser checks. Separating that work exposed an interface decision. The old bullet lists duplicated what the interactive examples now show. We removed the lists and keyed the examples by scenario and role. A tap or keyboard focus pauses the active step without replacing its controls. The 14 examples are illustrations. The handoff above was real.

The first small-screen render clipped the menu at 320px and covered parts of the faces with role controls. We narrowed the header, moved the controls toward the props and reran the layout sweep. Testing the alternate print exposed a cut along the top of the sun. Its edge follows an arc now. WebKit passed all the width checks, yet a screenshot showed the headline letters colliding. Pinning the font axes and serving one small WOFF2 fixed the spacing in the follow-up renders. The routing diagram comparison records the earlier animation fix, before the portraits were added.

### Case studies and the subagent guide

The [router](https://github.com/SPDUK/kishu-stack/blob/v0.1.8/plugin/lib/pstack/skills/kishu-mode/SKILL.md) respects the user’s choice of models. [Role setup](https://github.com/SPDUK/kishu-stack/blob/v0.1.8/plugin/lib/pstack/skills/setup-pstack/SKILL.md) can pair a frontier planner with a faster coding agent. Unset roles inherit the parent model. An early version invited readers to test a single-use link. That demonstrated a feature detail and left the division of work unclear. The [subagent guide](dist/index.html#subagents) now explains how the main agent splits a request and checks the combined work. The token section shows how the planner can pass a focused brief to a coding agent.

For the actual refresh, three implementation agents worked in parallel on Veldrift, Meridian and Stillroom at the requested common effort setting. The lead owned the homepage, [case studies](dist/case-studies/mmo.html), shared navigation, integration and browser checks. The chart and booking fixes came out of that work. Each spread uses captures of the corresponding demo. Test the whole journey, including the first click after editing a form field and the return link from each project.

The sections below describe the earlier site.

## The actual brief

The user invoked `kishu:kishu-mode` and asked to “build me a demo site showing off kishu mode,” with Japanese styling and an original chibi Kishu puppy that could serve as a website mascot, README mark and favicon.

That first request established the build. Follow-up direction confirmed the model preferences, enabled Kishu for this project, and chose local development with GitHub Pages as the intended hosting destination.

## What Kishu produced

- A responsive static website with Japanese-inspired typography, color and composition.
- An original full-body puppy and a compact head stamp, with transparent PNGs, optimized web artwork, favicon exports and light/dark README lockups.
- Three interactive, clearly labeled engineering walkthroughs with replay, scenario switching, keyboard navigation and host-specific commands.
- Eighteen passing tests for the demo controller, model-role requests, command mappings, and discovery generation.
- Browser inspection of desktop and mobile layouts, with supporting text and narrow-screen overflow corrected during verification.
- An independent design review with a `ship` verdict and no material fixes.
- A documented design system, self-hosted fonts, and relative asset paths checked for a GitHub Pages project subpath.

## Useful copy grounded in this work

> This site was built with Kishu mode.

> One Kishu brief became a responsive site, original puppy artwork, interactive demos, and passing behavior tests.

> The page you’re looking at is a real Kishu project. Explore its source, its model-routing examples, and the checks behind it.

The site's own build is the real case study. Its three engineering walkthroughs remain illustrative scenarios. The executed tests cover the site’s actual demo controller, model-role request generation, and command mappings.

## Evidence

- [Website source](dist/index.html)
- [Demo controller](dist/demo-engine.mjs) and [executed tests](tests/demo-engine.test.mjs)
- [Verification record](VERIFICATION.md)
- [Design system](DESIGN.md)
- [Brand assets and usage](dist/assets/BRAND.md)
- [Original puppy prompt](asset-prompts/puppy.txt) and [stamp prompt](asset-prompts/stamp.txt)
- Local rendered evidence: `.impeccable/review/desktop.jpg`, `.impeccable/review/mobile.jpg`, and `.impeccable/review/local-preview.jpg`

Use these artifacts to support concrete claims. The record contains no measured development-time savings, cost savings, or performance benchmark.

## Value-led revision

The follow-up brief removed the mascot showcase and download offer, kept the puppy as unnamed flair, and made model routing the central story. The hero now visualizes a focused planning-to-implementation handoff. The workflow overview identifies Kishu, pstack, conditional Impeccable guidance, and clear output. The three examples expose role assignments, bounded briefs, design checks, and honest remaining gaps. A local model-role playground updates the walkthrough and creates a setup request. It does not claim to execute models or report measured savings.

## Motion and discovery revision

The user asked for a polished feel with animated puppy details and soft page entrances, then confirmed `https://spduk.github.io/kishu-stack/` as the canonical public address. This revision added a bounded puppy greeting, a logo tilt, one-time section reveals, gentle FAQ answers, and explicit motion cancellation for reduced-motion preferences, focus, and page visibility. Browser checks found a rotated mascot outline extending a few pixels beyond a narrow viewport; its smaller-screen positioning was corrected.

The same revision added practical FAQs and a shared source for search descriptions, social metadata, structured data, the sitemap, and textual product references. A new 1200 × 630 social card carries the planning/build/review story. The website remains static, with no added runtime library. See [discovery decisions](DISCOVERY.md) for source guidance and the GitHub Pages robots-file limitation. Publication and indexing were not performed.

## Three briefs, one collection

The user asked for original image-generated MMO artwork, a simulated dark trading dashboard, and a contrasting third demo. The public collection contains Veldrift, Meridian and Stillroom. These are real Kishu builds for fictional products.

The main agent defined independent scopes and delegated each demo to a coding worker using the user's configured `gpt-6.1-sol` model with `xhigh` reasoning. The main agent owns generated assets, integration, the concise public story and release verification. The image-generation tool creates scenery and studio photography from authored prompts, with no reference images supplied.

[The visual story](dist/case-studies/mmo.html) focuses on what happened and why. [The decision record](mmo/DECISIONS.md) distinguishes the user's instructions, Kishu guidance, agent choices, tool execution and observed outcomes. Asset prompts are provenance; they are not a hidden reasoning transcript. Requested worker settings are recorded, but runtime model identity, token use, costs and savings are not measured.

All earlier third-party game artwork, footage, derivative screenshots and acquisition scripts were excluded before the public release. The current gallery uses original generated artwork and fresh screenshots of the new demos. The user authorized a new parentless release history before publication. [Verification](VERIFICATION.md) records what has actually been checked.
