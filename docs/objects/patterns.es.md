# Patrones

Un **patrón** rellena una figura con un motivo que se repite en mosaico: rayas, puntos, ladrillos, estrellas, papel… Los patrones son **no destructivos**: la figura sigue siendo una figura normal, puedes cambiar o quitar el patrón cuando quieras y, al quitarlo, vuelve el relleno que tenía.

![Seis figuras con seis patrones y el panel Patrones](../assets/shots/025_patrones.webp)

*Nuevo en la 0.2.5-beta.*

## Abrir el panel Patrones

| Interfaz | Dónde |
|---|---|
| **Smart** | Botón **Patrones** de la barra de arriba (junto a Efectos) |
| **Modern** | Botón **Patrones** de la barra de arriba |
| **Pro** | Pestaña **Patrones** del panel derecho (junto a Efectos), o el botón **Patrones** de la barra de arriba |

## Aplicar un patrón

1. Selecciona una o más figuras.
2. Haz clic en una miniatura del panel. Todas las figuras seleccionadas reciben ese patrón.

Otra miniatura lo cambia y **Quitar** devuelve el relleno anterior. Cada cambio es un paso de deshacer.

## Biblioteca de serie

**52 patrones** en 9 categorías: geométricos, cuadrículas, cuadros, florales, ornamentales, teselaciones, decorativos, texturas y materiales. Los 25 últimos llegaron en la 0.3.3.

**Colocación**: separación horizontal y vertical, filas o columnas desplazadas y simetría en espejo. **Veces a lo ancho / a lo alto** encaja repeticiones enteras en la figura.

## Arte procedural

La segunda pestaña del panel tiene **29 generadores** matemáticos, sin IA: semitonos, curvas de nivel, campo de flujo, Voronoi, op art, low poly, fractales y más. *Nuevo en la 0.3.3.*

![Un campo de flujo y sus ajustes](https://malabo1990.github.io/vectopen-web/media/shots/033_procedural.webp)

- Un clic llena la página o la figura seleccionada. Con una imagen seleccionada, usa sus luces y sombras.
- Arrastra cualquier número y el dibujo cambia en vivo.
- La **semilla** guarda el resultado: la misma semilla da siempre el mismo dibujo.
- **Convertir en trazados** o **en imagen** cuando lo quieras fijo.

## Patrones sobre fotos

Selecciona una foto y elige un patrón. El patrón sigue la luz y los pliegues, y **la foto original no se modifica**. Puedes elegir el modo de fusión, el relieve y la zona: toda la foto, las luces, las sombras o un solo color (por ejemplo, una camiseta).

![Una tela nueva en la foto de un sillón (foto: The Met, CC0)](https://malabo1990.github.io/vectopen-web/media/shots/033_photo.webp)

## Tus propios patrones

- **Desde selección**: selecciona objetos y pulsa **Desde selección**. Se convierten en un **patrón vectorial** (el motivo se repite en mosaico).
- **Desde imagen**: pulsa **Desde imagen…** y elige un PNG, JPG o WebP. Se convierte en un **patrón de mapa de bits**.

Tus patrones aparecen en **Del documento** y se guardan dentro del archivo `.vtp`.

## Ajustes del patrón y ajustes del objeto

Un patrón es un **recurso del documento**: varios objetos pueden compartir el mismo patrón.

| Sección | Ajustes | Afecta a |
|---|---|---|
| **Patrón (todos los objetos que lo usan)** | Color, fondo, tamaño, grosor, variación | **Todos** los objetos con ese patrón |
| **Este objeto** | Escala, giro, desplazar X / Y, opacidad | Solo el objeto u objetos seleccionados |

Cambiar los colores de un patrón de serie crea una copia en el documento, así la biblioteca no cambia.

## Dónde funcionan

Rectángulos, elipses, estrellas, polígonos, trazados (también con huecos), grupos y resultados booleanos. Una operación booleana entre figuras con patrón conserva el patrón.

## Exportar

- **SVG**: un `<pattern>` vectorial de verdad, editable en otros programas.
- **PDF**: relleno en mosaico.
- **PNG / JPG**: tal como se ve en el lienzo.
- **Imprimir**: se imprime tal como se ve. En la *vista previa* de impresión, una figura con patrón se muestra con el color medio del patrón.

## Rendimiento

El motivo se rasteriza con el motor SVG nativo a la resolución del zoom actual y se dibuja en la GPU: 2000 figuras con patrón se dibujan en unos 2 ms por fotograma. Al acercarte, el motivo se redibuja más nítido.
