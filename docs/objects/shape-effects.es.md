# Efectos de forma

Los **efectos de forma** cambian la geometría de un objeto **en vivo**, sin tocar el original: doblarlo en arco, repetirlo alrededor de un centro, hacerlo ondulado o áspero… Funcionan como los *efectos de trazado* de Inkscape o los efectos del panel *Apariencia* de Illustrator.

![Arco en un título, repetición radial de un pétalo, onda y torcer](../assets/shots/025_efectos_forma.webp)

*Nuevo en la 0.2.5-beta.*

## Añadir un efecto de forma

1. Selecciona un objeto.
2. Abre el panel **Efectos** y busca el grupo **Forma** (cada efecto tiene su icono).
3. Haz clic en un efecto. Aparece como una tarjeta en la lista de efectos del objeto, con sus ajustes.

Cada tarjeta se puede editar, **apagar** (icono del ojo), reordenar o quitar, y los efectos se guardan en el documento. Se pueden apilar varios; se aplican en orden.

## Los efectos

| Efecto | Qué hace | Ajustes principales |
|---|---|---|
| **Desplazar trazado** | Engorda o adelgaza el contorno | Distancia, unión, límite de inglete |
| **Redondear esquinas** | Redondea todas las esquinas | Radio |
| **Espejo** | Añade una copia reflejada | Eje, separación, conservar original |
| **Repetición radial** | Copias alrededor de un centro (flores, engranajes) | Copias, radio, ángulo, girar copias |
| **Repetición en cuadrícula** | Copias en filas y columnas | Columnas, filas, separación horizontal / vertical |
| **Transformar** | Copias con un paso de movimiento, giro y escala | Copias, mover X / Y, girar, escala |
| **Aspereza** | Bordes irregulares, hechos a mano | Tamaño, detalle, semilla, suavizar |
| **Zigzag** | Bordes en zigzag u ondulados | Tamaño, crestas, suavizar |
| **Fruncir y engordar** | Mete los lados hacia dentro o los saca | Cantidad |
| **Torcer** | Retuerce la figura alrededor de su centro | Ángulo |
| **Arco** | Dobla el objeto entero en arco | Curvatura, vertical |
| **Onda** | Lo ondula | Amplitud, longitud, vertical |
| **Abombar** | Hincha el centro | Cantidad |
| **Doblar** | Dobla a lo largo de una curva | Ángulo |
| **Perspectiva** | Perspectiva simulada | Horizontal, vertical |
| **Boceto** | Varios trazos sueltos, como un boceto | Trazos, temblor, detalle |
| **Rayado** | Rellena con líneas de rayado | Separación, ángulo, grosor |

## En qué objetos

| Objeto | Qué pasa |
|---|---|
| **Figuras y trazados** | Cambia el contorno; el relleno, el trazo y los degradados lo siguen |
| **Trazos de pincel** | El eje del trazo pasa por el efecto y se pinta con el mismo estilo y presión (pluma, caligráfico, lápiz, rotulador, aerógrafo…) |
| **Texto** | Las letras se deforman (Arco dobla la frase, Onda la ondula, Repetición la copia…) conservando sus huecos y el color de cada tramo |
| **Grupos** | El efecto se aplica a **todo el contenido** con la caja del grupo: un solo arco para todo; las repeticiones copian el grupo entero. Los grupos anidados se encadenan |
| **Imágenes** | Las imágenes dentro de un grupo se doblan / copian con él. Una imagen suelta no admite efectos de forma (el grupo sale en gris) |

La sombra paralela, el contorno y la extrusión siguen la forma deformada. El recuadro de selección, el clic y la exportación usan la forma **resultante**.

## Expandir

Clic derecho ▸ **Expandir efectos de forma** convierte el resultado en objetos normales:

- una figura → un trazado (o un grupo de trazados, en las repeticiones),
- un trazo de pincel → trazos de pincel normales,
- un texto → sus letras como trazados (una letra con sus huecos por trazado),
- un grupo → cada objeto con su forma final.

## Exportar

SVG y PDF exportan las formas **deformadas** (el texto con efectos sale como figuras).

## Rendimiento

Los efectos se calculan en nativo y se actualizan mientras arrastras un valor. Los efectos caros (zigzag fuerte, desplazar) usan un límite adaptativo mientras arrastras, para que la interfaz no se congele nunca; al soltar vuelve la calidad completa.
