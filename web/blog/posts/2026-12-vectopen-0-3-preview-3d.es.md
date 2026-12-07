---
title: "Lo que llega en Vectopen 0.3: posar un maniquí 3D en el lienzo, figuras 3D, patrones como textura 3D y efectos en vivo sobre el 3D"
date: 2026-12-06
summary: "Un adelanto de lo que trae la 0.3.0-beta (en desarrollo, aún sin publicar): posar el maniquí 3D en el lienzo como en Clip Studio Paint, 8 figuras 3D nuevas, patrones que envuelven los objetos 3D, efectos de forma y de capa sobre el 3D, 3D nítido con cualquier zoom, extrusión hasta 27 veces más rápida y un corrector ortográfico. Con una comparación honesta y la lista de lo que aún no está bien."
tags: [preview, 3d, effects, patterns, performance]
draft: false
---

> **Actualización (7 de diciembre):** ya ha salido la 0.3.0. Lee el [artículo de la versión](./post.html?p=2026-12-vectopen-0-3-0).

Esto es un **adelanto de lo que llega en Vectopen 0.3.0-beta**, hecho hoy. Es
solo información: la versión sigue en desarrollo y **aún no está publicada**, y
por ahora solo se ha probado en **Linux**.

![Posando el maniquí 3D en el lienzo](../media/shots/030_pose.webp)

## Novedades

### Posar el maniquí 3D en el lienzo (como en Clip Studio Paint)

Doble clic en el maniquí y cada articulación tiene su punto:

- Arrastra una **mano o un pie** y el brazo o la pierna entera la sigue (IK de
  dos huesos).
- Arrastra un **codo, una rodilla o la cabeza** para orientarlos.
- La articulación elegida muestra **anillos X / Y / Z** y un anillo libre. En
  la cabeza giran la cara; en la cadera, el cuerpo entero.
- Un solo paso de deshacer por arrastre, unos **0,2 ms por movimiento**.
  Funciona con la figura humana realista y con el maniquí articulado.

![La cabeza elegida, con sus anillos de giro](../media/shots/030_head.webp)

### Figuras 3D

**Cubo, esfera, cilindro, cono, pirámide, toro, cápsula y prisma**, desde el
panel 3D. Se cambian el tipo, el color y el material (brillante, mate,
plástico, metal) con deshacer, y se guardan en el documento.

### Patrones como textura 3D

Pon cualquier patrón en un objeto 3D (o en el dibujo antes de convertirlo) y
envuelve la cara, las paredes y el bisel sin estirarse, a la misma escala que
en el lienzo.

![Las 8 figuras 3D nuevas, dos de ellas con patrones](../media/shots/030_shapes.webp)

### Los efectos de forma deforman el 3D

Onda, zigzag, arco, rugosidad, repetición y los demás doblan la extrusión, ya
se pongan en el objeto 3D o en el dibujo de origen.

![Onda en un objeto 3D; zigzag y patrón desde el dibujo de origen](../media/shots/030_shapefx.webp)

### Los efectos de capa siguen la silueta real del 3D

Sombra paralela, contorno, sombra interior, resplandor interior,
superposiciones de color y de degradado, desenfoque, bisel y relieve,
iluminación 3D y extrusión. Antes, la sombra de un objeto 3D era un
rectángulo. Los filtros (neón, duotono, cristal y más) también funcionan sobre
el 3D.

![Sombra; contorno con resplandor; degradado con resplandor interior](../media/shots/030_effects.webp)

![Bisel y relieve, iluminación 3D y extrusión sobre modelos 3D](../media/shots/030_relief.webp)

### 3D nítido con cualquier zoom

El visor 3D se renderiza ahora a los píxeles reales de la pantalla: ya no se ve
borroso al acercarse.

### Extrusión mucho más rápida

- Cambiar la profundidad o el bisel de un texto: **49 ms → 4 ms**
- En una figura de 3000 nodos: **166 ms → 6 ms**
- Convertir esa figura en 3D: **849 ms → 63 ms**

### Y además

- **Corrector ortográfico por idioma** en el panel Texto (diccionarios
  Hunspell del sistema): revisar, sugerencias, corregir con un clic y
  deshacer, añadir al diccionario e ignorar.
- **Arreglos:** el clic medio y la rueda sobre un objeto 3D sin seleccionar
  mueven y acercan el lienzo en vez de hacerlo orbitar, y un selector de color
  ya no se abre solo al arrancar.

![Una sesión real de hoy: una onda con patrón de cuadros, extruida, y un cono](../media/shots/030_user.webp)

## Cómo se compara (con honestidad)

- **Clip Studio Paint:** sus maniquíes 3D están más maduros, con poses de manos
  y dedos, muchos tipos de cuerpo, biblioteca de poses y cámaras preparadas.
  Vectopen es más sencillo, pero el maniquí vive dentro de un editor vectorial,
  junto a tus trazados, efectos y patrones, y es gratis y de código abierto.
- **Adobe Illustrator (3D y materiales):** más materiales, más control de la
  luz y render con trazado de rayos. Vectopen ofrece mallas reales con bisel,
  revolución, figuras 3D, edición no destructiva del dibujo de origen y
  exportación GLB / OBJ, sin suscripción.
- **Affinity Designer e Inkscape:** no tienen 3D integrado.

## Lo que aún no está bien

- Es una beta hecha por una sola persona: habrá errores.
- Solo probado en Linux. Las versiones de Windows y macOS de estas funciones
  aún no se han probado, y macOS sigue en una versión anterior.
- Todavía no hay poses de manos y dedos ni biblioteca de poses guardadas.
- Los efectos de extrusión dejan pequeños defectos donde se solapan partes de
  la figura, y los patrones en 3D ignoran el giro del patrón.
- Algunas pruebas automáticas antiguas (texto y degradados) aún fallan y se
  están arreglando.

## ¿Merecerá la pena?

Cuando la 0.3 esté lista, si buscas una herramienta gratuita y abierta que un
principiante aprende rápido pero que tiene profundidad para diseñadores con
experiencia (edición Bézier, varias mesas de trabajo, efectos y patrones no
destructivos, 3D, scripts y un servidor MCP para agentes de IA), creo que sí.
No es perfecta, y precisamente por eso os necesito.

## Cómo puedes ayudar

- **Opiniones e informes de errores:** qué hiciste, qué esperabas y qué pasó,
  mejor con una captura y tu sistema operativo. Escribe en la
  [comunidad de Reddit](https://www.reddit.com/r/vectopen_editor/comments/1yeblju/)
  o abre una incidencia en [GitHub](https://github.com/malabo1990/-Vectopen/issues).
- **Se buscan desarrolladores:** uno de **Windows** (pruebas, instalador,
  drivers de GPU) y uno de **macOS** (pruebas en Mac reales, firma y
  notarización), y quien quiera ayudar con iPad. Juntos podemos hacer que
  Vectopen sea estable en todas las plataformas.
- Las **donaciones** también ayudan: [GitHub Sponsors](https://github.com/sponsors/malabo1990).
