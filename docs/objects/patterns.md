# Patterns

A **pattern** fills a shape with a motif that repeats as tiles: stripes, dots, bricks, stars, paper… Patterns are **non-destructive**: the shape stays a normal shape, you can change or remove the pattern at any time, and removing it brings back the fill the shape had before.

![Six shapes with six patterns, and the Patterns panel](../assets/shots/025_patrones.webp)

*New in 0.2.5-beta.*

## Opening the Patterns panel

| Interface | Where |
|---|---|
| **Smart** | **Patterns** button in the top bar (next to Effects) |
| **Modern** | **Patterns** button in the top bar |
| **Pro** | **Patterns** tab in the right-hand panel (next to Effects), or the **Patterns** button in the top bar |

## Applying a pattern

1. Select one or more shapes.
2. Click a thumbnail in the panel. All the selected shapes get that pattern.

Click another thumbnail to change it, or **Remove** to go back to the previous fill. Every change is one undo step.

## Built-in library

**52 patterns** in 9 categories: geometric, grids, checks, floral, ornamental, tessellations, decorative, textures and materials. The last 25 arrived in 0.3.3.

**Placement**: horizontal and vertical spacing, offset rows or columns and mirror symmetry. **Repeats across / down** fits whole repeats inside the shape.

## Procedural art

The second tab of the panel has **29 mathematical generators**, without AI: halftones, contour lines, flow field, Voronoi, op art, low poly, fractals and more. *New in 0.3.3.*

![A flow field and its settings](https://malabo1990.github.io/vectopen-web/media/shots/033_procedural.webp)

- One click fills the page or the selected shape. With an image selected, it uses its lights and shadows.
- Drag any number and the drawing changes live.
- The **seed** keeps the result: the same seed always gives the same drawing.
- **Convert to paths** or **to image** when you want it fixed.

## Patterns on photos

Select a photo and pick a pattern. The pattern follows the light and the folds, and **the original photo is not modified**. You can choose the blend mode, the relief and the area: the whole photo, highlights, shadows or a single colour (a T-shirt, for example).

![A new fabric on a photo of an armchair (photo: The Met, CC0)](https://malabo1990.github.io/vectopen-web/media/shots/033_photo.webp)

## Your own patterns

- **From selection**: select some objects and click **From selection**. They become a **vector pattern** (the motif repeats as tiles).
- **From image**: click **From image…** and pick a PNG, JPG or WebP file. It becomes a **bitmap pattern**.

Your patterns appear under **In this document** and are saved inside the `.vtp` file.

## Pattern settings vs object settings

A pattern is a **document resource**: several objects can share the same pattern.

| Section | Settings | Affects |
|---|---|---|
| **Pattern (all objects using it)** | Colour, background, size, thickness, variation | **Every** object with that pattern |
| **This object** | Scale, rotation, offset X / Y, opacity | Only the selected object(s) |

Changing a built-in pattern's colours creates a copy in the document, so the library stays as it was.

## Where patterns work

Rectangles, ellipses, stars, polygons, paths (holes included), groups and boolean results. A boolean operation between shapes with patterns keeps the pattern.

## Export

- **SVG**: a real vector `<pattern>`, editable in other programs.
- **PDF**: tiled fill.
- **PNG / JPG**: as you see it on the canvas.
- **Printing**: printed as it looks. In the print *preview*, a shape with a pattern is shown with the pattern's average colour.

## Performance

The motif is rasterized by the native SVG engine at the resolution of the current zoom and drawn on the GPU: 2,000 shapes with patterns draw in about 2 ms per frame. Zooming in redraws the motif sharper.
