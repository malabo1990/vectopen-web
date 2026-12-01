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

| Category | Patterns |
|---|---|
| **Geometric** | Stripes, diagonal stripes, dots, grid, checker, zigzag, diamonds, hexagons, triangles, waves, crosshatch, circles |
| **Decorative** | Stars, hearts, flowers, leaves, scales, confetti |
| **Textures** | Noise, grain, paper, fabric |
| **Materials** | Brick, wood, stone, tiles |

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
