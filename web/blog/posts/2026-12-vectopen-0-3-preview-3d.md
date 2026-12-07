---
title: "Coming in Vectopen 0.3: pose a 3D mannequin on the canvas, 3D shapes, patterns as 3D textures and live effects on 3D"
date: 2026-12-06
summary: "A preview of what is coming in 0.3.0-beta (in development, not released yet): pose the 3D mannequin directly on the canvas like in Clip Studio Paint, 8 new 3D shapes, patterns that wrap 3D objects, shape and layer effects on 3D, sharp 3D at any zoom, extrusion up to 27× faster and a spell checker. With an honest comparison and the list of what is not good yet."
tags: [preview, 3d, effects, patterns, performance]
draft: false
---

> **Update (December 7):** 0.3.0 is out. Read the [release post](./post.html?p=2026-12-vectopen-0-3-0).

This is a **preview of what is coming in Vectopen 0.3.0-beta**, built today.
It is information only: the version is still in development and **is not
released yet**, and so far it has only been tested on **Linux**.

![Posing the 3D mannequin on the canvas](../media/shots/030_pose.webp)

## What is new

### Pose the 3D mannequin right on the canvas (like Clip Studio Paint)

Double-click the mannequin and every joint gets a handle:

- Drag a **hand or foot** and the whole arm or leg follows (two-bone IK).
- Drag an **elbow, knee or the head** to aim it.
- A selected joint shows **X / Y / Z rings** plus a free ring. On the head
  they turn the face; on the hips they rotate the whole body.
- One undo step per drag, about **0.2 ms per move**. It works with the
  realistic human figure and with the wooden mannequin.

![The head selected, with its rotation rings](../media/shots/030_head.webp)

### 3D shapes

**Cube, sphere, cylinder, cone, pyramid, torus, capsule and prism**, from the
3D panel. Change the type, colour and material (glossy, matte, plastic, metal)
with undo. They are saved in the document.

### Patterns as 3D textures

Put any pattern on a 3D object (or on the drawing before converting it) and it
wraps the front, the sides and the bevel without stretching, at the same scale
as on the canvas.

![The 8 new 3D shapes, two of them with patterns](../media/shots/030_shapes.webp)

### Shape effects deform the 3D

Wave, zigzag, arc, roughen, repeat and the rest bend the extrusion, whether you
add them to the 3D object or to the source drawing.

![Wave on a 3D object; zigzag and a pattern from the source drawing](../media/shots/030_shapefx.webp)

### Layer effects follow the real 3D silhouette

Drop shadow, outline, inner shadow, inner glow, colour and gradient overlays,
blur, bevel and emboss, 3D lighting and extrusion. Before, the shadow of a 3D
object was a rectangle. Filters (neon, duotone, glass and more) also work on
3D.

![Drop shadow; outline with glow; gradient overlay with inner glow](../media/shots/030_effects.webp)

![Bevel and emboss, 3D lighting and extrusion on 3D models](../media/shots/030_relief.webp)

### Sharp 3D at any zoom

The 3D view now renders at real screen pixels, so it no longer looks blurry
when you zoom in.

### Much faster extrusion

- Changing depth or bevel on a text: **49 ms → 4 ms**
- On a 3,000-node shape: **166 ms → 6 ms**
- Converting that shape to 3D: **849 ms → 63 ms**

### And also

- **Spell checker per language** in the Text panel (system Hunspell
  dictionaries): review, suggestions, one-click fix with undo, add to
  dictionary, ignore.
- **Fixes:** middle-click and the mouse wheel over a 3D object that is not
  selected now pan and zoom the canvas instead of orbiting it, and a colour
  picker no longer pops open by itself at startup.

![A real session today: a wave with a checker pattern, extruded, and a cone](../media/shots/030_user.webp)

## How it compares (honestly)

- **Clip Studio Paint:** its 3D mannequins are more mature, with hand and
  finger poses, many body types, a pose library and camera presets. Vectopen
  is simpler, but the mannequin lives inside a vector editor, next to your
  paths, effects and patterns, and it is free and open source.
- **Adobe Illustrator (3D and Materials):** more materials, more lighting
  control and ray-traced rendering. Vectopen gives you real meshes with bevel,
  revolve, 3D shapes, non-destructive editing of the source drawing and
  GLB / OBJ export, with no subscription.
- **Affinity Designer and Inkscape:** no built-in 3D at all.

## What is not good yet

- It is a beta made by one person: expect bugs.
- Only tested on Linux. The Windows and macOS builds of these features have
  not been tested yet, and macOS is still on an older release.
- No hand or finger posing and no saved pose library yet.
- Extrusion effects show small artefacts where parts of the figure overlap,
  and patterns on 3D ignore the pattern rotation.
- A few older automated tests (text and gradients) still fail and are being
  fixed.

## Will it be worth trying?

When 0.3 is ready, if you want a free, open tool that a beginner can pick up
quickly but that still has depth for experienced designers (Bézier editing,
multi-artboard, non-destructive effects and patterns, 3D, scripting and an
MCP server for AI agents), I think it will be worth it. It is not perfect,
and that is exactly why I need you.

## How you can help

- **Feedback and bug reports:** what you did, what you expected and what
  happened, ideally with a screenshot and your operating system. Write in the
  [Reddit community](https://www.reddit.com/r/vectopen_editor/comments/1yeblju/)
  or open an issue on [GitHub](https://github.com/malabo1990/-Vectopen/issues).
- **Developers wanted:** a **Windows developer** (testing, installer, GPU
  drivers) and a **macOS developer** (testing on real Macs, signing and
  notarization), and anyone who wants to help with iPad. Together we can make
  Vectopen stable on every platform.
- **Donations** help too: [GitHub Sponsors](https://github.com/sponsors/malabo1990).
