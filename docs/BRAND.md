# Bloom identity

Bloom turns curiosity into a learning path. The identity idea is **learning unfolds**: four broad forms suggest an open book growing into a bloom. The open center and paired lower forms keep it readable at favicon size. The flat mark identifies the app; Pip, the existing blue fox, remains the companion for welcome and lesson completion.

**Brand line:** Big curiosity. Small steps.  
**Supporting line:** Turn what you want to learn into a path of your own.

Use welcoming, concrete language. Encourage a next step and acknowledge effort. Avoid streak guilt, unsupported mastery claims, and claims that disabled commerce or email features are available.

## Asset set

All asset paths below are relative to `public/brand/`. The 2026-10-23 refresh preserves the existing filenames and adds a 64 px PNG favicon.

| Asset | Use / dimensions |
| --- | --- |
| `logo-horizontal.svg` | Primary forest mark and outlined Nunito wordmark, 306 × 80; wordmark uses currentColor with ink as the default |
| `logo-stacked.svg` | Centered lockup, 256 × 168 |
| `logo-compact.svg` | Narrow lockup, 170 × 48 |
| `logo-mono.svg`, `logo-reversed.svg` | Single currentColor / paper on a dark background, 306 × 80 |
| `mark.svg`, `mark-mono.svg`, `mark-reversed.svg` | Forest / currentColor / paper mark, 64 × 64, transparent canvas |
| `app-icon.svg` | Forest rounded tile with leaf-colored mark, 512 × 512, transparent corners |
| `app-icon-192.png`, `app-icon-512.png`, `app-icon-1024.png` | Matching raster icons at the named sizes |
| `app-icon-maskable.svg`, `app-icon-maskable-512.png` | Full square forest canvas, 512 × 512; foreground inside central 80% safe circle |
| `favicon.svg`, `favicon-16.png`, `favicon-32.png`, `favicon-48.png`, `favicon-64.png` | The same mark, optically enlarged for small browser tabs |
| `apple-touch-icon.png` | 180 × 180 full-bleed square; the device supplies its corner mask |
| `og-image.svg`, `og-image.png` | 1200 × 630 social artwork: Bloom, the established headline and supporting line, and the flat mark |
| `brand-sheet.svg`, `brand-sheet.png` | 1200 × 1120 reference: lockups, clear space, size samples, palette, type and usage |
| `app-icon-data-uri.txt`, `favicon-data-uri.txt` | Matching base64 SVGs for hosts that explicitly support data-image URLs |
| `nunito-variable.ttf`, `nunito-OFL.txt` | Existing self-hosted typeface and SIL Open Font License, unchanged |

Logo and social-card lettering remains outlined from the bundled Nunito source, so those files do not depend on font installation. The brand sheet's instructional labels use system sans. The app continues to use Nunito for display and system sans for reading; no font or layout changes belong to this refresh.

## Construction and color

- Preserve all four filled forms and the open central seam. No face, stroke, gradient, shadow, rotation or stretching.
- Clear space: at least one quarter of the 64-unit mark box on each side. The wordmark aligns optically with the mark.
- Minimum mark: 16 px for a favicon, 24 px in the interface. Use the compact lockup only when its wordmark is at least 12 px high. Prefer the primary lockup at 150 px wide or larger.
- Pair the mark with the written name on first view. `BloomMark.vue` stays decorative because its navigation callers already include Bloom. Standalone controls need an accessible name.
- The identity uses forest and ink, with leaf as an icon accent and paper as the canvas. Keep existing sun, sky, coral and lilac UI surface tokens unchanged. Use ink or forest for copy, never pale surface colors on paper.
- Ink on paper: **12.98:1**. Forest on paper: **6.84:1**. Leaf on forest: **5.31:1**. All three exceed 4.5:1 for normal text.
- Pip's appearance, animation, files and placements are unchanged. The new social card intentionally centers the brand symbol rather than adding a second appearance of the companion.

| Token | Hex | Role |
| --- | --- | --- |
| paper | `#FBFCF7` | Canvas |
| ink | `#20332B` | Wordmark, headings, reading copy |
| forest | `#246443` | Mark, actions, icon tile |
| leaf | `#C4ED89` | Icon foreground and existing learning surfaces |

## Integration and proof boundary

The local asset family and `src/components/BloomMark.vue` geometry are updated. No layout, CSS, mascot asset, manifest, public release or Store metadata changed in this pass.

The parent integrator must update both `og:image:alt` and `twitter:image:alt`: **Bloom. Big curiosity. Small steps. An open-book bloom symbol on a forest-green tile.** The current metadata still describes Pip, which is no longer in the social image. Bind the exact verified public HTTPS image URL in both Open Graph and Twitter metadata, and add canonical / og:url only after verifying the real public host. The existing test-host URL does not prove public crawler readiness.

Static validation: raster dimensions and alpha channels checked; every SVG decoded; icon samples inspected at 16, 24, 32, 48 and 128 px; social card and brand sheet visually inspected. The app icon has transparent corners, while Apple and maskable exports are full bleed. The maskable foreground remains within the 204.8 px safe radius. Runtime appearance, hosted asset delivery, social crawler previews and device installation remain parent acceptance checks.

This pass uses native SVG geometry, reuses the existing outlined type and rasterizes with the bundled Sharp renderer. It does not generate or edit bitmap illustration pixels and does not invoke image generation. The new mark is project-authored; this is not trademark clearance. Font source: [Nunito in Google Fonts](https://github.com/google/fonts/tree/main/ofl/nunito), under the included SIL Open Font License.
