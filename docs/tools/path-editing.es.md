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

## Recortar

Quita los tramos que sobran entre cruces. El tramo se marca en rojo: un clic lo quita, y arrastrando quitas varios. *Nuevo en la 0.3.3.*

![Ocho círculos, recortados y después rellenos](https://malabo1990.github.io/vectopen-web/media/shots/033_trim.webp)

Dónde: panel **Bézier y nodos** ▸ **Cortar trazados** ▸ **Recortar**, o clic derecho ▸ **Recortar trazados**.

## Suavizar, simplificar y desplazar

En la sección **Geometría de trazados** del panel Bézier, con vista previa antes de aplicar. *Nuevo en la 0.3.3.*

![La misma ballena antes y después de suavizar](https://malabo1990.github.io/vectopen-web/media/shots/033_smooth.webp)

| Acción | Qué hace |
|---|---|
| **Suavizar** | Quita el temblor de una línea y la deja en una curva lisa con pocos nodos. También con trazos de pincel. Los extremos y las esquinas claras no se mueven |
| **Simplificar** | Quita los nodos que sobran sin separarse de la forma más de lo que indiques |
| **Desplazar trazado** | Crea un contorno paralelo, hacia dentro o hacia fuera, con unión redonda, en ángulo o en bisel. Puede quedar **en vivo**, siguiendo a la figura |

## Unión inteligente

Opcional y apagada de serie (paneles Bézier y Pincel). Al soltar la pluma o el pincel, corta lo que sobra en el cruce y une los extremos cercanos. El primer Ctrl+Z devuelve el trazo tal como lo dibujaste. *Nuevo en la 0.3.3.*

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
