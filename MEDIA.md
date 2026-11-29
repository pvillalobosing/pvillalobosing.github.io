# Imágenes y videos pendientes

El sitio muestra un recuadro con la descripción de cada imagen mientras el archivo no exista.
Para reemplazarlo solo copia el archivo **con el nombre exacto** en la carpeta indicada. No hay que tocar código.

Recomendaciones: fotos horizontales de mínimo 1600 px de ancho, JPG o WebP de menos de 400 KB, mismo fondo oscuro en todas.

## `public/media/minisumo/` y `public/media/line-follower/`

| Archivo | Qué es | Dónde aparece |
|---|---|---|
| `cover.jpg` | Robot completo, vista 3/4 (minisumo) o en la pista desde arriba (velocista). Proporción 16:11 | Tarjeta del carrusel |
| `pcb-3d.png` | Render 3D de la PCB desde Altium, fondo transparente, 16:9 | Portada del proyecto |
| `pcb-assembled.jpg` | PCB ensamblada, vista superior, 4:3 | Galería |
| `side.jpg` (minisumo) / `sensor-array.jpg` (velocista) | Vista lateral / detalle de la regleta, 4:3 | Galería |
| `schematic.png` | Hoja principal del esquemático, 4:3 | Galería |
| `podium.jpg` | Podio, trofeo o certificado, 4:3 | Galería |
| `schematic.pdf` | Esquemático completo | Botón "Esquemático (PDF)" |
| `layer-top.png`, `layer-bottom.png`, `layer-silk.png` | Capas exportadas de Altium con el **mismo tamaño y encuadre**, proporción 16:10, fondo transparente | Explorador de PCB |

**Video:** súbelo a YouTube como "no listado" y pega el ID en `src/data/projects.js`, campo `youtube` del robot
(el ID es lo que va después de `watch?v=` en la URL).

**Explorador de PCB:** cuando subas las capas reales, ajusta las posiciones `x` / `y` (en %) de los puntos numerados en `hotspots`, dentro de `src/data/projects.js`.

## `public/media/profile/`

| Archivo | Qué es |
|---|---|
| `portrait.jpg` | Retrato con fondo neutro, vertical 4:5 (puede ser la foto de LinkedIn) |
| `bench.jpg` | Tú en el banco de trabajo, soldando o midiendo, 4:3 |

## Otros pendientes en `src/data/site.js`

- `linkedin`: tu URL real de LinkedIn (mientras esté vacía, el enlace no aparece).
- `public/CV_Pedro_Villalobos_EN.pdf`: el CV en inglés (el de español ya está).
