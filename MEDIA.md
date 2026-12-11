# Imágenes y videos pendientes

El sitio muestra un recuadro con la descripción de cada imagen mientras el archivo no exista.
Para reemplazarlo solo copia el archivo **con el nombre exacto** en la carpeta indicada. No hay que tocar código.

Recomendaciones: fotos horizontales de mínimo 1600 px de ancho, JPG o WebP de menos de 400 KB, mismo fondo oscuro en todas.

## `public/media/minisumo-rc/` ✅ listo

Ya están todas las fotos, el video y las 4 capas. Archivos que generé a partir de los tuyos (los originales quedaron intactos):
`pcb-3d-clean.png` (render sin fondo), `schematic-clean.png` (sin la barra de Altium), `combat-web.mp4` (video recortado y comprimido, 1 MB) y `combat-poster.jpg`.
Falta solo `schematic.pdf`, si quieres mostrar el botón del esquemático (luego pon `schematicPdf: 'schematic.pdf'` en `src/data/projects.js`).

**Encuadre de fotos:** cada foto tiene un campo `pos` (por ejemplo `'50% 40%'`) en `src/data/projects.js`. Si una foto queda mal recortada, sube o baja el segundo número.

## `public/media/line-follower/` ✅ con lo disponible

Foto (`robot-web.jpg`, versión reducida de `robot.jpeg`) y video (`race-web.mp4`, comprimido de `video.mp4`).
Sin archivos de PCB, la página muestra la foto en lugar del explorador (`board: false`). Si consigues el render y las capas,
quita esa línea y agrega `layers` como en el minisumo RC.

## `public/media/venaguia/` ✅ listo

Render sin fondo (`pcb-3d-clean.png`), foto del prototipo, render de la carcasa, esquemático y las 2 capas.
Falta solo el enlace del periódico en `links.press`.

## (referencia anterior) `public/media/line-follower/`

| Archivo | Qué es | Dónde aparece |
|---|---|---|
| `cover.jpg` | Robot completo, vista 3/4 (minisumo) o en la pista desde arriba (velocista). Proporción 16:11 | Tarjeta del carrusel |
| `pcb-3d.png` | Render 3D de la PCB desde Altium, fondo transparente, 16:9 | Portada del proyecto |
| `pcb-assembled.jpg` | PCB ensamblada, vista superior, 4:3 | Galería |
| `controller.jpg` (minisumo) / `sensor-array.jpg` (velocista) | Robot con el control de PlayStation / detalle de la regleta, 4:3 | Galería |
| `schematic.png` | Hoja principal del esquemático, 4:3 | Galería |
| `podium.jpg` | Podio, trofeo o certificado, 4:3 | Galería |
| `schematic.pdf` | Esquemático completo | Botón "Esquemático (PDF)" |
| `layer-top.png`, `layer-bottom.png`, `layer-silk.png` | Capas exportadas de Altium con el **mismo tamaño y encuadre**, proporción 16:10, fondo transparente | Explorador de PCB |

**Video:** súbelo a YouTube como "no listado" y pega el ID en `src/data/projects.js`, campo `youtube` del robot
(el ID es lo que va después de `watch?v=` en la URL).

## `public/media/venaguia/` (proyecto de grado)

| Archivo | Qué es | Dónde aparece |
|---|---|---|
| `cover.jpg` | Dispositivo anclado a la jeringa, 16:11 | Tarjeta del carrusel |
| `pcb-3d.png` | Render 3D de la PCB, fondo transparente, 16:9 | Portada del proyecto |
| `prototype.jpg` | Prototipo completo con ambos dispositivos, 16:9 | Espacio grande de la galería (en lugar del video) |
| `pcb-assembled.jpg` | PCB ensamblada, 4:3 | Galería |
| `led-indicator.jpg` | Indicación LED de ángulo encendida, 4:3 | Galería |
| `enclosure.jpg` | Foto o render de la carcasa, 4:3 | Galería |
| `ir-prototype.jpg` | Prototipo infrarrojo de detección de venas, 4:3 | Galería |
| `schematic.pdf`, `layer-top.png`, `layer-bottom.png`, `layer-silk.png` | Igual que en los robots | Botón PDF y explorador de PCB |

**Publicación del periódico:** pega la URL en `src/data/projects.js`, campo `links.press` de VenaGuía. El botón "Leer la publicación" aparece solo cuando hay URL.

**Explorador de PCB:** cuando subas las capas reales, ajusta las posiciones `x` / `y` (en %) de los puntos numerados en `hotspots`, dentro de `src/data/projects.js`.

## `public/media/profile/`

| Archivo | Qué es |
|---|---|
| `portrait.jpg` | Retrato con fondo neutro, vertical 4:5 (puede ser la foto de LinkedIn) |
| `bench.jpg` | Tú en el banco de trabajo, soldando o midiendo, 4:3 |

## Otros pendientes en `src/data/site.js`

- `linkedin`: tu URL real de LinkedIn (mientras esté vacía, el enlace no aparece).
- `public/CV_Pedro_Villalobos_EN.pdf`: el CV en inglés (el de español ya está).
