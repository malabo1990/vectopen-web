# Color y degradados

Cada forma, trazado y texto tiene un **relleno** y un **trazo**. Los dos pueden ser un color sólido o un degradado.

## Elegir un color

Pulsa la muestra de **Relleno** o de **Trazo** (en el inspector, o en la pestaña Color de Pro). El selector de color tiene:

- una rueda de color y un cuadro de saturación/brillo, y un deslizador de opacidad;
- un campo **hexadecimal** (`#RRGGBB`);
- un **cuentagotas** para tomar un color de cualquier parte del lienzo;
- **paletas** y colores recientes (la pestaña Muestras en Pro).

Los cambios se aplican al momento y son un solo paso de deshacer.

## Degradados

Arriba del selector, cambia de **Sólido** a **Lineal** o **Radial**:

- Haz clic en la barra del degradado para añadir una parada de color; arrastra las paradas para moverlas; selecciona una y pulsa **Supr** (o **−**) para quitarla.
- Cada parada tiene su propio color y opacidad.
- Ajusta el **ángulo** de los degradados lineales; arrastra los tiradores en el lienzo para colocar el degradado sobre el objeto.

### Degradados en los trazos

Los trazos también pueden llevar degradado: selecciona **Trazo** antes de elegir el degradado. El degradado del trazo sigue el trazado de principio a fin. Se guarda en el archivo `.vtp` y se exporta a SVG como un degradado real, así que se ve igual en un navegador.

## Opciones del trazo

Grosor, alineación (dentro / centro / fuera), extremos de línea, discontinuo (longitud de guion y de hueco) y puntas de flecha al principio y al final. En Pro están en la pestaña **Trazo**; en Modern, en la sección Trazo del inspector.

## Colores por defecto

Los colores y el grosor de trazo de los objetos nuevos se ajustan en **Preferencias → Tema**.

## Relleno y trazo en el selector de color de Smart

Desde la 0.2.5 el selector de color de Smart tiene arriba las muestras **Relleno / Trazo**, como Pro: haz clic en una y el color que elijas va ahí; **⇄** las intercambia.

![Muestras de Relleno y Trazo en el selector de color de Smart](../assets/shots/025_relleno_trazo.webp)

## Recolorear ilustración

Clic derecho sobre una selección ▸ **Recolorear ilustración…** muestra todos los colores que usa (rellenos, trazos, degradados y textos) y cuántas veces sale cada uno. Cámbialos **uno a uno**, o muévelos todos con **tono / saturación / luminosidad**, con vista previa. Aplicar es un solo paso de deshacer.

Desde un script: `api.artwork_colors(objetos)` y `api.recolor(objetos, {"#ff0000": Color.BLUE}, {"hue": 0.1})`.
