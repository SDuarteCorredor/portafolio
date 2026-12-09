# Trabajar dentro de Premiere Pro 2026

Aplicación: `com.adobe.PremierePro.26`. Interfaz en inglés, decimales con coma. Las posiciones de los paneles cambian: captura antes de hacer clic, no uses coordenadas guardadas.

## Qué necesita la pantalla
- En segundo plano: File > Import del XML, abrir secuencia, guardar.
- Pantalla completa: arrastrar a la línea de tiempo, estilos de texto y Lumetri. Pide el control, agrupa acciones y suéltalo al terminar.
- Pausa antes los procesos pesados propios (transcripción, separación de audio) y reanúdalos después.

## Proyecto nuevo
Crear el `.prproj` en Documentos, importar las carpetas 02 a 05 con Cmd+I (entran como bins), guardar, cerrar todos los proyectos y moverlo a `01_PROYECTO`.

Google Fotos a veces entrega VP9 dentro de un `.MOV` (`ffprobe` lo muestra). Conviértelo a H.264, CRF 15, mismo fps y audio copiado antes de importarlo.

## Montar
1. File > Import del XML de `montar.py` y abrir la secuencia.
2. Para probar otro estilo, duplica la secuencia (`_texto-B`, `_texto-C`). Nunca pises una versión que ya se mostró.
3. Versión nueva con la misma duración: copia de la anterior la capa de ajuste (destino V2) y todos los subtítulos, y pégalos en el segundo 0. Conservan color, tiempos y estilo.
4. Si la persona tocó el proyecto, léelo antes de seguir: sus cambios mandan.

## Color
Capa de ajuste en V2 sobre toda la secuencia, con Lumetri Color. Selecciona la capa antes de editar, o el efecto cae en un clip suelto. Método en `color.md`.
- El gotero de Hue vs Sat crea tres puntos: baja el del centro, los otros dos cierran el rango.
- La curva RGB no aceptó puntos por clic automático. Usa los controles de Corrección básica o las ruedas.
- El botón `fx` de Lumetri apaga todo el efecto para comparar.
- Si ocultas la pista de subtítulos para medir, vuelve a mostrarla antes de guardar.

## Subtítulos
1. Importa el SRT y arrástralo sobre la secuencia, con "Timeline start".
2. Aplica el estilo de pista "Helvetica ancho". En un proyecto nuevo no aparece hasta importarlo: Cmd+I y elige el `.prtextstyle` en `~/Documents/Adobe/Common/Assets/Text Styles/`. Si el archivo no está ahí, copia `assets/Helvetica ancho.prtextstyle` a `~/Documents/Adobe/Common/Assets/Text Styles/`.
3. Valores: Helvetica Neue Regular 62 en una secuencia 1440 x 1080, blanco, tracking -25, justificado, sombra suave (70 %, difuminado 40).
4. El justificado reparte las palabras a lo ancho. Frases de 3 a 5 palabras; una palabra sola se abre letra por letra, así que únela a la frase vecina.

## Exportar
Enfoca la pestaña de la secuencia, Cmd+M, carpeta `08_EXPORTS/FINALES`, preset de exportación para reels (H.264, software, VBR 2 pasadas, 10/14 Mbps), Captions en "Burn Captions Into Video" y **Send to Media Encoder**, no Export. En Media Encoder, iniciar la cola. La primera vez macOS puede mostrar un aviso que solo la persona puede responder.

Media Encoder guarda una copia del proyecto al enviarlo: si cambias algo después, quita el trabajo de la cola y reenvíalo.

Cambiar una foto ya montada: selecciónala en el panel Project y Clip > Replace Footage. Si la nueva mide distinto, corrige la escala y borra los fotogramas clave sobrantes en Properties. Comprueba el primer y el último cuadro.

## Cerrar
Cmd+S y comprueba que el título ya no diga "Edited". Muestra una captura de plano abierto, cerrado y cierre. El MP4 final se exporta solo cuando se aprueba la edición.
