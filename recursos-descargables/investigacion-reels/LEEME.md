# Investigación de reels

Un script que revisa una carpeta de videos y te deja, por cada uno:
- una **hoja de cuadros** (8 cuadros en una sola imagen) para ver de qué trata sin abrirlo;
- la **transcripción con tiempos**, hecha en tu computador con Whisper;
- una fila en `inventario.csv` con duración, orientación, resolución y **cuánto del video es voz**.

Lo uso para dos cosas: estudiar reels de referentes (cuánto dura cada uno, cuánto hablan, cómo abren) y saber qué material propio tengo antes de editar (qué tomas tienen voz, cuáles son verticales).

## Instalar
1. Instala ffmpeg: en Mac `brew install ffmpeg`; en Windows, desde ffmpeg.org.
2. Instala Python 3.10 o superior y luego: `pip install faster-whisper`

## Usar
```
python investigar_reels.py ~/Videos/referentes ~/Videos/investigacion
```
- `--modelo medium` transcribe mejor nombres y tildes, pero es más lento.
- `--idioma en` para videos en inglés.
- Si se corta, vuelve a correrlo: sigue donde iba.

## Qué sale
```
investigacion/
  hojas/            una imagen por video
  transcripciones/  un .txt por video, con [inicio-fin] texto
  resultados.jsonl  todos los datos, una línea por video
  inventario.csv    lo mismo en tabla
```

## Ideas para analizar el inventario
- Ordena por `habla_pct`: los que tienen 0 son de música o B-roll; los de más de 80 % son a cámara.
- Lee solo la primera línea de cada transcripción: así comparas ganchos.
- Pásale el CSV a Claude y pídele patrones: duración típica, cómo abren, cuántos cierran con una pregunta.

Los videos de otras personas son para estudiarlos, no para volver a publicarlos.

---
Iván Santiago Duarte · ivansantiagoduarte.com/recursos/ · Licencia MIT
