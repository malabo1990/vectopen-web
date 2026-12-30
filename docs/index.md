# Vectopen

**Vectopen** is a free, open-source vector graphics editor for Windows, macOS, Linux and Android (preview), built with [Godot Engine](https://godotengine.org). No account, no telemetry, no paid tier.

This is the **user manual**: how to install Vectopen, how the three interfaces are laid out, what each tool and panel does, and how to save, export and automate your work.

!!! info "Current version: 0.3.3"
    Repeat, procedural art, Smart Fill and cleaner lines. The basics are stable, and each page still says plainly when something is incomplete. If something breaks, please tell us on **[Reddit](https://www.reddit.com/r/Vectopen_editor/)**, **[Telegram](https://t.me/vectopen)** or open an issue on **[GitHub](https://github.com/malabo1990/-Vectopen/issues)** (the **Report a bug** button in Vectopen fills it in for you).

## Where to start

- **New here?** [Installation](getting-started/installation.md) → [Quick Start](getting-started/quick-start.md).
- **Choosing a layout?** [The Interface](getting-started/interface.md) explains Smart, Modern and Pro.
- **Drawing:** [Tools](tools/index.md) — shapes, Bézier paths, node editing, brush and text.
- **Working with objects:** [Layers](objects/layers.md) · [Colour & Gradients](objects/color-gradients.md) · [Effects, Filters & Shaders](objects/effects-filters-shaders.md) · [Vectorize & AI](objects/vectorize.md) · [2D Lighting](objects/lighting.md) · [Repeat](objects/repeat.md) · [Patterns & procedural art](objects/patterns.md) · [Blend](objects/blend.md) · [3D person](objects/person-3d.md) · [Layout](objects/layout.md)
- **Automating:** [Scripts & Add-ons](automation/scripts-addons.md) · [MCP Server (AI)](integrations/mcp-server.md)
- **Files:** [Project Format](files/project-format.md) · [Export & Import](files/export-import.md)

## What's new in 0.3.3

- **[Repeat](objects/repeat.md)**: live copies in a grid, a circle, a mirror, along a path or scattered. Edit the original and they all change.
- **[Patterns & procedural art](objects/patterns.md)**: 52 patterns and 29 mathematical generators, without AI. Patterns also work on photos.
- **[Smart Fill](tools/smart-fill.md)** (key K): paint any area closed by lines; the colour follows them when you move them.
- **[Paths](tools/path-editing.md)**: trim, smooth, simplify, offset and smart joining.
- **[Blend](objects/blend.md)**: up to 500 steps in a single object.
- **[3D person](objects/person-3d.md)**: an adjustable human figure, and any 3D view turned into vector outlines.
- **Interface**: more compact panels and language switching without a restart, with about 850 missing texts translated.
- **Performance**: drawings with thousands of pieces use far less memory, and zooming no longer freezes the window.
- **Fixed**: text on a curve no longer loses letters such as "B", "8" or "ç".

Read the full story on the [blog](https://malabo1990.github.io/vectopen-web/blog/post.html?p=2026-12-vectopen-0-3-3), or the release notes on **[GitHub](https://github.com/malabo1990/-Vectopen/releases/tag/v0.3.3)**.

## Earlier: 0.3.2

- **Text on a curve**: works on Bézier paths, brush strokes and shapes, and stays editable. Pattern, stroke, effects, filters, mask and 3D blend can all be used at once, with start (green) and end (red) guides.
- **Paragraphs**: space before and after, indents, drop caps, bulleted and numbered lists, and tab stops with leaders.
- **Export**: new `.vtp` export; SVG, PDF and EPS look like the canvas, with effects and vector gradients.
- **Effects on groups and images**, and masks by *stroke* or by *fill and stroke*.
- **Quick access (Smart)**: the right-click card is reorganised, one row per group and nothing repeated, with boolean operations for several objects.
- **Containers**: gaps, margins and size are dragged on the canvas; compact panel with icons. **Text can be a mask**.
- **Interface**: brush bar, recent work with previews, a compact file panel and rulers with automatic contrast.
- **Performance**: 500 clones with effects move smoothly, startup is about 1 second faster and memory use is lower.

Documents with a **circular gradient** on stretched shapes will look different: the circle is now round, not an oval.

Read the full story on the [blog](https://malabo1990.github.io/vectopen-web/blog/post.html?p=2026-12-vectopen-0-3-2), or the release notes on **[GitHub](https://github.com/malabo1990/-Vectopen/releases/tag/v0.3.2)**.

## Earlier: 0.3.1

- **Graphics tablets**: a new tablet panel (pressure curve, side buttons, eraser, live test area) for Wacom, Huion and XP-Pen without the vendor driver, and a *Report a tablet problem* button.
- **Linux**: the pen can pan and zoom again (middle button / Ctrl + middle); packages start like 0.2.5 did (set `VECTOPEN_WAYLAND=1` for native Wayland).
- **Performance**: a 3D blend of stroked text runs smoothly with 50–100 steps, theme changes take ~0.3 s instead of 27 s, background autosave, and a light mode for older computers.
- **Quick access (Smart)**: right-click on the canvas opens a card with the actions for what is under the mouse (shape, stroke, corner, text, node…), with live preview.
- **Text and effects**: one tight text box, vector text stroke at any zoom, effects that follow the real shape (holes included), 32 new filters and 22 material templates.
- **MCP 0.2.0**: AI tools that change only what you ask and never your selection; running scripts is off by default.

Read the full story on the [blog](https://malabo1990.github.io/vectopen-web/blog/post.html?p=2026-12-vectopen-0-3-1), or the release notes on **[GitHub](https://github.com/malabo1990/-Vectopen/releases/tag/v0.3.1)**.

## Earlier: 0.3.0

- **3D for graphic design**: pose the **3D mannequin** directly on the canvas, 8 basic **3D shapes**, patterns as 3D textures, layer effects, filters and shape effects on 3D, sharper 3D at any zoom and extrusion up to 27× faster.
- **[Blend](objects/blend.md)** rebuilt: cleaner shapes, holes, open ↔ closed paths, perceptual colour (OKLab), easing and curved paths, and blends between 3D objects.
- **Width tool (Shift+W)** for variable stroke width on paths, shapes and brush strokes; brush strokes with their own fill.
- **Vertical text** for Japanese, Chinese and Korean (*Advanced lettering → Orientation*), and a **spell checker** per language in the Text panel.
- **A cleaner interface**: Figma-style Modern inspector with collapsible sections, Affinity-style Pro mode (context bar, status bar, split Studio), Layers / Pages / Assets with the same look, switches instead of checkboxes, and a light theme without white-on-grey hover states.
- **Bug reports** list errors per feature and offer to send a report after an unexpected exit; about 2.8 s faster start-up.

Read the full story with screenshots on the [blog](https://malabo1990.github.io/vectopen-web/blog/post.html?p=2026-12-vectopen-0-3-0), or the release notes on **[GitHub](https://github.com/malabo1990/-Vectopen/releases/tag/v0.3.0)**.

## Earlier: 0.2.5-beta

- **[Huge SVGs](files/large-documents.md)**: a 500,000-shape SVG is ready in about 5.6 s; simple shapes are drawn in batches, and the app no longer redraws while idle.
- **[Non-destructive patterns](objects/patterns.md)**: geometric, decorative, texture and material patterns shared across objects, plus your own from a selection or an image. Open them with the **Patterns** button in the top bar.
- **[Live shape effects](objects/shape-effects.md)** in the **Effects** panel: offset, round corners, mirror, radial and grid repeat, roughen, zigzag, twist, arc, wave… on shapes, brush strokes, text and groups.
- **[Print (Ctrl+P)](files/print.md)** with a real sheet preview, tiling for posters, crop marks and bleed, or save as PDF.
- **[Path editing](tools/path-editing.md)**: knife, scissors and vector eraser; node actions (join, split, simplify).
- **[Brush](tools/brush.md) to vector fill**, shortcut schemes (Affinity, Illustrator, Inkscape), fill/stroke in the Smart colour picker.
- A cleaner, consistent interface: new **[Settings](getting-started/settings.md)** window with categories and search, unified tool panels, tidier Pro layout.

Read the full story with screenshots on the [blog](https://malabo1990.github.io/vectopen-web/blog/post.html?p=2026-11-vectopen-0-2-5-beta), or the release notes on **[GitHub](https://github.com/malabo1990/-Vectopen/releases/tag/v0.2.5-beta)**.
