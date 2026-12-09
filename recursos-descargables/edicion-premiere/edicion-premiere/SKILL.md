---
name: edicion-premiere
description: Edita videos hablados (reels, videos a cámara) en Premiere Pro, de la toma cruda a una secuencia editable - transcripción, cortes, encuadres con zoom, voz limpia, color con Lumetri, subtítulos y exportación. Úsala cuando pidan editar, cortar, montar, corregir color, subtitular o exportar un video en Premiere, abrir o ajustar un .prproj, o analizar un video de referencia para copiar su ritmo de edición.
---

# Edición de video en Premiere

El resultado es una **secuencia montada dentro del proyecto de Premiere** que la persona pueda abrir y ajustar a mano. Un MP4 solo sirve de vista previa: si los cortes, el color o el texto quedan quemados en un archivo, pierde la herramienta que pidió.

## Antes de empezar
1. Lee `references/guia-de-edicion.md`. Las reglas marcadas `[S]` son decisiones de la persona; las `[P]` son propuestas y no se presentan como aprobadas. Si la guía todavía no tiene reglas `[S]`, pregunta lo básico (formato, estilo de subtítulos, color) y anótalo.
2. Ubica la carpeta del proyecto. Funciona mejor con la estructura de la plantilla de proyecto de Premiere (01_PROYECTO, 02_A-ROLL, 03_B-ROLL, 04_AUDIO...). Los recursos reutilizables (LUTs, efectos, tipografías) viven una sola vez en una carpeta de biblioteca con un `CATALOGO.txt`.
3. Si ya hay una secuencia, mírala antes de tocarla. Lo que la persona cambió a mano se respeta.

## Requisitos
ffmpeg, Python 3 con `faster-whisper` (transcripción), `numpy` y `librosa` (análisis), `demucs` (separar la voz, opcional) y Premiere Pro. `ocr.swift` solo corre en macOS.

## Flujo
| Paso | Qué hacer | Leer |
|---|---|---|
| 1. Tomas | Ver cuadros, transcribir con tiempos (`scripts/transcribir.py`), elegir la toma y la idea | guía, 3 |
| 2. Corte | Escribir `plan.json` y correr `scripts/montar.py` con vista previa | `references/montaje.md` |
| 3. Montaje | Importar el XML en Premiere | `references/premiere.md` |
| 4. Color | Medir (`scripts/medir_color.py`), corregir, equilibrar; LUT solo si ayuda | `references/color.md` |
| 5. Subtítulos | Importar el SRT y aplicar el estilo de `assets/` | `references/premiere.md` |
| 6. Sonido | Efectos con `scripts/sfx_xml.py`, solo donde ilustran algo | guía |
| 7. Revisión | Lista final de la guía, guardar, mostrar capturas | guía |
| 8. Exportar | Solo con la edición aprobada, a `08_EXPORTS/FINALES` | `references/premiere.md` |

El color va antes que el texto: el blanco del subtítulo altera los medidores. Si solo piden un cambio puntual, ve a ese paso; no rehagas lo demás.

Para estudiar un video de referencia: `scripts/analizar.py` mide duración de planos, cortes, volumen de voz y fondo, y `ocr.swift` lee el texto en pantalla.

## Errores comunes
- **Subtitular sin corregir el color.** Los subtítulos blancos engañan la medición.
- **LUT sobre una imagen ya corregida sin volver a medir.** Puede teñir otra vez paredes y ropa blanca. Mide después del LUT, no solo antes.
- **Tomar una respuesta corta como aprobación.** Si no está claro, pregunta, y anota como aprobado solo lo que se dijo.
- **Elegir la letra o el color por costumbre.** Están en la guía; si no, se pregunta.

## Límites
- No borrar, mover ni renombrar archivos de un proyecto con `.prproj`: Premiere pierde el enlace. Solo agregar.
- No sobrescribir versiones; crear otra (`tema_v2`).
- No inventar frases ni experiencias de la persona. Si falta una imagen, se pide.
- Imágenes de apoyo solo con licencia que permita el uso (por ejemplo Unsplash con licencia gratuita, nunca Unsplash+). Anota fuente y autor en `CATALOGO.txt`.

## Después de cada video
Lo aprendido sirve si queda escrito:
1. Aprobación o rechazo: cambia la regla en `references/guia-de-edicion.md`, con fecha, y márcala `[S]`.
2. Caso de color útil: agrégalo a `references/color.md` con lo que falló y lo que funcionó.
3. Recurso usado: anótalo en `CATALOGO.txt` con su licencia.
