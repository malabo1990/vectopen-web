# Brush

The **Brush** (**B**) draws freehand vector strokes: **click and drag** on the artboard, release to finish.

The stroke isn't a bitmap. Vectopen drops redundant points from the mouse or pen trail and smooths it into a clean curve as you draw, so the result is a light, editable vector stroke rather than thousands of raw samples.

## Brush settings

Shown in the brush panel (in Modern and Pro, inside the right-hand panel):

| Setting | What it does |
|---|---|
| **Style** | Presets: pencil, pen, marker, calligraphy, airbrush and **eraser** |
| **Width (px)** | Stroke width |
| **Opacity (%)** | Stroke opacity |
| **Smoothing** | *Fast (sketch)*, *Balanced* (default), *High (precise)* or *Ultra smooth* |

## Pen pressure (graphics tablets)

With a graphics tablet, the **stroke width follows the pen pressure** — press harder for a thicker line. The **Pen pressure** section of the brush panel has:

| Setting | What it does |
|---|---|
| **Pressure meter** | Shows the pressure arriving from the pen right now — a quick way to check your tablet is detected |
| **Width follows pressure** | Turn pressure on or off |
| **Minimum width** | Width at the lightest pressure, as a % of the brush width |
| **Curve** | *Soft*: a light touch already gives a thick line · *Firm*: you need to press harder |
| **Stabilise** | Filters pen tremor so the width doesn't wobble (higher = more even) |
| **No pen: simulate with speed** | With a mouse: fast = thin, slow = thick |

These settings are remembered between sessions.

!!! info "Tested tablets"
    Tested with a **Huion Kamvas 20** on Linux (KDE Plasma, Wayland). Other tablets that report pen pressure to the operating system should work the same way, but haven't been tested yet. Turning the pen over to its **eraser** end erases strokes, like the eraser style. Pen **tilt** doesn't change the stroke. If your tablet doesn't show pressure in the meter, please tell us on [Telegram](https://t.me/vectopen) or [GitHub](https://github.com/malabo1990/-Vectopen/issues) with the tablet model and your system.

A mouse stroke made right after using the pen is drawn at full width — pressure only applies to strokes that come from the pen.

## Styles

- **Pencil** like Krita's, with hardness grades from **2H to 8B**, paper grain and no wedges in tight turns.
- **Pen**, **marker**, **airbrush** (stamps) and **calligraphy** (with an editable nib angle).
- Changing the style keeps your stroke width.

## Shape and pattern brushes

- **Shape brush**: stamps shapes along the stroke. With **Selection**, the shapes, groups or paths you have selected become the brush.
- **Pattern brush**: bends the pattern along the curve, with separate **start**, **corner** (centred on the turn) and **end** pieces, also editable on a stroke already drawn.
- **Textures** inside the stroke (also from your own image, saved in the document), **colour variation** along the stroke and geometric effects: wavy, zigzag and rough.
- **My brushes**: save your favourite settings and come back to them.

## Stroke width with Shift + drag

Hold **Shift** and drag on the canvas to resize the brush, in **any direction**: up or right = thicker, down or left = thinner. The change is proportional (fine at small sizes, fast at large ones) and nothing is drawn during the gesture.

## Editing a stroke

**Double-click** a brush stroke to edit it by its nodes: it becomes a curve with few nodes and keeps the pressure. Right-click ▸ **Convert stroke to outline** turns it into a filled shape.

## Vector fill (brush → filled shape)

In the **Vector fill** section of the brush panel:

- **When done, convert to fill (SVG)**: every stroke becomes an **editable filled shape** with the same outline as soon as you release the pen. Drawing and converting are a single undo step.
- **Convert selected strokes to fill**: does the same with strokes you already drew (also **Ctrl+Shift+O**).

![The Brush panel with the Vector fill option](../assets/shots/025_pincel_relleno.webp)

## Vector eraser

The **Eraser** section has the **Vector eraser**: drag over shapes to erase areas of them (the result is still vector). **[** and **]** change its size. See [Path Editing](path-editing.md).
