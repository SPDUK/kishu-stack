# Kishu demo site

A static, responsive showcase for Kishu mode. Choose a character on the cover or the animated route map to open a brief. Three tasks have 14 illustrated steps, including a mock invitation and a webhook comparison. The illustrated [token section](dist/index.html#tokens) explains how a focused brief can save input tokens. The [subagent guide](dist/index.html#subagents) covers delegation, parallel work and specialist roles. The [build log](dist/built-with-kishu.html) documents the actual redesign and runs five site checks locally. The site makes no live model calls.

## Run locally

With Node.js installed, run these commands from this directory:

```sh
npm run dev
```

Open `http://127.0.0.1:4173`. The site has no runtime npm dependencies or build step. `dist/` is the complete deployable site and can be served by any static host.

## Check

```sh
npm test
npm run check
```

The behavior checks cover role selection, the routing walkthrough, the build log, discovery generation, destination selection, simulated orders and workshop booking. The recursive resource checker verifies local files (including responsive images), cross-page anchors, unique IDs and portable URLs across every demo. Discovery checks detect outdated generated files. See [verification](VERIFICATION.md) for the executed cases and limits.

## Edit

- `dist/index.html` — page structure and copy.
- `dist/styles.css` — responsive design, type, color, and motion.
- `dist/app.mjs` — handoff rendering, accessible tabs, copy controls, role selection and interruptible motion.
- `dist/poster.css` and `dist/poster.mjs` — the day and night scenes, character links, motion controls and lettering.
- `dist/samples.css` and `dist/samples.mjs` — outputs for the walkthrough steps. The invitation and comparisons use native controls.
- `dist/case-studies/mmo.html`, `mmo.css` and `collection.mjs` — project stories, paired screenshots and the Meridian chart.
- `dist/motion.mjs` — routing paths, tabs, project showcase, touch gestures, reduced motion and the mobile menu.
- `dist/built-with-kishu.html`, `proof.css`, `proof.mjs` and `proof-checks.mjs` — the build record, routing comparison and browser checks.
- [COMPONENTS.md](COMPONENTS.md) — visual references, component sources and licensing.
- `dist/demo-engine.mjs` — scenario data and deterministic playback controller.
- `discovery.config.mjs` — canonical address, search copy, social preview metadata, and FAQ content.
- `scripts/generate-discovery.mjs` — generate metadata, visible FAQs, `index.md`, `llms.txt`, `sitemap.xml`, and `robots.txt` from the shared source. Run `npm run discovery` after editing the configuration or generator.
- `dist/assets/` — original artwork, logo stamp sizes, favicon, and social artwork. The illustrated links open work by role. The puppy retains its original identity.
- `DESIGN.md` — design system extracted from the finished page.
- `asset-prompts/` — exact generation prompts for the puppy and head stamp.
- `brand-render.html` — source of the social artwork, available locally at `/__brand`.
- `scripts/brand-assets.mjs` — regenerate self-contained README lockups and copy them into the repository's `docs/brand/` folder.

The site serves all fonts and images locally. Font license notices are included in `dist/fonts/`. Original mascot PNGs carry provenance metadata. Each new illustrated WebP has an adjacent JSON record. The current social JPEG is a browser capture of `brand-render.html` with the Kishu stamp and illustrated landscape.

## GitHub Pages

Publish the contents of `dist/` as the Pages artifact. Asset URLs are relative, so the page works at both a domain root and a repository subpath. No application build or server is required. Canonical, social, and sitemap URLs are configured for the user-confirmed `https://spduk.github.io/kishu-stack/`.

The repository workflow deploys `site/dist/` only from public `main`, after both verification jobs pass. It can also be started manually after Pages is configured to use GitHub Actions. Code, font and generated-artwork notes are in the [license review](../docs/licensing.md).

See [DISCOVERY.md](DISCOVERY.md) for search and AI-discovery choices, regeneration, and the host-root limitation of `robots.txt` on a GitHub Pages project site.

The website's demo code samples are explanatory examples, not complete backend implementations. External navigation leads to Kishu's source repository and the credited upstream projects.

## Product language and credits

Kishu mode owns the routing. Its design taste engine guides interface work, and its ADHD-aware communication puts outcomes and decisions first. The build log shows those preferences in practice.

The visible credits section names pstack, Impeccable, and i-have-adhd, their authors and licenses, and their roles within Kishu. Keep those credits consistent with the root [README](../README.md#whats-inside) and [third-party notices](../THIRD_PARTY_NOTICES.md). The [build story](BUILD_STORY.md) records the evidence behind the site's real-world example.

The install panel points to a published tag. When preparing a release, update the static and interactive install commands, the plain-text instructions and the versions in the credits together. The FAQ in `discovery.config.mjs` supplies both the visible answers and `dist/index.md`. [Release history](https://github.com/SPDUK/kishu-stack/releases) · [Dependency verification](../docs/verification.md)

## Demo collection

| Demo | Local route | Interaction |
| --- | --- | --- |
| Veldrift | `/mmo/index.html` | Explore three original fantasy landscapes with accessible destination tabs. |
| Meridian | `/meridian/index.html` | Switch markets and timeframes, pause simulated prices, and place a fictional order. |
| Stillroom | `/stillroom/index.html` | Select a workshop/session, choose participants, and review a local demo reservation. |

These fictional products demonstrate different interface needs. They send no market orders, payments or reservations. All generated scenery and studio photographs have provenance records. The [public story](dist/case-studies/mmo.html) explains what happened and why without exposing downloads or a technical ledger.

`npm run mmo:record` rebuilds the internal readable decision log. `npm run mmo:check` checks Veldrift, its case study, local resources and ledger consistency. `npm test` includes behavior checks for all three demos. The main site lists them under `#examples`.
