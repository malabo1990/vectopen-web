---
title: "Vectopen 0.2.5-beta: SVG de 500 000 figuras en segundos, patrones, efectos de forma en vivo, impresión y una interfaz más limpia"
date: 2026-11-30
summary: "61 cambios desde la 0.2.4: un SVG de 500 000 figuras se abre en 5,6 s en vez de 71 s, con una décima parte de la memoria; patrones no destructivos; 17 efectos de forma en vivo; impresión con vista previa real; cuchillo, tijeras y borrador vectorial; esquemas de atajos de Affinity, Illustrator e Inkscape; una ventana de Configuración nueva; y la app ya no gasta procesador en reposo."
tags: [release, performance, patterns, effects, print, interface]
draft: false
---

La [0.2.4-beta](./post.html?p=2026-11-vectopen-0-2-4-beta) salió el 23 de
noviembre. Una semana y **61 cambios** después llega la **0.2.5-beta**, centrada
en tres cosas: **documentos muy grandes**, **trabajo de producción**
(patrones, efectos en vivo, impresión) y una interfaz que se ve y se comporta
igual en los tres modos.

**[Descargar la 0.2.5-beta &rarr;](https://github.com/malabo1990/-Vectopen/releases/tag/v0.2.5-beta)**
&nbsp;Windows (instalador .exe o .zip) · macOS universal (.dmg / .zip) · Linux (.deb, .rpm, .tar.gz) · Android (.apk, vista previa)

Si ya tienes la 0.2.4, verás el aviso de versión nueva en la ventana del logo
y se instala con un clic. Las capturas usan la interfaz en inglés.

## 0.2.4 frente a 0.2.5

| | 0.2.4-beta | 0.2.5-beta |
|---|---|---|
| Abrir un SVG de 500 000 figuras | 71 s · 20,7 GB de RAM | **5,6 s · 2,1 GB** |
| Procesador sin tocar nada | ≈40 % de un núcleo (≈70 % con 500 000 figuras) | **≈0 %** (solo redibuja cuando algo cambia) |
| Memoria por figura sencilla en documentos enormes | ≈13 KB | **≈130 bytes** |
| Memoria por rectángulo | 19,5 KB | **12,8 KB** |
| Crear 12 000 figuras seguidas | 9,1 s | **1 s** |
| Bloqueo justo después de crear 3000 figuras | 19 s | **0,1 s** |
| Arrastrar una selección de 20 000 figuras | 126 ms por fotograma | **74 ms** |
| Soltarla | 1,3 s | **0,8 s** |
| Desplazar una página de 20 000 figuras, alejada | 27 ms por fotograma | **0,5 ms** |
| Patrones | — | **30 de serie**, y los tuyos desde una selección o una imagen |
| Efectos de forma en vivo | — | **17** (arco, onda, torcer, repetición radial, desplazar…) |
| Impresión | — | **Impresora o PDF**, mosaico, marcas de corte, sangrado |
| Cortar trazados | — | **Cuchillo, tijeras, borrador vectorial** |
| Esquemas de atajos | Vectopen | **Vectopen, Affinity Designer, Illustrator, Inkscape** |
| Ventana de Configuración | 5 pestañas pequeñas | **8 categorías con buscador** |
| Avisos del depurador | 48 | **0** |
| Pruebas unitarias automáticas | más de 860 | **1047** (y cientos de comprobaciones de extremo a extremo) |

Y frente a otros editores, abriendo el mismo SVG de 500 000 figuras en el
mismo PC:

| | Listo para trabajar | Memoria |
|---|---|---|
| **Vectopen 0.2.5** | **5,6 s** | **2,1 GB** |
| VectorCraft | ≈7,8 s | 2,9 GB |
| Vectopen 0.2.4 | 71 s | 20,7 GB |
| Inkscape | no terminó en 40 min | — |

## 1. Documentos enormes, por fin rápidos

Los SVG grandes se leen ahora con código nativo en todos los núcleos. Las
figuras sencillas seguidas (rectángulos, elipses, estrellas, polígonos y
trazados de un color sin efectos) ya no son un objeto cada una: van en
**bloques de 512 que se dibujan con una sola malla**. Al hacer clic en una,
sale como figura normal en su mismo sitio del apilado y se edita como
siempre. El archivo `.vtp` no cambia: las versiones anteriores lo siguen
abriendo.

- 500 000 figuras: unos **360 fps** con todo a la vista y **800 fps** al
  100 %; un clic en una figura tarda ≈35 ms.
- Alejada, una página con miles de figuras se guarda como textura (27 ms →
  0,5 ms por fotograma al desplazar). En documentos de 8 páginas o más, las
  páginas lejanas se duermen.
- Vectopen **ya no redibuja en reposo**: el ventilador del portátil descansa.

![50 000 figuras en una página, en la interfaz Pro](../media/shots/025_50000_figuras.webp)

## 2. Patrones no destructivos

Panel **Patrones** nuevo, al lado de Efectos (en Smart y Modern, botón
**Patrones** de la barra de arriba; en Pro, pestaña y botón de la barra). Un
patrón es un **recurso del documento**: varios objetos lo comparten y
editarlo (color, fondo, tamaño, grosor, variación) los cambia todos. La
escala, el giro, el desplazamiento y la opacidad son de cada objeto. Quitarlo
devuelve el relleno que tenía.

- Biblioteca de serie: **Geométricos** (rayas, puntos, cuadrícula, cuadros,
  zigzag, hexágonos, ondas, tramado…), **Decorativos** (estrellas, corazones,
  flores, hojas, escamas, confeti), **Texturas** (ruido, grano, papel, tela) y
  **Materiales** (ladrillo, madera, piedra, baldosas).
- **Desde selección** convierte tus objetos en un patrón vectorial; **Desde
  imagen** lo crea a partir de un mapa de bits.
- En rectángulos, elipses, estrellas, polígonos, trazados con huecos, grupos
  y resultados booleanos. Se exporta como `<pattern>` real en SVG y como
  mosaico en PDF.
- 2000 figuras con patrón se dibujan en unos 2 ms por fotograma.

![Seis figuras, seis patrones y el panel Patrones](../media/shots/025_patrones.webp)

## 3. Efectos de forma en vivo

El panel **Efectos** tiene un grupo nuevo, **Forma**, como los efectos de
trazado de Inkscape o el panel Apariencia de Illustrator: **Desplazar trazado,
Redondear esquinas, Espejo, Repetición radial y en cuadrícula, Transformar,
Aspereza, Zigzag, Fruncir y engordar, Torcer, Arco, Onda** y más. No son
destructivos: se editan, se apagan, se guardan o se **Expanden** a trazados.

Funcionan en figuras, **trazos de pincel** (el trazo conserva su estilo y su
presión), **textos** (las letras se doblan y conservan sus huecos y colores) y
**grupos** (un solo arco para todo el grupo). La selección, el clic y la
exportación siguen la forma resultante.

![Arco en un título, repetición radial de un pétalo, onda y torcer](../media/shots/025_efectos_forma.webp)

## 4. Impresión

**Imprimir (Ctrl+P)** envía tus páginas a cualquier impresora del sistema
(CUPS en Linux y macOS, impresión de Windows) o las guarda como PDF: copias,
rango de páginas, papel, ajustar / 100 % / **mosaico** para carteles, doble
cara, **marcas de corte** y sangrado. La vista previa de la derecha muestra
**la hoja real** tal como se imprimirá.

![El diálogo Imprimir con la vista previa real de la hoja](../media/shots/025_imprimir.webp)

## 5. Edición de trazados y dibujo

- **Cuchillo** (arrastra una línea), **Tijeras** (clic en un contorno) y
  **Borrador vectorial** (arrastra; `[` y `]` cambian el grosor).
- **Acciones de nodos**: eliminar conservando la forma, **Unir**, **Unir con
  línea**, **Dividir**, Simplificar y Cerrar / abrir, en un panel que explica
  cada acción.
- Menos nodos al convertir a curvas, al vectorizar (−50 % a −77 %) y con el
  pincel, sin deformar la forma.
- **Pincel a relleno vectorial**: marca *Al terminar, convertir en relleno
  (SVG)* y cada trazo pasa a ser una figura rellena editable al soltar el
  lápiz, en un solo paso de deshacer. Un botón convierte los trazos que ya
  dibujaste.

![El panel Pincel con la opción nueva de relleno vectorial](../media/shots/025_pincel_relleno.webp)

## 6. Una interfaz más limpia y coherente

La **Configuración** se ha rehecho como en Blender y Godot: categorías con
icono a la izquierda (Interfaz y ventana, Tema y colores, Dibujo por defecto,
Reglas y guías, Ajuste, Edición y archivos, Paneles, Integraciones IA), un
**buscador** y una ventana compacta que se puede **arrastrar**.

![La ventana de Configuración nueva](../media/shots/025_configuracion.webp)

![Al buscar «guide» solo quedan las categorías que lo contienen](../media/shots/025_configuracion_buscar.webp)

**Esquemas de atajos**: el panel Teclado ofrece las distribuciones de
**Vectopen, Affinity Designer, Adobe Illustrator e Inkscape**, para que tus
manos ya sepan dónde está cada cosa.

![Teclado y ratón con el esquema de Adobe Illustrator](../media/shots/025_atajos.webp)

Todos los **paneles de herramienta** comparten ahora el estilo plano y
tranquilo del panel Capas: mismos títulos de sección, mismos interruptores,
casillas y desplegables, sin botones azules llamativos.

![Paneles de herramienta: Figuras, Texto, Bézier, Iluminación, Fusión y Tabla](../media/shots/025_paneles.webp)

Más detalles:

- El selector de color de Smart tiene muestras de **Relleno / Trazo** (y ⇄
  para intercambiarlas), como Pro.
- **Pro**: logo y nombre a la izquierda (como en Modern), botón **Exportar**
  con texto, botón Patrones, botones algo más grandes, y pulsar la pestaña
  activa **pliega su grupo**, como en Affinity.
- **Insertar tabla** está en el panel Texto; las tablas nuevas son más
  sobrias y el panel Tabla ya no tapa la tabla.
- El diálogo *¿Guardar los cambios?* es más limpio: **Guardar** en verde,
  **No guardar** en rojo y Cancelar neutro.

![Muestras de Relleno y Trazo en el selector de color de Smart](../media/shots/025_relleno_trazo.webp)

![La interfaz Pro](../media/shots/025_pro.webp)

## También en esta versión

- **Iluminación 2D**: una luz puede quedarse en su página; luces nuevas de
  **línea / área** y **gobos** (ventana, persiana, hojas, puntos o una imagen
  tuya); bisel y relieve 3D iluminados por la escena; luces y sombras en SVG
  y PDF.
- **Maquetación**: ajustes de Auto Layout por elemento con tiradores en el
  lienzo, combinación de datos con fotos, índice de páginas que se actualiza
  solo, maestras de pares e impares y pliegos.
- **Recolorear ilustración**, **sectores de exportación** y un **cursor**
  moderno y accesible.
- Correcciones: arrastres que a veces se saltaban el historial, voltear y
  luego arrastrar, Mayús + clic en nodos, Esc para quitar la selección,
  lectura de archivos más segura y más.

## Se buscan desarrolladores de iOS y macOS, y donaciones

Vectopen lo hace **una sola persona**, sin empresa detrás, sin cuentas, sin
telemetría y sin edición de pago. Hay dos plataformas que necesitan a gente
con el equipo adecuado:

- **Desarrollador de macOS**: la versión universal (Intel y Apple Silicon) se
  compila en Linux y **todavía no se ha confirmado en un Mac real**. Busco a
  alguien con un Mac que la pruebe a fondo, ayude con la **firma y la
  notarización** para que macOS deje de avisar, y lleve el vectorizador con IA
  a los **Mac con Intel** (si conoces ONNX Runtime, mejor).
- **Desarrollador de iOS / iPadOS**: alguien con un Mac y **Xcode** que pueda
  **exportar Vectopen para iPad y iPhone**, firmarlo y probarlo en
  dispositivos reales. Godot ya admite iOS; faltan manos para compilar,
  probar y adaptar la interfaz al tacto y al Apple Pencil.

Si puedes ayudar, escríbeme en [Telegram](https://t.me/vectopen) o
[Reddit](https://www.reddit.com/r/Vectopen_editor/), o abre una incidencia en
[GitHub](https://github.com/malabo1990/-Vectopen/issues).

Las **donaciones** me permiten dedicar más horas a Vectopen y llegar antes a
todo esto (iPad, programas firmados, CMYK, la versión web…).

**[Apoyar en GitHub Sponsors &rarr;](https://github.com/sponsors/malabo1990)**
&nbsp;(mensual o una sola vez)

Si no puedes donar, dar una estrella al
[repositorio](https://github.com/malabo1990/-Vectopen), probar la beta y
contar lo que falla también ayuda mucho.

## Pendiente conocido

- **Windows**: la pestaña **Vectorizar** necesita el *Visual C++
  Redistributable* de Microsoft y DirectML; si no se abre, instala el
  redistribuible de Visual C++.
- Todavía no hay color **CMYK** para imprenta profesional (PDF, EPS e
  impresión usan RGB).
- Los programas aún no están firmados: en Windows, *Más información →
  Ejecutar de todas formas*; en macOS, clic derecho en la app → *Abrir* la
  primera vez.

Las notas completas están en
**[GitHub](https://github.com/malabo1990/-Vectopen/releases/tag/v0.2.5-beta)**.
¿Has encontrado un fallo? Cuéntalo en [Telegram](https://t.me/vectopen),
[Reddit](https://www.reddit.com/r/Vectopen_editor/) o
[GitHub](https://github.com/malabo1990/-Vectopen/issues).
