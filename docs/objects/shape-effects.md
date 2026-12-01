# Shape Effects

**Shape effects** change the geometry of an object **live**, without touching the original: bend it into an arc, repeat it around a centre, make it wavy or rough… They work like Inkscape's *path effects* or the effects in Illustrator's *Appearance* panel.

![Arc on a title, radial repeat on one petal, wave and twist](../assets/shots/025_efectos_forma.webp)

*New in 0.2.5-beta.*

## Adding a shape effect

1. Select an object.
2. Open the **Effects** panel and find the **Shape** group (each effect has its own icon).
3. Click an effect. It appears as a card in the object's effect list, with its settings.

Each card can be edited, **switched off** (eye icon), reordered or removed, and the effects are saved in the document. Several effects can be stacked; they are applied in order.

## The effects

| Effect | What it does | Main settings |
|---|---|---|
| **Offset Path** | Grows or shrinks the outline | Distance, join, miter limit |
| **Round Corners** | Rounds every corner | Radius |
| **Mirror** | Adds a mirrored copy | Axis, gap, keep original |
| **Radial Repeat** | Copies around a centre (flowers, gears) | Copies, radius, angle, rotate copies |
| **Grid Repeat** | Copies in rows and columns | Columns, rows, horizontal / vertical gap |
| **Transform** | Copies with a step of move, rotation and scale | Copies, move X / Y, rotate, scale |
| **Roughen** | Irregular, hand-made edges | Size, detail, seed, smooth |
| **Zig Zag** | Zigzag or wavy edges | Size, ridges, smooth |
| **Pucker & Bloat** | Pulls the sides in or pushes them out | Amount |
| **Twist** | Twists the shape around its centre | Angle |
| **Arc** | Bends the whole object into an arc | Bend, vertical |
| **Wave** | Makes it wavy | Amplitude, length, vertical |
| **Bulge** | Swells the middle | Amount |
| **Bend Along** | Bends along a curve | Angle |
| **Perspective** | Fake perspective | Horizontal, vertical |
| **Sketch** | Several loose strokes, like a sketch | Strokes, jitter, detail |
| **Hatch** | Fills with hatching lines | Spacing, angle, thickness |

## On which objects

| Object | What happens |
|---|---|
| **Shapes and paths** | The outline changes; fill, stroke and gradients follow it |
| **Brush strokes** | The stroke's axis goes through the effect and is drawn with the same style and pressure (pen, calligraphy, pencil, marker, airbrush…) |
| **Text** | The letters bend (Arc bends the sentence, Wave makes it wavy, Repeat copies it…) keeping their holes and the colour of each run |
| **Groups** | The effect applies to the **whole content** using the group's box: one arc for everything, repeats copy the whole group. Nested groups are chained |
| **Images** | Images inside a group are bent / copied with it. A loose image can't take shape effects (the group is greyed out) |

Drop shadow, outline and extrusion follow the deformed shape. The selection box, clicking and export use the **resulting** shape.

## Expanding

Right-click ▸ **Expand shape effects** turns the result into normal objects:

- a shape → one path (or a group of paths, for repeats),
- a brush stroke → normal brush strokes,
- a text → its letters as paths (one letter with its holes per path),
- a group → each object with its final shape.

## Export

SVG and PDF export the **deformed** shapes (text with effects is exported as shapes).

## Performance

Effects are computed natively and refreshed as you drag a value. Expensive effects (strong zigzag, offset) use an adaptive limit while you drag, so the interface never freezes; the full quality comes back when you release.
