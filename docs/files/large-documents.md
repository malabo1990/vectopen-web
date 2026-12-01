# Large Documents & Performance

Vectopen is built to stay fluid with very large documents: maps, patterns of thousands of pieces, imported SVGs with hundreds of thousands of shapes.

![50,000 shapes on one page, in the Pro interface](../assets/shots/025_50000_figuras.webp)

## Opening huge SVGs

SVG files are read by **native code on every CPU core**. A 500,000-shape SVG is ready in about **5.6 s** with **2.1 GB** of memory (0.2.4 needed 71 s and 20.7 GB). If you open Vectopen with an SVG file, it starts reading it while the app is still starting.

| Opening the same 500,000-shape SVG | Ready to work | Memory |
|---|---|---|
| **Vectopen 0.2.5** | **5.6 s** | **2.1 GB** |
| VectorCraft | ≈7.8 s | 2.9 GB |
| Vectopen 0.2.4 | 71 s | 20.7 GB |
| Inkscape | did not finish in 40 min | — |

## Batches of shapes

Simple shapes in a row — rectangles, ellipses, stars, polygons and one-colour paths without effects — are packed in **batches of 512 drawn as a single mesh**, instead of one object each:

- 500,000 shapes: about **360 fps** with everything in view, **800 fps** at 100 %; about **130 bytes** of memory per shape.
- **Clicking a shape** (≈35 ms) takes it out of its batch as a normal object, in the same place in the stacking order, and you edit it as usual.
- Ellipses gain detail as you zoom in.
- The `.vtp` file doesn't change: older versions still open it.

## While you work

| What | Effect |
|---|---|
| **No redraw while idle** | Vectopen only redraws when something changes: ≈0 % CPU when you're not touching anything (≈40 % of a core before) |
| **Zoom-out cache** | Zoomed out, a page with thousands of shapes is drawn once as a texture (20,000 shapes: 27 ms → 0.5 ms per frame while panning). Zooming in, selecting or editing brings back normal drawing |
| **Sleeping pages** | In documents of **8 pages or more**, far-away pages free their shapes and wake up when you get close |
| **Creating many shapes** | Linear: 12,000 shapes in about 1 s, with no freeze afterwards |
| **Dragging big selections** | 20,000 shapes: 74 ms per frame, 0.8 s to drop |
| **Memory per shape** | A rectangle uses 12.8 KB (19.5 KB before) |

## Layers panel

Large groups (more than 12 children) start collapsed and load their rows on demand, in batches of 200, so the Layers panel stays responsive.

## Tips

- Keep simple shapes simple (one colour, no effects) when you need hundreds of thousands: they go into batches.
- Use groups and pages to organize big documents; far pages sleep on their own.
- For heavy effects on many objects, apply them to a **group** instead of to each object.
