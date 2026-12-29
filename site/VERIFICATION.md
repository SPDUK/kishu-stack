# Verification

## December 29, 2026 · Kishu v0.1.10 release candidate

On the local preview, headless Edge at 1366px and 390px verified the v0.1.10 release link and the displayed and copied commands for Codex, Cursor and Claude Code. The check used an isolated clipboard. The handoff demo, specialist list, five build checks and round trips through the three case studies passed at both widths. No JavaScript or resource failures were observed.

All 48 site tests passed. The site checks validated discovery files, local resources and the MMO demo. The installer check now compares the site, generated guide and repository README with the plugin version. Public deployment remains untested for this candidate.

## December 17, 2026 · Kishu v0.1.8 release audit

The README, installation panel, copy actions and generated text guide point to v0.1.8. Edge verified each host’s copied command against the displayed text with an isolated clipboard. The native HTML fallback also used v0.1.8.

All 48 site tests, discovery checks, asset checks and MMO checks passed. Edge, Firefox and WebKit each exercised both lighting conditions, all 14 walkthrough steps and five public checks at 320, 390, 740, 768 and 1360px. The three browsers also followed the subagent guide and case study links into all three demos and back at 390 and 1366px. The 30-width layout sweep and six axe scans passed. These were headless browser checks on Windows.

## December 17, 2026 · Subagent guide

- All 48 site tests passed. The role consistency test now checks the four descriptions against the map, cover and feature walkthrough. The two tests that exercised the retired ticket went with that example. The site check covered 14 HTML/CSS files and 73 resources. The MMO check covered 35 resources and nine recorded decisions.
- Headless Edge 159, Firefox 146.0.1 and WebKit 26.0 checked the map and all three walkthrough results for the new output label at 390 and 1366px. Both links to the guide worked. Enter and Space opened and closed the specialist list. The list also worked at 320px with JavaScript disabled.
- Edge checked 30 widths from 320 to 2450px with the specialist list expanded. The layout fit. Automated axe scans at 390 and 1280px reported no violations in the tested states. The moving planes stayed within 0.29 CSS pixels of their paths over 351 samples across 13 widths.
- Reviewing the first render revealed that the portrait crops cut off the characters’ faces. Desktop and phone now use separate coordinates on their respective cover prints. The earlier build-log comparison preserves its original captures.

## December 17, 2026 · Invitation and case studies

- All 50 site tests passed. The site check covered 15 HTML/CSS files and 74 local resources. The MMO check covered 35 resources and nine recorded decisions. The discovery check included the three canonical pages.
- Headless Edge 159, Firefox 146.0.1 and WebKit 26.0 on Windows passed the handoff and collection journey at 390 and 1366px. The invitation accepted one visitor, blocked the second use, expired at seven days and reset. The second click target stayed in place. The code link opened the matching `invites.ts` change. The no-script pages also worked at 320px.
- Each browser opened every case study, expanded the project note, entered the demo and returned to the corresponding section. ArrowRight selected Glassroot in Veldrift. Meridian switched to its weekly view. In Stillroom, changing Clay & Coffee to two participants and clicking Review once showed the $136 total. The earlier implementation replaced the form on blur and could swallow that click.
- A Meridian regression test reproduced the daily chart discrepancy against the earlier market code. The corrected series agrees with the displayed daily percentage, including negative moves.
- Edge checked the homepage, build log and case studies at 30 widths from 320 to 2450px. All three fit. Automated axe scans reported zero violations on those pages at 390 and 1280px. Keyboard menu navigation, copy payloads, role links, reduced motion, the comparison slider and two runs of all five public checks passed.

These checks used browser viewports, simulated inputs and local data. The invitation demonstrates a possible role configuration. No external model calls, production database races, device tests or token measurements were part of the demo checks.

## December 17, 2026 · Illustrated cover and working examples

- All 47 Node tests passed, including four sample-rendering tests and a check that the cover, routing map and feature walkthrough agree about the roles. Site and discovery checks passed for 14 HTML/CSS files with 68 local resources. The MMO check passed for 22 resources and nine retained decisions.
- Headless Edge 159, Firefox 146.0.1 and WebKit 26.0 on Windows each opened both lighting conditions, all 14 steps, the next showcase project, both build-log covers and the five browser checks at widths of 320, 390, 740, 768 and 1360px with reduced motion. At all 15 combinations the pages fit the viewport and the work samples fit their containers.
- Inspecting the screenshots caught a defect even though those size checks passed. The variable font’s letters collided in the Windows WebKit render. A fixed 790-weight WOFF2 reduced the font file from 360,440 to 31,488 bytes. After regenerating the images and repeating the browser checks, the letters were separated on desktop and phone.
- The [previous](dist/assets/draft-before.jpg) and [current](dist/assets/draft-after.jpg) covers are Edge captures at 1360 × 882. The earlier page used a saved copy of its HTML, CSS and behavior modules. The build log’s lower slider preserves the two earlier routing diagrams.
- Edge also checked the current site and build log at 30 widths from 320 to 2450px. The rear showcase prints deliberately extend past the frame. Only the front print is an active link. All controls fit. Automated axe checks on both pages at 390 and 1280px, plus daylight, interactive samples and the showcase at 390 and 1440px, found no violations in those states.
- At 390 and 1440px, the daylight file loaded on demand in the appropriate orientation. Scenery pause, resume and reduced motion worked. The four character links selected the matching steps. A click or focus on an example paused playback, and the invitation, webhook and dashboard controls responded. The project picker passed keyboard navigation, looping and a simulated touch swipe. The menu, clipboard payloads, five checks, role selection and 320px no-script fallbacks were rechecked.
- The graph completed two cycles on each path at 390 and 1360px. With the new portraits, the largest deviation from the measured path was 0.29 CSS pixels in 351 samples across 13 widths. The pause and visibility checks still passed.

The tests used browser viewports, simulated touch and a clipboard substitute. No physical-device, hosted-deployment or live model cost tests were run. The browser checks on the public page exercise the example controller. The sections below record earlier revisions.

## December 17, 2026 · Four roles and focused briefs

The follow-up replaces the initial calculator and its checks. No token savings or real bills were measured.

- All 43 current Node tests passed. They cover the examples, explicit role jumps, the build log, discovery and the three showcase projects. The discovery and site checks covered 12 HTML/CSS files with 56 local resources.
- Before the fix, Edge saw only one iteration per plane and zero active animations after thirteen seconds. On the new map, Edge observed two complete iterations on each of the nine paths at both 390px and 1360px. The pause control held the same frame during a scroll away and back. The route automatically suspended off screen and resumed when visible. Changing to reduced motion left nine static connections. Changing back resumed playback.
- At small sizes, the initial version of the loop scaled the path origin with the plane. In the worst observed sample it missed its line by 144px. After limiting the transform to the artwork, 351 positions across 13 widths were within 0.32 CSS pixels of the intended path. The browser test sampled the plane origin at 22%, 50% and 78% of travel and compared its screen coordinates with the matching point on the SVG curve.
- The [original](dist/assets/route-before.png) and [revised](dist/assets/route-after.png) diagram captures use a 1240px viewport and the same centered 1170 × 240 region around seven seconds into playback. The local review folder also contains a 120-frame recording of one 4.8-second loop.
- All four role links, the backend fallback, the dashboard design step, the invitation example link, manual advance, pause, resume, reset, keyboard tabs and simulated touch swipes worked. The build log passed all five checks twice. The install, invoke and copy actions used a test clipboard. Both pages passed keyboard menu checks at four mobile widths, 320px fallbacks with JavaScript disabled, 30 layout widths from 320 through 2450px and automated axe checks at 390 and 1280px with no reported violations.

Checks used headless Edge 159 on Windows. Device hardware, other browser engines, a real clipboard and hosted deployment remain outside this pass. The checks below describe prior versions.

## December 17, 2026 · Initial illustrated homepage and build log

The [build log](dist/built-with-kishu.html) is a record of this local redesign. Its button runs five checks on website code. It cannot reproduce the original agent session or establish a savings benchmark.

- The original site passed 38 tests. The new version passed 48 tests on Node 24.15.0, including seven calculator cases and three checks for the proof page. Discovery generation and the site check passed across 12 HTML/CSS files and 55 local resources. The MMO checks passed with 22 resources and nine retained decisions.
- Local headless Edge 159.0.4402.55 on Windows checked both pages at 30 viewport widths from 320 through 2450px. Document width matched the viewport. Automated axe scans at 390 and 1280px reported zero violations on both pages after the button and footer names were fixed. The scan is not a full accessibility review.
- The diagram switched between two and seven paths. All three role links selected the corresponding step. A capture of the motion revealed that the first paper planes were offset from their paths by half the SVG bounds. Anchoring them at their drawing origin put them back on the curves. Static connections remain under reduced motion.
- Tested all three tasks, step selection, pause, resume, direct results, host commands, copy payloads, model choices, slider changes and reset. The browser used an isolated clipboard substitute. A simulated touch swipe across the prompt changed the task. Focusing the copy control keeps that gesture separate. The 320px JavaScript-disabled view retained installation instructions, native FAQ disclosures and the build story.
- Reproduced the old playback issue by loading with reduced motion on, turning it off and pressing Play. The old page jumped to Complete. The fixed one entered Playing. Turning reduced motion back on finished playback. Keyboard menu entry, traversal, Escape and Space were rechecked on both pages at 320, 390, 768 and 900px after focus was corrected.
- The reviewer found that the browser Back action restored form controls after the initial render. To reproduce, choose the bug task, set all three roles to the current model, move the slider to 100%, open the build log and navigate back. The original view incorrectly used 50,000 tokens and $0.2720. The corrected view used 22,500 and $0.1625. The reviewer independently verified the results and the setup request at 390 and 1280px. These numbers are fictional examples.
- The five public checks passed twice, including the independent arithmetic sweep. Three positions of the screenshot divider at eleven widths fit after fixing a 2px overflow at 320px. The five build-log chapter links tracked their sections. With every disclosure open, the expensive refactor case and both route views fit at the same eleven widths.

Screenshots are in the ignored local folder `.impeccable/review/route/`. The first pair of history captures was retired with the calculator. The actual devices, other browser engines, a real clipboard, live provider billing, hosted CI and deployment were outside this check. The install commands remain on the published v0.1.7 tag.

## Kishu v0.1.7 installation and planner FAQ — November 19, 2026

The FAQ explains multi-PR planning and names the three dependencies bundled in v0.1.7. The install panel links to the v0.1.7 release and pins the clone command to its tag.

All 38 site tests passed, along with discovery freshness, resource and anchor checks, and the MMO story checks. In local Edge at 1280px and 390px, all three host tabs showed the tagged install command. The planning and dependency answers opened with the keyboard and fit the viewport. With JavaScript disabled, the native disclosure opened and the stable installation instructions remained readable. The generated Markdown included the same planning guidance.

## Public demo collection — November 4, 2026

Veldrift (immersive MMO concept), Meridian (simulated trading dashboard), and Stillroom (local workshop booking) replace the earlier third-party-media study. The three products are fictional. Generated-image provenance and the concise build narrative are retained; earlier source-media evidence is excluded from publication.

Executed locally:

- `npm --prefix site test`: **38 passing tests** — eighteen existing routing/discovery cases, six market/order cases, two destination-selector cases, and twelve workshop-booking cases.
- `npm --prefix site run check`: discovery freshness, JavaScript syntax, and **43 local resources across ten HTML/CSS files** passed. The recursive resource check covers all three demos and the public story, including responsive images, cross-page anchors and project-subpath portability.
- `npm --prefix site run mmo:check`: Veldrift and story resources, responsive sources, and the readable decision record passed.
- Browser interaction: destination tabs changed the scene and supported Home/End navigation. Meridian paused price updates, switched to Ethereum and a one-week chart, rejected an unaffordable order, and applied a simulated $1,000 buy to its cash and activity. Arrow-key chart inspection worked. Stillroom rejected review without a session, then reviewed and confirmed two participants for November 21 at $136, explicitly without sending a reservation or payment.
- Responsive matrix: the main page, all three demos and the story were checked at **320, 768 and 1440px** viewport widths. Each finished with `scrollWidth === clientWidth`. The 320px Meridian check exposed a body minimum width that ignored the Windows scrollbar; removing it let the layout fit the actual 305px content width. Separate 390px captures were inspected for composition and readable copy.
- Visual corrections: Veldrift's phone cartographer crop now keeps the face visible; hidden line breaks retain spaces; the remaining 11px narrow-screen navigation became 12px. Ten generated images were inspected and encoded at their original dimensions. Gallery previews are fresh captures of the replacement pages.
- A single Impeccable detector pass covered the changed main, MMO and story files. It reported wrapper-padding warnings and differences from the older shared design scale, plus existing cream/Geist and deliberate italic Didot choices. Rendered gutters and separate brand directions were inspected; this is not a claim of a clean detector result. Meridian and Stillroom each received one author-run pass, with their sub-12px text corrected.

A fresh independent finish reviewer inspected all sixteen supplied captures and sampled the relevant source. Its disposition was **ship**, with no material fixes. The review judged the recorded directions and final renders; historical approved comps and quality-board artifacts were unavailable, so no pixel-parity claim is made.

Evidence lives locally in `.impeccable/review/public-collection/`, excluded from the public repository. Full-page captures can reconstruct an offscreen fixed skip link as visible; DOM inspection confirmed Meridian's unfocused skip link remains above the viewport. This capture artifact is not treated as a product state. Hosted CI and deployment results are tracked in [GitHub Actions](https://github.com/SPDUK/kishu-stack/actions/workflows/verify.yml).

## Horizontal overflow follow-up — November 3, 2026

- Reproduced in the user's current 867px viewport: document client width was 852px, scroll width was 853px, and the rotated puppy extended to 853.04px. The previous checks missed the range between the tablet and desktop breakpoints.
- Moved the puppy's inset positioning rule from the 850px breakpoint to the 1100px breakpoint, where the page gutters first narrow. The caption reserves space for the inset artwork, including on mobile. Its animation and keyboard focus remain intact.
- Repeated the original check: client and scroll widths both equal 852px; the puppy's resting right edge is 829.04px. Enter activation moved the puppy while the page remained at 852px scroll width.
- Checked 17 viewport widths: 320, 360, 361, 390, 400, 401, 600, 601, 768, 850, 851, 867, 1024, 1100, 1101, 1280, and 1440px. Every check had `scrollWidth === clientWidth`.
- `npm run check` passed. Fresh evidence: `.impeccable/review/overflow-fixed.jpg` at the user's original viewport. The temporary viewport override was reset.

## Motion and discovery revision — November 3, 2026

- `npm test`: **18 passing tests**. The original thirteen behavior tests still pass; five discovery tests cover project-subpath URLs, rejected local/ambiguous canonical addresses, escaped HTML and valid JSON-LD, idempotent generation, and consistent facts across visible and textual answers.
- `npm run check`: JavaScript syntax, generated-file freshness, and all **16 local resources** passed. Canonical, sitemap, and social URLs use the user-confirmed `https://spduk.github.io/kishu-stack/`. No public deployment or indexing was verified.
- Browser: the new puppy button worked with click and Enter, retained a visible keyboard focus ring, and announced its greeting. The rendered transform changed during activation. FAQ disclosures worked by keyboard and pointer. The demo played, could show its result, and returned to a paused planning step; its workspace remained fully opaque while focused.
- Responsive checks: **320, 390, 768, and 1280px**. The first narrow-screen pass found the rotated puppy extending beyond the actual document client width. Its position was corrected for screens below 850px. Rechecks used `scrollWidth` against `clientWidth`, accounting for the scrollbar, and found no horizontal overflow at those widths.
- Motion implementation: staggered hero arrival, a 1.25s puppy tilt, wordmark greeting, one-time 620–760ms text/surface entrances, and a 320ms FAQ reveal. All use already-visible defaults. Preference changes and page hiding cancel decorative motion; focusing a revealed section cancels its entrance. Reduced-motion guards and the existing zero-delay playback test were reviewed; OS-level preference emulation was not available in this browser tool.
- Social image: the new browser-rendered JPEG was inspected and its file header verified as **1200 × 630**, approximately **48 KiB**. It uses the original unnamed puppy artwork.
- Browser console: no warnings or errors during the exercised session. The browser's read-only inspection API does not expose `document.getAnimations()`; computed styles and rendered states were used instead.
- A separate direct HTTP/MIME probe was blocked by the shell sandbox's loopback connection restriction (`EACCES`); its temporary server was stopped. Browser verification used the existing local preview. MIME mappings for the new Markdown, XML, and JPEG files were inspected in `server.mjs`.
- One Impeccable mechanical pass reported wrapper-padding warnings, existing palette/font choices, and design-scale advisories. Computed spacing and screenshots confirmed the section gutters and borders were inset as intended. The warm palette and self-hosted type are established product choices. The pre-existing design sidecar remains stale; this was not a clean detector pass or a sidecar repair.
- Fresh evidence: `.impeccable/review/motion-desktop.jpg`, `motion-desktop-full.jpg`, `motion-mobile.jpg`, and `motion-mobile-full.jpg`. `dist/assets/kishu-social.jpg` is the deployable social card. The source and regeneration policy are documented in [DISCOVERY.md](DISCOVERY.md).

## Value-led revision — November 3, 2026

- `npm test`: **13 passing behavior tests**. Coverage includes conditional four/five-step routes, replay, pause/resume, manual inspection, show-result completion, scenario switching, stale callbacks, disposal, reduced-motion completion, model-role setup requests, and host commands.
- `npm run check`: JavaScript syntax and local resource/anchor/ID checks passed. All 11 local resources remain valid under a project subpath.
- Browser: all three scenarios inspected; a complete refactor playback reached its final output. Switching scenarios while playing reset the route. Manual steps pause, resume continues from the same step, and result/replay paths work.
- Model playground: selecting deep reasoning or the current model updates the role labels, handoff destinations, allocation view, summary, and copyable setup request. All-current-model configuration shows the single-model explanation.
- Keyboard: scenario End selected the final scenario; editor Home and ArrowRight selected Codex and Cursor. Native selects remain keyboard accessible.
- Host commands: Claude Code and Cursor installation/invocation strings matched the repository. The demo invocation and copy source now follow the selected host.
- Clipboard: copy controls reached the success state, but the browser automation clipboard API returned an empty string. OS clipboard contents were not independently verified. The setup request is also selectable under “Read the setup request.”
- Responsive checks: **320, 390, 768, and 1280px** viewport widths had no horizontal document overflow. The 320px check exposed clipped native-select text; selectors now stack at full width below 400px and were rechecked. Fresh desktop and mobile captures were inspected.
- Browser console: no warnings or errors during the exercised session.
- Motion: the rendered handoff uses a bounded 360ms transition; repeated actions cancel the previous animation. Playback pauses when the page is hidden. The zero-delay reduced-motion controller path is unit tested; the CSS media query and live preference listener were inspected. Browser emulation of the OS preference was not available through the current browser capability.
- Independent review found and verified fixes for resume position, selected-host copying, and conditional savings wording. Final source and screenshot review found no material remaining issues.
- Impeccable mechanical scan ran once. It flagged small text, apparent padding omissions, and differences from the prior design scale. All 10/11px text was raised to a 12px minimum, narrow selectors were corrected, and DESIGN.md was updated for the actual layout. Wrapper-padding warnings were checked against the rendered section gutters and inner containers. The scan was not rerun; do not describe it as a clean pass. The pre-existing Impeccable design sidecar is stale and was not regenerated.
- The public page contains no mascot name, mascot gallery, or download offer. The downloadable archive was removed. Original image-generation prompts remain historical provenance, including the original dog-breed description; they are not shown as a character name.

## Evidence

Fresh captures are local under `.impeccable/review/`:

- `routing-desktop.jpg` — desktop hero.
- `routing-desktop-full.jpg` — complete desktop page.
- `routing-mobile.jpg` — complete 390px mobile page.

This website is a real Kishu project. The three engineering scenarios and model profiles are illustrative, not executed model sessions. There are no measured cost, token, or speedup claims. This remains a local static site; publication was not part of this revision.
