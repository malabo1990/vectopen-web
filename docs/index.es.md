# Vectopen

**Vectopen** es un editor de gráficos vectoriales libre y de código abierto para Windows, macOS, Linux y Android (vista previa), hecho con [Godot Engine](https://godotengine.org). Sin cuenta, sin telemetría y sin versión de pago.

Este es el **manual de usuario**: cómo instalar Vectopen, cómo son las tres interfaces, qué hace cada herramienta y panel, y cómo guardar, exportar y automatizar tu trabajo.

!!! info "Versión actual: 0.3.3"
    Repetir, arte procedural, relleno inteligente y líneas más limpias. Lo básico es estable y cada página sigue diciendo claramente cuando algo está incompleto. Si algo falla, cuéntalo en **[Reddit](https://www.reddit.com/r/Vectopen_editor/)**, **[Telegram](https://t.me/vectopen)** o abre un issue en **[GitHub](https://github.com/malabo1990/-Vectopen/issues)** (el botón **Informar de un error** de Vectopen lo rellena por ti).

## Por dónde empezar

- **¿Eres nuevo?** [Instalación](getting-started/installation.md) → [Inicio rápido](getting-started/quick-start.md).
- **¿Qué interfaz elegir?** [La interfaz](getting-started/interface.md) explica Smart, Modern y Pro.
- **Dibujar:** [Herramientas](tools/index.md) — formas, trazados Bézier, edición de nodos, pincel y texto.
- **Trabajar con objetos:** [Capas](objects/layers.md) · [Color y degradados](objects/color-gradients.md) · [Efectos, filtros y shaders](objects/effects-filters-shaders.md) · [Vectorizar e IA](objects/vectorize.md) · [Iluminación 2D](objects/lighting.md) · [Repetir](objects/repeat.md) · [Patrones y arte procedural](objects/patterns.md) · [Fusión](objects/blend.md) · [Persona 3D](objects/person-3d.md) · [Maquetación](objects/layout.md)
- **Automatizar:** [Scripts y complementos](automation/scripts-addons.md) · [Servidor MCP (IA)](integrations/mcp-server.md)
- **Archivos:** [Formato de proyecto](files/project-format.md) · [Exportar e importar](files/export-import.md)

## Novedades de la 0.3.3

- **[Repetir](objects/repeat.md)**: copias vivas en cuadrícula, en círculo, en espejo, por un trazado o dispersas. Edita el original y cambian todas.
- **[Patrones y arte procedural](objects/patterns.md)**: 52 patrones y 29 generadores matemáticos, sin IA. Los patrones funcionan también sobre fotos.
- **[Relleno inteligente](tools/smart-fill.md)** (tecla K): pinta cualquier zona cerrada por líneas; el color las sigue cuando las mueves.
- **[Trazados](tools/path-editing.md)**: recortar, suavizar, simplificar, desplazar y unión inteligente.
- **[Fusión](objects/blend.md)**: hasta 500 pasos en un solo objeto.
- **[Persona 3D](objects/person-3d.md)**: una figura humana ajustable, y cualquier vista 3D convertida en contornos vectoriales.
- **Interfaz**: paneles más compactos y cambio de idioma sin reiniciar, con unos 850 textos traducidos que faltaban.
- **Rendimiento**: los dibujos con miles de piezas gastan mucha menos memoria y el zoom ya no para la ventana.
- **Arreglado**: el texto en curva ya no pierde letras como «B», «8» o «ç».

Lee el artículo completo en el [blog](https://malabo1990.github.io/vectopen-web/blog/post.html?p=2026-12-vectopen-0-3-3), o las notas en **[GitHub](https://github.com/malabo1990/-Vectopen/releases/tag/v0.3.3)**.

## Antes: 0.3.2

- **Texto en curva**: funciona sobre trazados Bézier, pinceles y figuras, y sigue siendo editable. Admite a la vez patrón, trazo, efectos, filtros, máscara y fusión 3D, con guías de inicio (verde) y final (rojo).
- **Párrafos**: espacio antes y después, sangría, letra capital, listas con viñetas o números y tabuladores con relleno.
- **Exportar**: nuevo formato `.vtp`; SVG, PDF y EPS se ven como en el lienzo, con efectos y degradados vectoriales.
- **Efectos en grupos e imágenes**, y máscaras de *trazos* o de *relleno y trazos*.
- **Acceso rápido (Smart)**: la tarjeta del clic derecho está reorganizada, una fila por grupo y sin repetidos, con operaciones booleanas para varios objetos.
- **Contenedores**: separación, márgenes y tamaño se arrastran en el lienzo; panel compacto con iconos. **El texto puede ser una máscara**.
- **Interfaz**: barra de pinceles, trabajos recientes con vista previa, panel de archivos compacto y reglas con contraste automático.
- **Rendimiento**: 500 clones con efectos se mueven con fluidez, el arranque es alrededor de 1 segundo más rápido y se usa menos memoria.

Los documentos con **degradado circular** en figuras alargadas se verán distintos: ahora el círculo es redondo, no un óvalo.

Lee el artículo completo en el [blog](https://malabo1990.github.io/vectopen-web/blog/post.html?p=2026-12-vectopen-0-3-2), o las notas en **[GitHub](https://github.com/malabo1990/-Vectopen/releases/tag/v0.3.2)**.

## Antes: 0.3.1

- **Tabletas gráficas**: panel nuevo (curva de presión, botones laterales, goma y zona de prueba en vivo) para Wacom, Huion y XP-Pen sin el programa del fabricante, y botón *Informar de un problema con la tableta*.
- **Linux**: el lápiz vuelve a desplazar la vista y hacer zoom (botón central / Ctrl + central); los paquetes arrancan como en la 0.2.5 (`VECTOPEN_WAYLAND=1` para Wayland nativo).
- **Rendimiento**: Fusión 3D de texto con trazo fluida con 50–100 pasos, cambio de tema en ~0,3 s en vez de 27 s, autoguardado en segundo plano y modo ligero para ordenadores antiguos.
- **Acceso rápido (Smart)**: clic derecho en el lienzo abre una tarjeta con las acciones de lo que hay debajo (figura, trazo, esquina, texto, nodo…), con vista en vivo.
- **Texto y efectos**: caja de texto única y justa, trazo de texto vectorial a todo zoom, efectos con la forma real (agujeros incluidos), 32 filtros nuevos y 22 plantillas de material.
- **MCP 0.2.0**: herramientas de IA que cambian solo lo pedido y nunca tu selección; ejecutar scripts va apagado por defecto.

Lee la historia completa en el [blog](https://malabo1990.github.io/vectopen-web/blog/post.html?p=2026-12-vectopen-0-3-1), o las notas en **[GitHub](https://github.com/malabo1990/-Vectopen/releases/tag/v0.3.1)**.

## Antes: 0.3.0

- **3D para diseño gráfico**: posar el **maniquí 3D** directamente en el lienzo, 8 **figuras 3D** básicas, patrones como textura 3D, efectos de capa, filtros y efectos de forma sobre el 3D, 3D nítido con cualquier zoom y extrusión hasta 27 veces más rápida.
- **[Fusión](objects/blend.md)** renovada: formas más limpias, agujeros, abierto ↔ cerrado, color perceptual (OKLab), aceleración y recorrido curvo, y fusión entre objetos 3D.
- **Herramienta de ancho (Mayús+W)** para trazos de grosor variable en trazados, figuras y pinceles; pinceles con relleno propio.
- **Texto vertical** para japonés, chino y coreano (*Texto avanzado → Orientación*) y **corrector ortográfico** por idioma en el panel Texto.
- **Interfaz más limpia**: inspector de Modern al estilo Figma con secciones plegables, modo Pro al estilo Affinity (barra contextual, barra de estado, Studio dividido), Capas / Páginas / Recursos con el mismo aspecto, interruptores en vez de casillas y tema claro sin blancos al pasar el ratón.
- **Informe de errores** con la lista de fallos por función y aviso tras un cierre inesperado; arranque unos 2,8 s más rápido.

Lee la historia completa con capturas en el [blog](https://malabo1990.github.io/vectopen-web/blog/post.html?p=2026-12-vectopen-0-3-0), o las notas en **[GitHub](https://github.com/malabo1990/-Vectopen/releases/tag/v0.3.0)**.

## Antes: 0.2.5-beta

- **[SVG enormes](files/large-documents.md)**: un SVG de 500 000 figuras está listo en unos 5,6 s; las figuras sencillas se dibujan en bloques y la app ya no redibuja en reposo.
- **[Patrones no destructivos](objects/patterns.md)**: geométricos, decorativos, texturas y materiales compartidos entre objetos, y los tuyos desde una selección o una imagen. Se abren con el botón **Patrones** de la barra de arriba.
- **[Efectos de forma en vivo](objects/shape-effects.md)** en el panel **Efectos**: desplazar, redondear esquinas, espejo, repetición radial y en cuadrícula, aspereza, zigzag, torcer, arco, onda… en figuras, trazos de pincel, textos y grupos.
- **[Imprimir (Ctrl+P)](files/print.md)** con vista previa real de la hoja, mosaico para carteles, marcas de corte y sangrado, o guardar como PDF.
- **[Edición de trazados](tools/path-editing.md)**: cuchillo, tijeras y borrador vectorial; acciones de nodos (unir, dividir, simplificar).
- **[Pincel](tools/brush.md) a relleno vectorial**, esquemas de atajos (Affinity, Illustrator, Inkscape) y relleno/trazo en el selector de color de Smart.
- Interfaz más limpia y coherente: nueva ventana de **[Configuración](getting-started/settings.md)** con categorías y buscador, paneles de herramienta unificados y Pro más ordenado.

Lee la historia completa con capturas en el [blog](https://malabo1990.github.io/vectopen-web/blog/post.html?p=2026-11-vectopen-0-2-5-beta), o las notas en **[GitHub](https://github.com/malabo1990/-Vectopen/releases/tag/v0.2.5-beta)**.
