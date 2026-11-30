---
title: "Vectopen 0.2.5-beta: 500,000-shape SVGs in seconds, patterns, live shape effects, printing and a cleaner interface"
date: 2026-11-30
summary: "61 changes since 0.2.4: a 500,000-shape SVG opens in 5.6 s instead of 71 s, with a tenth of the memory; non-destructive patterns; 17 live shape effects; printing with a real preview; knife, scissors and vector eraser; shortcut schemes for Affinity, Illustrator and Inkscape; a new Settings window; and the app no longer burns CPU while idle."
tags: [release, performance, patterns, effects, print, interface]
draft: false
---

[0.2.4-beta](./post.html?p=2026-11-vectopen-0-2-4-beta) came out on November
23. A week later, after **61 changes**, here is **0.2.5-beta**. It focuses on
three things: **very large documents**, **production work** (patterns, live
effects, printing) and an interface that looks and behaves the same in all
three modes.

**[Download 0.2.5-beta &rarr;](https://github.com/malabo1990/-Vectopen/releases/tag/v0.2.5-beta)**
&nbsp;Windows (.exe installer or .zip) · macOS universal (.dmg / .zip) · Linux (.deb, .rpm, .tar.gz) · Android (.apk, preview)

If you already have 0.2.4, the new-version notice appears in the logo window
and installs it with one click. All screenshots below use the English
interface.

## 0.2.4 vs 0.2.5 at a glance

| | 0.2.4-beta | 0.2.5-beta |
|---|---|---|
| Open a 500,000-shape SVG | 71 s · 20.7 GB of RAM | **5.6 s · 2.1 GB** |
| CPU while you are not touching anything | ≈40 % of a core (≈70 % with 500,000 shapes) | **≈0 %** (redraws only when something changes) |
| Memory per simple shape in huge documents | ≈13 KB | **≈130 bytes** |
| Memory per rectangle | 19.5 KB | **12.8 KB** |
| Create 12,000 shapes in a row | 9.1 s | **1 s** |
| Freeze right after creating 3,000 shapes | 19 s | **0.1 s** |
| Drag a selection of 20,000 shapes | 126 ms per frame | **74 ms** |
| Drop it | 1.3 s | **0.8 s** |
| Pan a page of 20,000 shapes, zoomed out | 27 ms per frame | **0.5 ms** |
| Patterns | — | **30 built-in**, plus your own from a selection or an image |
| Live shape effects | — | **17** (arc, wave, twist, radial repeat, offset…) |
| Printing | — | **Printer or PDF**, tiling, crop marks, bleed |
| Path cutting | — | **Knife, scissors, vector eraser** |
| Shortcut schemes | Vectopen | **Vectopen, Affinity Designer, Illustrator, Inkscape** |
| Settings window | 5 small tabs | **8 categories with search** |
| Debugger warnings | 48 | **0** |
| Automated unit tests | 860+ | **1,047** (plus hundreds of end-to-end checks) |

And against other editors, opening the same 500,000-shape SVG on the same PC:

| | Ready to work | Memory |
|---|---|---|
| **Vectopen 0.2.5** | **5.6 s** | **2.1 GB** |
| VectorCraft | ≈7.8 s | 2.9 GB |
| Vectopen 0.2.4 | 71 s | 20.7 GB |
| Inkscape | did not finish in 40 min | — |

## 1. Huge documents, finally fast

Large SVGs are now read by native code on every CPU core. Simple shapes in a
row (rectangles, ellipses, stars, polygons and one-colour paths without
effects) are no longer one object each: they are packed in **batches of 512
drawn as a single mesh**. When you click one, it pops out as a normal shape in
the same place in the stacking order, and you edit it as usual. The `.vtp`
file does not change, so older versions still open it.

- 500,000 shapes: about **360 fps** with everything in view and **800 fps** at
  100 % zoom; clicking a shape takes ≈35 ms.
- Zoomed out, a page with thousands of shapes is cached as a texture (27 ms →
  0.5 ms per frame while panning). Pages far away go to sleep in documents of
  8 pages or more.
- Vectopen **no longer redraws while idle**: your laptop fan stays quiet.

![50,000 shapes in one page, in the Pro interface](../media/shots/025_50000_figuras.webp)

## 2. Non-destructive patterns

A new **Patterns** panel, next to Effects (in Smart and Modern, the
**Patterns** button in the top bar; in Pro, a tab and a top-bar button). A
pattern is a **document resource**: several objects can share it, and editing
it (colour, background, size, thickness, variation) updates all of them. Scale,
rotation, offset and opacity belong to each object. Removing the pattern brings
back the previous fill.

- Built-in library: **Geometric** (stripes, dots, grid, checker, zigzag,
  hexagons, waves, crosshatch…), **Decorative** (stars, hearts, flowers,
  leaves, scales, confetti), **Textures** (noise, grain, paper, fabric) and
  **Materials** (brick, wood, stone, tiles).
- **From selection** turns your own objects into a vector pattern; **From
  image** makes one from a bitmap.
- Works on rectangles, ellipses, stars, polygons, paths with holes, groups and
  boolean results. Exported as a real `<pattern>` in SVG and as tiles in PDF.
- 2,000 shapes with patterns draw in about 2 ms per frame.

![Six shapes, six patterns, and the Patterns panel](../media/shots/025_patrones.webp)

## 3. Live shape effects

The **Effects** panel has a new **Shape** group, like Inkscape's path effects
or Illustrator's Appearance panel: **Offset path, Round corners, Mirror,
Radial and Grid repeat, Transform, Roughen, Zigzag, Pucker & bloat, Twist,
Arc, Wave** and more. They are non-destructive: edit them, switch them off,
save them, or **Expand** them into real paths.

They work on shapes, **brush strokes** (the stroke keeps its style and
pressure), **text** (letters bend and keep their holes and colours) and
**groups** (one arc for the whole group). Selection, clicking and export all
follow the resulting shape.

![Arc on a title, radial repeat on one petal, wave and twist](../media/shots/025_efectos_forma.webp)

## 4. Printing

**Print (Ctrl+P)** sends your pages to any system printer (CUPS on
Linux and macOS, Windows printing) or saves them as a PDF: copies, page range,
paper, fit / 100 % / **tiling** for posters, double-sided printing, **crop
marks** and bleed. The preview on the right shows the **real sheet** as it
will be printed.

![The Print dialog with a real preview of the sheet](../media/shots/025_imprimir.webp)

## 5. Path editing and drawing

- **Knife** (drag a line), **Scissors** (click a contour) and **Vector eraser**
  (drag; `[` and `]` change its size).
- **Node actions**: delete keeping the shape, **Join**, **Join with line**,
  **Split**, Simplify and Close / open, in a panel that explains each action.
- Fewer nodes when converting to curves, vectorizing (−50 % to −77 %) and
  drawing with the brush, without deforming the shape.
- **Brush to vector fill**: tick *When done, convert to fill (SVG)* and every
  stroke becomes an editable filled shape when you release the pen, in a
  single undo step. A button converts strokes you already drew.

![The Brush panel with the new Vector fill option](../media/shots/025_pincel_relleno.webp)

## 6. A cleaner, consistent interface

**Settings** was rebuilt the way Blender and Godot do it: categories with icons
on the left (Interface & window, Theme & colors, Drawing defaults, Rulers &
guides, Snapping, Editing & files, Panels, AI integrations), a **search box**,
and a compact window you can **drag** anywhere.

![The new Settings window](../media/shots/025_configuracion.webp)

![Searching “guide” leaves only the categories that contain it](../media/shots/025_configuracion_buscar.webp)

**Shortcut schemes**: the Keyboard panel now offers **Vectopen, Affinity
Designer, Adobe Illustrator and Inkscape** layouts, so your hands already
know where things are.

![Keyboard & mouse with the Adobe Illustrator scheme](../media/shots/025_atajos.webp)

All **tool panels** now share the same flat, quiet style as the Layers panel:
same section titles, same switches, check boxes and drop-downs, no more
bright blue buttons.

![Tool panels: Shapes, Text, Bézier, Lighting, Blend and Table](../media/shots/025_paneles.webp)

More details:

- The Smart colour picker has **Fill / Stroke** swatches (and ⇄ to swap them),
  like Pro.
- **Pro**: logo and name on the left (as in Modern), an **Export** button with
  text, a Patterns button, slightly larger buttons, and clicking the active
  tab **collapses its group**, Affinity-style.
- **Insert table** lives in the Text panel; new tables look calmer and the
  Table panel no longer covers the table.
- The *Save changes?* dialog is cleaner: green **Save**, red **Don't save**,
  neutral Cancel.

![Fill and Stroke swatches in the Smart colour picker](../media/shots/025_relleno_trazo.webp)

![The Pro interface](../media/shots/025_pro.webp)

## Also in this release

- **2D lighting**: a light can stay on its own page; new **line / area** lights
  and **gobos** (window, blinds, leaves, dots or your own image); bevel and 3D
  relief lit by the scene; lights and shadows exported to SVG and PDF.
- **Layout**: per-item Auto Layout settings with on-canvas handles, data merge
  with photos, a self-updating page index, odd/even master pages and spreads.
- **Recolor artwork**, **export slices** and a modern accessible **cursor**.
- Fixes: drags that sometimes skipped the undo history, flip then drag,
  Shift + click on nodes, Esc to deselect, safer file reading, and more.

## Help wanted: iOS and macOS developers, and donations

Vectopen is made by **a single person**, with no company behind it, no
accounts, no telemetry and no paid edition. Two platforms need people who
own the hardware:

- **macOS developer**: the universal build (Intel and Apple Silicon) is
  produced on Linux and has **not been confirmed on a real Mac yet**. I am
  looking for someone with a Mac who can test it properly, help with
  **signing and notarization** so macOS stops warning, and bring the AI
  vectorizer to **Intel Macs** (ONNX Runtime experience is a plus).
- **iOS / iPadOS developer**: someone with a Mac and **Xcode** who can
  **export Vectopen for iPad and iPhone**, sign it and test it on real
  devices. Godot already supports iOS; it needs hands to build, test and
  adapt the interface to touch and Apple Pencil.

If you can help, write to me on [Telegram](https://t.me/vectopen) or
[Reddit](https://www.reddit.com/r/Vectopen_editor/), or open an issue on
[GitHub](https://github.com/malabo1990/-Vectopen/issues).

**Donations** let me spend more hours on Vectopen and get to all of this
sooner (iPad, signed builds, CMYK, the web version…).

**[Support on GitHub Sponsors &rarr;](https://github.com/sponsors/malabo1990)**
&nbsp;(monthly or one-off)

If you cannot donate, starring the
[repository](https://github.com/malabo1990/-Vectopen), trying the beta and
reporting what breaks also helps a lot.

## Known issues

- **Windows**: the **Vectorize** tab needs Microsoft's *Visual C++
  Redistributable* and DirectML; if it does not open, install the Visual C++
  Redistributable.
- **CMYK** colour for professional print is not there yet (PDF, EPS and
  printing use RGB).
- The builds are not signed yet: on Windows choose *More info → Run anyway*;
  on macOS right-click the app → *Open* the first time.

Full release notes are on
**[GitHub](https://github.com/malabo1990/-Vectopen/releases/tag/v0.2.5-beta)**.
Found a bug? Tell us on [Telegram](https://t.me/vectopen),
[Reddit](https://www.reddit.com/r/Vectopen_editor/) or
[GitHub](https://github.com/malabo1990/-Vectopen/issues).
