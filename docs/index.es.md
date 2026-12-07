# Vectopen

**Vectopen** es un editor de gráficos vectoriales libre y de código abierto para Windows, macOS, Linux y Android (vista previa), hecho con [Godot Engine](https://godotengine.org). Sin cuenta, sin telemetría y sin versión de pago.

Este es el **manual de usuario**: cómo instalar Vectopen, cómo son las tres interfaces, qué hace cada herramienta y panel, y cómo guardar, exportar y automatizar tu trabajo.

!!! info "Versión actual: 0.3.0"
    La primera versión sin la etiqueta *beta*: lo básico es estable y cada página sigue diciendo claramente cuando algo está incompleto. Si algo falla, cuéntalo en **[Reddit](https://www.reddit.com/r/Vectopen_editor/)**, **[Telegram](https://t.me/vectopen)** o abre un issue en **[GitHub](https://github.com/malabo1990/-Vectopen/issues)** (el botón **Informar de un error** de Vectopen lo rellena por ti).

## Por dónde empezar

- **¿Eres nuevo?** [Instalación](getting-started/installation.md) → [Inicio rápido](getting-started/quick-start.md).
- **¿Qué interfaz elegir?** [La interfaz](getting-started/interface.md) explica Smart, Modern y Pro.
- **Dibujar:** [Herramientas](tools/index.md) — formas, trazados Bézier, edición de nodos, pincel y texto.
- **Trabajar con objetos:** [Capas](objects/layers.md) · [Color y degradados](objects/color-gradients.md) · [Efectos, filtros y shaders](objects/effects-filters-shaders.md) · [Vectorizar e IA](objects/vectorize.md) · [Iluminación 2D](objects/lighting.md) · [Fusión](objects/blend.md) · [Maquetación](objects/layout.md)
- **Automatizar:** [Scripts y complementos](automation/scripts-addons.md) · [Servidor MCP (IA)](integrations/mcp-server.md)
- **Archivos:** [Formato de proyecto](files/project-format.md) · [Exportar e importar](files/export-import.md)

## Novedades de la 0.3.0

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
