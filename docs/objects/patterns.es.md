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

| Categoría | Patrones |
|---|---|
| **Geométricos** | Rayas, rayas diagonales, puntos, cuadrícula, cuadros, zigzag, rombos, hexágonos, triángulos, ondas, tramado cruzado, círculos |
| **Decorativos** | Estrellas, corazones, flores, hojas, escamas, confeti |
| **Texturas** | Ruido, grano, papel, tela |
| **Materiales** | Ladrillo, madera, piedra, baldosas |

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
