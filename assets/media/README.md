# Elixir Forge — Visual Slots & Easy-Swap Guide

Every image in `assets/media/` is mounted inside a fixed-ratio dark-framed container in `css/styles.css`. To replace a placeholder visual with a real project screenshot, studio photo, or team portrait, overwrite the matching file in place — no HTML or CSS edits are required.

## Visual Slots

| Slot | Filename | Page & Placement | Aspect Ratio | Recommended Size | Recommended Real-World Replacement |
|---|---|---|---|---|---|
| 1 | `services-workspace.webp` | `services.html` — showcase frame below jump navigation | `16:9` | `1600 × 900` px | Anonymised screenshot of a delivered workflow, private knowledge base, or renovated client web app |
| 2 | `process-blueprint.webp` | `process.html` — showcase frame below commitment strip | `16:9` | `1600 × 900` px | Real anonymised system roadmap, architecture diagram, or client workshop photo |
| 3 | `about-studio.webp` | `about.html` — right column of the opening editorial split | `4:3` | `1200 × 900` px | Real photo of the founder/team, Adelaide workspace, or on-premises hardware unit |

## Frame & Crop Notes

- Wide slots (`services-workspace.webp`, `process-blueprint.webp`) use `.media-frame--wide` (`aspect-ratio: 16 / 9`, `object-fit: cover`, `object-position: center`).
- The editorial slot (`about-studio.webp`) uses `.media-frame--editorial` (`aspect-ratio: 4 / 3`, `object-fit: cover`, `object-position: center 30%`) so future founder or team photos drop in without clipping faces or heads.

## 3-Step Swap Checklist

1. Export the replacement image as `.webp` matching the slot's aspect ratio and recommended dimensions (`1600 × 900` for `16:9` slots, `1200 × 900` for the `4:3` slot).
2. Save it directly over the matching filename in `assets/media/` (keeping the exact filename).
3. Hard-refresh the local preview (`python3 -m http.server 8000` -> `http://localhost:8000`) and verify the crop at desktop and mobile widths.
