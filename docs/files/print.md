# Printing

**Print (Ctrl+P)** sends your pages to a printer installed on your system, or saves them as a PDF ready to print later.

![The Print dialog with a real preview of the sheet](../assets/shots/025_imprimir.webp)

*New in 0.2.5-beta.*

## The Print dialog

The right side shows a **preview of the first sheet as it will be printed** (paper, scale, tiling and crop marks included), and how many pages, sheets and copies will be printed.

### Printer

| Setting | What it does |
|---|---|
| **Printer** | Any printer of your system, or **Save as PDF…** |
| **Copies** | Number of copies, and **Collate** (1-2-3, 1-2-3 instead of 1-1, 2-2, 3-3) |

### Pages & paper

| Setting | Options |
|---|---|
| **Pages** | **All**, **Current page**, or a **Range** such as `1-3, 5` |
| **Paper** | **Document size** (each page on a sheet of its own size), A4, A3, A5, Letter, Legal, Tabloid |
| **Orientation** | **Automatic** (follows the page), Portrait, Landscape |
| **Scale** | **Fit to paper**, **Actual size (100 %)**, or **Tile (poster on several sheets)** |

**Tile** prints a page bigger than the paper across several sheets, with a small overlap so you can tape them together. The preview shows the first sheet and how many there are.

### Finishing

| Setting | What it does |
|---|---|
| **Double-sided** | No, **Long edge** (like a book) or **Short edge** (like a calendar) |
| **Crop marks** | Adds trim marks at the corners for cutting |
| **With bleed** | Also prints the page's bleed area, if the page has bleed |

The dialog **remembers** your last settings.

## Printers by system

| System | How it prints |
|---|---|
| **Linux** | CUPS (the printers you see in your system settings) |
| **macOS** | CUPS, the same printers as in *System Settings ▸ Printers* |
| **Windows** | The Windows print queue |

If no printer is installed, the dialog says so and offers **Save as PDF…**: the PDF has exactly the sheets that would be printed.

## What is printed

The pages as they look: shapes, text, gradients, **patterns**, effects, lights and shadows, images. Export slices and guides are not printed.

In the preview, a shape with a **pattern** is drawn with the pattern's average colour (the preview engine can't draw patterns); the printout and the PDF do have the pattern.

!!! info "Colour"
    Printing and PDF use **RGB** colour. CMYK for professional print shops is not available yet.

## From a script

```gdscript
api.print_dialog()                       # opens the dialog
api.printers()                           # {list, default, error}
api.print_pages("My_Printer", {"copies": 2, "paper": "A4", "scale": "fit", "marks": true})
```

See [Scripts & Add-ons](../automation/scripts-addons.md).
