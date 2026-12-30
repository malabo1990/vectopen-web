# Relleno inteligente

Pinta cualquier zona **cerrada por líneas**, aunque las líneas sean de objetos distintos. El dibujo no se toca: cada relleno es un objeto normal que se coloca debajo.

![Un dibujo de líneas que se colorea zona a zona](https://malabo1990.github.io/vectopen-web/media/shots/033_fill.webp)

*Nuevo en la 0.3.3.*

## Usarlo

Pulsa **K** o elige el cubo de pintura.

| Gesto | Qué hace |
|---|---|
| **Clic** | Pinta la zona, o cambia la que ya está pintada |
| **Arrastrar** | Pinta varias zonas en un solo paso de deshacer |
| **Alt + clic** | Quita el relleno |

Funciona con trazados Bézier, líneas, pincel y figuras.

## Pintura

Color, degradado (lineal, radial, cónico o reflejado), patrón o textura. También puede repartir varios colores en armonía.

## Huecos

El relleno salta los huecos pequeños. Puedes elegir **automático**, **exacto**, **pequeño** (4 px), **mediano** (10 px), **grande** (24 px) o una medida tuya. **Cerrar los huecos de verdad** los cierra en el propio dibujo.

- **Ver las zonas** tiñe las que faltan y marca los huecos.
- **Rellenar todas** pinta la página entera.

## El color sigue a las líneas

Si mueves una línea o editas sus nodos, el relleno se adapta. Si retocas el relleno a mano, deja de seguirlas; al deshacer, vuelve a seguirlas.
