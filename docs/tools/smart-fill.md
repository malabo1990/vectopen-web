# Smart Fill

Paint any area **closed by lines**, even if the lines belong to different objects. The drawing is not touched: each fill is a normal object placed underneath.

![A line drawing coloured one area at a time](https://malabo1990.github.io/vectopen-web/media/shots/033_fill.webp)

*New in 0.3.3.*

## Using it

Press **K** or pick the paint bucket.

| Gesture | What it does |
|---|---|
| **Click** | Paints the area, or changes one that is already painted |
| **Drag** | Paints several areas in a single undo step |
| **Alt + click** | Removes the fill |

It works with Bézier paths, lines, brush strokes and shapes.

## Paint

Colour, gradient (linear, radial, conical or reflected), pattern or texture. It can also spread several matching colours.

## Gaps

The fill skips small gaps. Choose **automatic**, **exact**, **small** (4 px), **medium** (10 px), **large** (24 px) or your own size. **Close the gaps for real** closes them in the drawing itself.

- **Show the areas** tints the ones still empty and marks the gaps.
- **Fill all** paints the whole page.

## The colour follows the lines

Move a line or edit its nodes and the fill adapts. If you edit the fill by hand it stops following; undo makes it follow again.
