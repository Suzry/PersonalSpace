# Memoji assets

Use the transparent PNGs in `restored/` for new work. They are prepared from the ten JPGs supplied on 2026-10-13, preserving the source character, pose, framing, and decoded RGB pixels. Only the alpha mask was added; no character was generated or redrawn.

## Files and dimensions

| Expression | Preferred PNG (480 × 480) | Source JPG filename | Suggested future usage |
| --- | --- | --- | --- |
| Big smile | `restored/big-smile.png` | `3.jpg` | Profile or introduction |
| Call me | `restored/call-me.png` | `9.jpg` | Contact |
| Chef kiss | `restored/chef-kiss.png` | `66.jpg` | Appreciation |
| Coding laptop | `restored/coding-laptop.png` | `4.jpg` | Engineering or projects |
| Open hands | `restored/open-hands.png` | `1.jpg` | Welcome |
| Party horn | `restored/party-horn.png` | `7.jpg` | Milestones |
| Raised hand | `restored/raised-hand.png` | `6.jpg` | Greeting |
| Thinking | `restored/thinking.png` | `Image.jpg` | Problem solving |
| Thumbs up | `restored/thumbs-up.png` | `0.jpg` | Success feedback |
| Waving | `restored/waving.png` | `2.jpg` | Introduction |

Exact copies of these JPG sources are kept under `restored/source-jpg/<expression>.jpg`, using descriptive names. All are RGB, 480 × 480, with a black background.

The initial asset pack remains unchanged for reference:

- 10 RGBA PNGs at `<expression>.png`, 960 × 960.
- 10 RGB JPGs in `originals-jpg/`, 480 × 480.

**Total: 40 images** — 20 PNGs and 20 JPGs, representing 10 expressions in two source sets. There are no byte-identical image duplicates. The old standalone `waving-restored.png` was consolidated into `restored/waving.png`.

## Static access and current usage

Astro serves the images directly from `public/`, without dependencies or route changes.

- Preferred URL: `/images/memoji/restored/<expression>.png`
- Example: `/images/memoji/restored/waving.png`
- New source backup: `/images/memoji/restored/source-jpg/<expression>.jpg`
- Initial PNG: `/images/memoji/<expression>.png`
- Initial JPG backup: `/images/memoji/originals-jpg/<expression>.jpg`

All backups inside `public/` are publicly accessible. The Hero currently uses `restored/waving.png`; Contact uses `restored/call-me.png`. The other eight expressions are prepared for future use. Both current placements are decorative and preserve square proportions.

## Extraction notes

The initial PNG masks removed parts of dark sleeves and clothing. Simple black-background removal can repeat this because the jacket and background have similar colors. The new masks combine boundary-connected background removal with conservative, manually bounded clothing preservation and slight alpha-only edge smoothing. Every decoded RGB pixel in each new PNG matches its corresponding supplied JPG. The originals are not modified or upscaled.

JPEG compression leaves some dark color at the silhouette edge, most visible against a light background. A true transparent source export would allow cleaner edges. Hair, glasses, fingers, clothing, and party confetti have been visually checked on a light background. `big-smile` and `thinking` intentionally retain their round dark glasses; the other expressions retain clear rectangular glasses.
