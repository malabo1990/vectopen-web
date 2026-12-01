# The Interface

Vectopen has **three interfaces**. They share the same canvas, tools and files — only the layout of the panels changes. Pick the one you like; you can switch at any time and nothing in your document changes.

| | Smart | Modern | Pro |
|---|---|---|---|
| Best for | Getting started, a big clean canvas | Everyday design | Long sessions, everything visible |
| Tools | In the Layers panel's side column | Bar at the bottom | Column on the left |
| Object properties | Floating panels | One inspector on the right | Docked panels on the right |
| Open Preferences from | The icon where the two rulers meet (top-left) | **⚙** in the top bar | **⚙** in the top bar |

## Switching interface

The same steps work in all three:

1. Open **Preferences** (see the last row of the table above).
2. Go to the **Theme** tab.
3. In the first row, **UI Mode**, choose **Smart**, **Modern** or **Pro**.

In **Pro** there's also a shortcut: the **Smart / Modern / Pro** buttons at the right of the top bar.

The change is immediate and remembered next time. Each interface owns its panels: when you switch, the floating panels of the previous one close.

## Smart

![Smart interface](https://malabo1990.github.io/vectopen-web/media/shots/smart_light.webp)

A large canvas with floating panels. The **Layers** panel (with the tools in its side column) floats on the right and can be resized by dragging its left edge. The small buttons at the bottom-left open export, the keyboard shortcuts and the mouse settings; the pill at the top-right has view options and zoom.

## Modern

![Modern interface](https://malabo1990.github.io/vectopen-web/media/shots/modern_light.webp)

- **Top bar** — document name and save state, preview, undo/redo, **Export** and **⚙ settings**.
- **Left** — Layers · Pages · Resources. Drag the panel's right edge to resize it.
- **Right** — the **inspector**: everything about the selection, in collapsible sections (alignment, layout, appearance, typography, fill, stroke, effects, filters, vectorize, export).
- **Bottom** — the toolbar and zoom. Tools with options (shapes, Bézier, brush, text) open their options in the inspector.

## Pro

![Pro interface](https://malabo1990.github.io/vectopen-web/media/shots/pro_dark.webp)

- **Top toolbar** — undo/redo, align and distribute, arrange, boolean operations, flip, and the interface buttons.
- **Left** — tools column and Layers.
- **Right** — docked tabs: **Color · Swatches · Stroke** on top; **Transform · Text · Effects** below. The Text tab has the full typography controls; Effects also holds filters and vectorize.

Since 0.2.5 in Pro:

- **Clicking the active tab collapses its group** (click again to expand), like Affinity, so Transform and the rest get more room.
- The top bar has the Vectopen logo and name on the left (as in Modern), a **Patterns** button and an **Export** button with text.
- The **Patterns** tab sits next to Effects (see [Patterns](../objects/patterns.md)).

![The Pro interface](../assets/shots/025_pro.webp)

## Common to all three

### Canvas

- **Pan:** hold **Space** and drag, or drag with the **middle mouse button**.
- **Zoom:** scroll wheel (under the cursor), **Ctrl+=** / **Ctrl+-**, **5** resets to 100 %.
- **Rulers:** along the top and left. Drag from a ruler to create a guide.
- Several **artboards** can live in one document; new shapes go to the artboard you draw on.

### Scrolling long panels

Drag with the **middle mouse button** over the inspector (or the Layers panel) to scroll it.

### Theme and language

Light or dark theme, and 10 languages — English, Spanish, French, German, Portuguese, Russian, Chinese, Japanese, Arabic and Hindi. Change them in **Preferences → Theme**. The first time, Vectopen uses your system language.

### Preferences

Open Preferences from **⚙** in the top bar (Modern and Pro) or the small icon where the two rulers meet (Smart). Tabs: **Window**, **Rulers**, **Theme** (UI mode, theme, language, default colours, [MCP server](../integrations/mcp-server.md)), **Snap** and **Panels**.

### Keyboard shortcuts

See [Keyboard Shortcuts](../keyboard-shortcuts.md). Every shortcut can be changed from the keyboard panel.

### Tool panels and Settings

All tool panels (Shapes, Text, Bézier, Brush, Lighting, Blend, Container, Table) share the flat style of the Layers panel: same section titles, switches, check boxes and drop-downs. The **Settings** window has categories and search — see [Settings](settings.md).

![Tool panels](../assets/shots/025_paneles.webp)

### Cursor

The modern Vectopen cursor (all modes) changes colour with the situation — red for not allowed / cancel, grey disabled, green done, a gradient while waiting — and has an **accessible size** (Normal, Large, Extra large) in Settings ▸ Editing & files.
