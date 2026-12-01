# Edición de trazados: cuchillo, tijeras, borrador y acciones de nodos

Herramientas para cortar, dividir, borrar y unir trazados. Funcionan con figuras (rectángulos, elipses, estrellas, polígonos) y trazados Bézier; las figuras pasan a ser trazados editables al cortarlas.

*Nuevo en la 0.2.5-beta.*

## Cuchillo

Arrastra una línea que cruce uno o más objetos: se **parten en dos** por la línea. Cada pieza conserva el relleno y el trazo.

Dónde: panel **Bézier y nodos** ▸ **Cortar trazados** ▸ **Cuchillo**.

## Tijeras

Haz clic en un contorno: se **corta en ese punto**. Una figura cerrada pasa a ser un trazado abierto; uno abierto, dos.

Dónde: panel **Bézier y nodos** ▸ **Cortar trazados** ▸ **Tijeras**.

## Borrador vectorial

Arrastra sobre figuras para **borrar zonas** de ellas, como si pintaras con una goma; el resultado sigue siendo vectorial (con huecos donde borraste). **[** y **]** cambian el grosor.

Dónde: panel **Pincel y estilos** ▸ **Borrador** ▸ **Borrador vectorial**.

## Acciones de nodos

Con la herramienta de nodos (doble clic en un trazado), el panel **Bézier y nodos** muestra las acciones con su icono y una explicación corta:

| Acción | Atajo | Qué hace |
|---|---|---|
| **Eliminar** | Supr | Quita los nodos seleccionados **conservando la forma** lo más posible (los tiradores vecinos se adaptan) |
| **Unir** | Mayús+J | Une dos nodos extremos en uno (cierra el trazado o lo junta con el extremo libre más cercano de otro trazado), o junta dos nodos vecinos |
| **Unir con línea** | Alt+J | Conecta dos extremos con un tramo recto nuevo |
| **Dividir** | Mayús+B | Rompe el trazado en los nodos seleccionados; cada trozo conserva el estilo |
| **Simplificar** | — | Quita nodos que sobran sin cambiar el aspecto |
| **Cerrar / abrir** | — | Cierra un trazado abierto o abre uno cerrado |

Los atajos son los mismos que en Inkscape.

## Contornear trazo

Clic derecho ▸ **Contornear trazo**: el trazo pasa a ser una **figura rellena** del color del trazo (el relleno, si lo hay, va en otra figura; las dos en un grupo). Útil antes de cortar, para cortadoras láser y plóteres, o para escalar un trazo como figura.

Para los trazos de pincel también está **Ctrl+Mayús+O** y la opción **Relleno vectorial** del pincel (ver [Pincel](brush.md)).

## Menos nodos

Desde la 0.2.5, convertir a curvas, vectorizar y dibujar con el pincel dan **menos nodos** sin deformar la forma: un círculo tiene 4 nodos, un rectángulo redondeado 8, los arcos son exactos y las imágenes vectorizadas tienen entre un 50 y un 77 % menos de nodos.

## Desde un script

```gdscript
api.knife(objetos, [Vector2(0, 300), Vector2(800, 300)])   # coordenadas globales
api.scissors(trazado, Vector2(420, 180))
api.erase_vector(objetos, puntos_del_trazo, 20.0)
api.outline_stroke(figura)
```
