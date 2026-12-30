# Fusión (Blend)

Una **fusión** crea pasos intermedios entre dos o más objetos: interpola su **forma, color (también degradados), trazo y opacidad**.

![Fusión entre figuras, trazos de pincel y textos](../assets/shots/fusion_todo.webp)

## Crear una fusión

1. Selecciona dos o más objetos (el orden de la fusión es A → B → C).
2. Clic derecho ▸ **Crear fusión (Blend)**.

Para que los pasos sigan un camino, selecciona también un trazado y activa **Orientar con la guía** en el panel.

## Panel Fusión

Al seleccionar una fusión se abre su panel:

| Opción | Qué hace |
|---|---|
| **Pasos** | Número fijo de pasos, o **por distancia** entre ellos |
| **Orientar con la guía** | Gira cada paso según la dirección de la guía |
| **Invertir** | Cambia el orden de los extremos |
| **Expandir** | Convierte los pasos en objetos normales y editables |
| **Soltar** | Deshace la fusión y deja solo los objetos originales |

La fusión **no es destructiva**: si cambias un extremo (forma, color, posición), los pasos se recalculan solos.

## Cientos de pasos

Desde la 0.3.3 una fusión puede tener hasta **500 pasos** y seguir siendo un solo objeto: la dibuja la tarjeta gráfica y los pasos siguen a las figuras mientras las arrastras. Los textos, grupos, modelos 3D y trazos de pincel siguen usando una figura por paso y van más despacio.

![Una fusión de cientos de pasos](https://malabo1990.github.io/vectopen-web/media/shots/033_blend.webp)

## Qué se puede fusionar

- Figuras (rectángulos, elipses, polígonos, estrellas…).
- **Trazos de pincel**.
- Trazados **Bézier abiertos**.
- **Textos**: tamaño, color y posición.
