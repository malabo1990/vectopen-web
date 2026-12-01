# Documentos grandes y rendimiento

Vectopen está hecho para seguir fluido con documentos muy grandes: mapas, mosaicos de miles de piezas, SVG importados con cientos de miles de figuras.

![50 000 figuras en una página, en la interfaz Pro](../assets/shots/025_50000_figuras.webp)

## Abrir SVG enormes

Los archivos SVG se leen con **código nativo en todos los núcleos del procesador**. Un SVG de 500 000 figuras está listo en unos **5,6 s** con **2,1 GB** de memoria (la 0.2.4 necesitaba 71 s y 20,7 GB). Si abres Vectopen con un archivo SVG, empieza a leerlo mientras la app aún arranca.

| Abrir el mismo SVG de 500 000 figuras | Listo para trabajar | Memoria |
|---|---|---|
| **Vectopen 0.2.5** | **5,6 s** | **2,1 GB** |
| VectorCraft | ≈7,8 s | 2,9 GB |
| Vectopen 0.2.4 | 71 s | 20,7 GB |
| Inkscape | no terminó en 40 min | — |

## Bloques de figuras

Las figuras sencillas seguidas (rectángulos, elipses, estrellas, polígonos y trazados de un color sin efectos) van en **bloques de 512 que se dibujan con una sola malla**, en vez de un objeto cada una:

- 500 000 figuras: unos **360 fps** con todo a la vista, **800 fps** al 100 %; unos **130 bytes** de memoria por figura.
- **Al hacer clic en una figura** (≈35 ms) sale de su bloque como objeto normal, en el mismo sitio del apilado, y se edita como siempre.
- Las elipses ganan detalle al acercarse.
- El archivo `.vtp` no cambia: las versiones anteriores lo siguen abriendo.

## Mientras trabajas

| Qué | Efecto |
|---|---|
| **No redibuja en reposo** | Vectopen solo redibuja cuando algo cambia: ≈0 % de procesador sin tocar nada (antes ≈40 % de un núcleo) |
| **Caché al alejar** | Con zoom pequeño, una página con miles de figuras se dibuja una vez como textura (20 000 figuras: 27 ms → 0,5 ms por fotograma al desplazar). Al acercarte, seleccionar o editar vuelve el dibujo normal |
| **Páginas dormidas** | En documentos de **8 páginas o más**, las páginas lejanas liberan sus figuras y despiertan al acercarte |
| **Crear muchas figuras** | Lineal: 12 000 figuras en alrededor de 1 s, sin bloqueo después |
| **Arrastrar selecciones grandes** | 20 000 figuras: 74 ms por fotograma, 0,8 s al soltar |
| **Memoria por figura** | Un rectángulo ocupa 12,8 KB (antes 19,5 KB) |

## Panel Capas

Los grupos grandes (más de 12 hijos) empiezan cerrados y cargan sus filas bajo demanda, en tandas de 200, para que el panel Capas siga respondiendo.

## Consejos

- Si necesitas cientos de miles de figuras, mantenlas sencillas (un color, sin efectos): van en bloques.
- Usa grupos y páginas para organizar documentos grandes; las páginas lejanas se duermen solas.
- Para efectos pesados en muchos objetos, aplícalos a un **grupo** en vez de a cada objeto.
