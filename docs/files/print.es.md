# Imprimir

**Imprimir (Ctrl+P)** envía tus páginas a una impresora instalada en el sistema o las guarda como PDF listo para imprimir después.

![El diálogo Imprimir con la vista previa real de la hoja](../assets/shots/025_imprimir.webp)

*Nuevo en la 0.2.5-beta.*

## El diálogo Imprimir

A la derecha se ve una **vista previa de la primera hoja tal como se imprimirá** (con el papel, la escala, el mosaico y las marcas de corte) y cuántas páginas, hojas y copias saldrán.

### Impresora

| Ajuste | Qué hace |
|---|---|
| **Impresora** | Cualquier impresora del sistema, o **Guardar como PDF…** |
| **Copias** | Número de copias, e **Intercaladas** (1-2-3, 1-2-3 en vez de 1-1, 2-2, 3-3) |

### Páginas y papel

| Ajuste | Opciones |
|---|---|
| **Páginas** | **Todas**, **Página actual** o un **Rango** como `1-3, 5` |
| **Papel** | **Tamaño del documento** (cada página en una hoja de su tamaño), A4, A3, A5, Letter, Legal, Tabloid |
| **Orientación** | **Automática** (la de la página), Vertical, Horizontal |
| **Escala** | **Ajustar al papel**, **Tamaño real (100 %)** o **Mosaico (cartel en varias hojas)** |

**Mosaico** imprime una página más grande que el papel repartida en varias hojas, con un pequeño solape para pegarlas. La vista previa muestra la primera hoja y cuántas hay.

### Acabado

| Ajuste | Qué hace |
|---|---|
| **Doble cara** | No, **Borde largo** (como un libro) o **Borde corto** (como un calendario) |
| **Marcas de corte** | Añade marcas en las esquinas para cortar |
| **Con sangrado** | Imprime también la zona de sangrado de la página, si la tiene |

El diálogo **recuerda** los últimos ajustes.

## Impresoras según el sistema

| Sistema | Cómo imprime |
|---|---|
| **Linux** | CUPS (las impresoras que ves en los ajustes del sistema) |
| **macOS** | CUPS, las mismas impresoras que en *Ajustes del Sistema ▸ Impresoras* |
| **Windows** | La cola de impresión de Windows |

Si no hay ninguna impresora instalada, el diálogo lo dice y ofrece **Guardar como PDF…**: el PDF lleva exactamente las hojas que se imprimirían.

## Qué se imprime

Las páginas tal como se ven: figuras, textos, degradados, **patrones**, efectos, luces y sombras, imágenes. Los sectores de exportación y las guías no se imprimen.

En la vista previa, una figura con **patrón** se dibuja con el color medio del patrón (el motor de la vista previa no dibuja patrones); la impresión y el PDF sí llevan el patrón.

!!! info "Color"
    La impresión y el PDF usan color **RGB**. Todavía no hay CMYK para imprenta profesional.

## Desde un script

```gdscript
api.print_dialog()                       # abre el diálogo
api.printers()                           # {list, default, error}
api.print_pages("Mi_Impresora", {"copies": 2, "paper": "A4", "scale": "fit", "marks": true})
```

Ver [Scripts y complementos](../automation/scripts-addons.md).
