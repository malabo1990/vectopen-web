# Path Editing: Knife, Scissors, Eraser & Node Actions

Tools to cut, split, erase and join paths. They work on shapes (rectangles, ellipses, stars, polygons) and Bézier paths; shapes become editable paths when they are cut.

*New in 0.2.5-beta.*

## Knife

Drag a line across one or more objects: they are **split in two** along the line. Each piece keeps the fill and stroke.

Where: **Bézier and nodes** panel ▸ **Cut paths** ▸ **Knife**.

## Scissors

Click on an outline: it is **cut at that point**. A closed shape becomes an open path; an open path becomes two.

Where: **Bézier and nodes** panel ▸ **Cut paths** ▸ **Scissors**.

## Vector eraser

Drag over shapes to **erase areas** of them, as if you painted with an eraser — the result is still vector (with holes where you erased). **[** and **]** change the eraser size.

Where: **Brush and styles** panel ▸ **Eraser** ▸ **Vector eraser**.

## Node actions

With the node tool (double-click a path), the **Bézier and nodes** panel shows the actions with an icon and a short explanation:

| Action | Shortcut | What it does |
|---|---|---|
| **Delete** | Delete | Removes the selected nodes **keeping the shape** as close as possible (the neighbouring handles adapt) |
| **Join** | Shift+J | Joins two end nodes into one (closes the path, or joins it with the nearest free end of another path), or merges two neighbouring nodes |
| **Join with line** | Alt+J | Connects two end nodes with a new straight segment |
| **Split** | Shift+B | Breaks the path at the selected nodes; each piece keeps the style |
| **Simplify** | — | Removes unnecessary nodes without changing the look |
| **Close / open** | — | Closes an open path or opens a closed one |

The shortcuts are the same as in Inkscape.

## Trim

Removes the leftover pieces between crossings. The piece is marked in red: one click removes it, and dragging removes several. *New in 0.3.3.*

![Eight circles, trimmed and then filled](https://malabo1990.github.io/vectopen-web/media/shots/033_trim.webp)

Where: **Bézier & nodes** panel ▸ **Cut paths** ▸ **Trim**, or right-click ▸ **Trim paths**.

## Smooth, simplify and offset

In the **Path geometry** section of the Bézier panel, with a preview before you apply. *New in 0.3.3.*

![The same whale before and after smoothing](https://malabo1990.github.io/vectopen-web/media/shots/033_smooth.webp)

| Action | What it does |
|---|---|
| **Smooth** | Removes the shake from a line and leaves a clean curve with few nodes. Works on brush strokes too. Ends and clear corners stay put |
| **Simplify** | Removes extra nodes without moving away from the shape more than you allow |
| **Offset Path** | Creates a parallel outline, inwards or outwards, with round, mitred or bevelled joins. It can stay **live**, following the shape |

## Smart joining

Optional and off by default (Bézier and Brush panels). When you release the pen or the brush, it cuts the excess at the crossing and joins nearby ends. The first Ctrl+Z brings the stroke back exactly as you drew it. *New in 0.3.3.*

## Outline stroke

Right-click ▸ **Outline stroke**: the stroke becomes a **filled shape** with the stroke colour (the fill, if any, goes in a separate shape, both in a group). Useful before cutting, for laser cutters and plotters, or to scale a stroke as a shape.

For brush strokes there is also **Ctrl+Shift+O** and the **Vector fill** option of the brush (see [Brush](brush.md)).

## Fewer nodes

Since 0.2.5, converting to curves, vectorizing and drawing with the brush produce **fewer nodes** without deforming the shape: a circle has 4 nodes, a rounded rectangle 8, arcs are exact, and vectorized images have 50–77 % fewer nodes.

## From a script

```gdscript
api.knife(objects, [Vector2(0, 300), Vector2(800, 300)])   # global coordinates
api.scissors(path, Vector2(420, 180))
api.erase_vector(objects, stroke_points, 20.0)
api.outline_stroke(shape)
```
