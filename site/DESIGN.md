---
name: Kishu
description: A Japanese woodblock print meets an interactive routing diagram.
colors:
  moonlight: "#011021"
  daylight: "#ffeac9"
  brush: "#ff552f"
  paper: "#fdf4e7"
  ink: "#102736"
  vermilion: "#e73619"
  action: "#de3217"
  link: "#c22d17"
  mint: "#94e8c7"
  peach: "#ff8968"
  muted: "#394956"
  wash: "#fffcf6"
  soft: "#f5ebdc"
typography:
  display:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "clamp(57px, 7.07vw, 146px)"
    fontWeight: 790
    lineHeight: 1
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "clamp(44px, 4.95vw, 74px)"
    fontWeight: 790
    lineHeight: 1.02
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Bricolage, Geist, sans-serif"
    fontSize: "clamp(24px, 2vw, 32px)"
    fontWeight: 700
    lineHeight: 1.14
  body:
    fontFamily: "Geist, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
  code:
    fontFamily: "Geist Mono, monospace"
    fontSize: "14px"
    lineHeight: 1.6
rounded:
  control: "99px"
  panel: "18px"
spacing:
  related: "12px"
  control: "16px"
  group: "24px"
  panel: "36px"
  section: "clamp(74px, 8vw, 124px)"
---

# Kishu design system

Four Kishu agents frame the title. The planner reads a map, the designer carries a brush, the implementer types and the reviewer inspects the work. Directly below, a folded message takes the visitor’s task through the router. Use large areas of pale paper for reading and deep ink for the network, night flight, installation and executable checks.

## Identity and type

Keep the original stamp and lowercase wordmark with its red stop. Pair Fraunces headlines with brush lettering. Bricolage identifies the brand and subheads. Geist handles reading and controls, with Geist Mono for commands. The scarf and printed sun pick up the vermilion display text. Use the deeper red for small links. Each of the four roles has a distinct icon and signal color. A peach title and a vermilion brushstroke connect the token explanation to the moonlit paper plane. Keep the illustration full bleed at the bottom of the hero and clear of actions at intermediate widths.

## Layout

The reading area runs to 1270px. The landscape artwork spans up to 2160px. At 740px and below, a separate tall print places the characters below the actions. Check all four links in both lighting conditions after any illustration change. The navigation becomes a menu at 900px. The walkthrough switches to a horizontal step selector there. The main columns stack at 740px. At 535px the graph becomes vertical, with the agents sharing a row. Test the two extreme positions of the screenshot divider at 320px.

The case studies use the same brand header, type, ink and paper as the homepage. The three arches lead to individual project spreads. Keep the phone capture clear of the main subject of the desktop shot. Each demo retains its own controls and type.

On the build log, a sticky index follows the seven chapters on larger screens. The list carries the full account without that index on phones and short windows. The matched routing captures must have identical bounds and remain legible through the text summary and explicit before and after controls.

## Interaction

The map presents four common roles. Each role opens its brief in the selected task. Designer uses the invitation example when the current task has no interface. The token section links to the subagent guide. Each portrait comes from the matching wide or tall night print. Preserve the common roles in the same order as the map. Keep the pstack specialists in a native disclosure that works without JavaScript.

A 4.8-second loop follows the measured endpoints. Pause when hidden or off screen. Preserve the visitor’s explicit pause. Under reduced motion keep the colored lines and role links visible with no moving planes. Scale the paper shape inside the moving group on small screens to keep its origin on the path.

The walkthrough advances at 3.9 seconds per step with pause, resume, step selection and a direct result. Reduced motion prevents the flight and automatic step transitions. The mobile menu moves keyboard focus into its links and returns it on Escape.

The cover starts at night. Switching to daylight loads the corresponding print at the current width. The sky has an independent pause button. Suspend painting off screen and in background tabs. Reduced motion removes drift and the circular transition. Keep text, characters and host marks still while the sky moves.

Tapping or focusing an interactive work sample pauses its timer. The showcase uses one front link, two project controls and a swipe. Its side previews extend past the frame on purpose. With scripts off, show three regular links. On the build log, present both covers in document order.

## Evidence

The [build story](BUILD_STORY.md), [references](COMPONENTS.md) and [checks](VERIFICATION.md) document the artwork, component adaptations, actual handoffs and local testing. Preserve attribution for the three Kishu foundations in the dedicated credits section.
