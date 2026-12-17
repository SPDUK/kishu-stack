# Kishu artwork maintenance

The same unnamed puppy is used as decorative flair across the website, README and favicon. It has no separate character name or downloadable identity package. The original AI-generated raster artwork is included at full resolution, with alpha transparency preserved.

## Files

- `kishu-puppy.png`: full-body mascot, transparent 1280 × 1280 original.
- `kishu-puppy.webp`: optimized 768 × 768 web version.
- `kishu-stamp.png`: compact head mark, transparent 1280 × 1280 original.
- `kishu-stamp-128.png`, `kishu-stamp-256.png`: ready-to-use sizes.
- `favicon-32.png`, `favicon.ico`: browser icons.
- `apple-touch-icon.png`: 180 × 180 touch icon.
- `kishu-readme-light.svg`, `kishu-readme-dark.svg`: self-contained wordmark lockups with embedded mascot and font.
- `kishu-social.jpg` is the current 1200 × 630 social preview, rendered from `site/brand-render.html` with the stamp and the new illustrated landscape.
- `kishu-night.webp` and `kishu-day.webp` are 1672 × 941 cover plates. Their `-tall.webp` counterparts have separate 941 × 1672 compositions. Keep role links aligned with the painted props in both views.
- `role-stamps.webp` is a transparent four-portrait strip in planner, designer, implementer and reviewer order. `whole-team.webp` is the brush lettering mask. Each has a generation record alongside it.
- `draft-before.jpg` and `draft-after.jpg` are local Edge screenshots for the cover comparison at 1360 × 882, both with reduced motion.
- `kishu-leap.webp`, `kishu-flight.webp` and `kishu-studio.webp` are original 1536 × 1024 illustrations. See their adjacent JSON files.
- `route-before.png` and `route-after.png` show the original animation and its first correction in Edge. These captures predate the role portraits. Both use the same 1170 × 240 view around the center of the routing diagram around seven seconds after it entered view.
- `kishu-social.png`: preserved artwork from the earlier page revision; no longer referenced in public metadata.

## Colors

| Role | Color |
| --- | --- |
| Ink | `#192C26` |
| Vermilion | `#ED5035` |
| Mint | `#B7D4BD` |
| Paper | `#F6F3E9` |
| Ivory | `#FFF9EC` |

Use the stamp at 24 pixels and above; use the full puppy at 96 pixels and above. Leave at least one ear's width around the silhouette. Preserve the proportions and original colors. For a single small mark, use the transparent PNG instead of adding a separate container. The ivory silhouette works on light and dark backgrounds.

## README example

```html
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/brand/kishu-readme-dark.svg">
  <img src="docs/brand/kishu-readme-light.svg" width="480" alt="Kishu — Big ideas. One command.">
</picture>
```

For a simple stamp: `<img src="docs/brand/kishu-stamp.png" width="96" alt="Kishu puppy">`.

Fraunces, Bricolage Grotesque, Geist and Geist Mono use the SIL Open Font License. Their license notices ship with the site. No third-party character artwork was used as a reference.
