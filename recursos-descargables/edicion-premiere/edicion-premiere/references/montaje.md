# Del corte a Premiere con montar.py

`scripts/montar.py plan.json [previa.mp4]` crea tres archivos dentro del proyecto y, si se pide, una vista previa:
- `01_PROYECTO/<nombre>.xml`: secuencia con cortes, encuadres, marcadores y audio original desactivado debajo de la voz limpia.
- `01_PROYECTO/<nombre>.srt`: subtítulos.
- `04_AUDIO/03_VOZ/<nombre>_voz-limpia.wav`: voz con ruido reducido, a -14 LUFS medidos solo en lo que se usa.

No toca originales ni sobrescribe. Para otra versión, cambia `nombre` (`tema_v2_4x3`).

## plan.json
```json
{
  "proyecto": "~/ruta/AAAA-MM-DD_tema",
  "video": "02_A-ROLL/CAM-A/toma.MOV",
  "nombre": "tema_v1_4x3",
  "fps": 30, "ancho": 1440, "alto": 1080,
  "ojos": [905, 205],
  "clips": [
    {"nombre": "gancho abierto", "in": 26.767, "out": 28.4, "escala": 100, "destino": [680, 205], "marca": "GANCHO"},
    {"nombre": "gancho cerrado", "in": 28.4, "out": 31.9, "escala": 134, "destino": [700, 275]}
  ],
  "subtitulos": [[26.767, 27.96, "imagina llamarte a ti mismo"], [27.96, 28.4, "educado"]]
}
```
- `in`, `out` y los tiempos de los subtítulos son segundos **de la toma original**; el script los pasa a la secuencia.
- `ojos`: dónde están los ojos en la toma, en píxeles. `destino`: dónde deben quedar en la secuencia. El script evita bordes vacíos.
- `escala`: 100 es tamaño original. Una toma 1080p en una secuencia 1440 x 1080 pierde nitidez al acercarse mucho.
- El primer subtítulo debe empezar igual que el primer clip: así el SRT arranca en 00:00:00,000 y Premiere no lo desfasa.

## Cámara animada
En vez de `escala` y `destino`, un clip acepta `camara`: lista de `[segundo del clip, escala, destino, curva]`.
```json
"camara": [[0, 122, [700, 260]], [2.4, 126, [700, 266], "lineal"], [3.3, 100, [680, 203]]]
```
- Curvas: `suave` (por defecto), `acelera`, `frena`, `lineal`. Se escriben con hasta 8 fotogramas clave por tramo, que Premiere lee bien y se pueden mover a mano.
- Zoom que atraviesa un corte: el clip A termina con `acelera`, el B empieza en la misma escala y destino y sigue con `frena`. Mide los `ojos` de cada clip en el cuadro del corte; ese dato es lo que lo vuelve invisible.
- `fundir` (cuadros) agrega una disolvencia con el clip siguiente. Entre dos tomas de la misma persona se ve doble: evítala.

## Imágenes de apoyo
```json
"apoyos": [
  {"nombre": "camarero", "archivo": "05_FOTOS-Y-GRAFICOS/UNSPLASH/lado_camarero_tono.jpg", "inicio": 3.3, "fin": 6.75, "ancho": 270, "centro": [185, 262], "pista": 4},
  {"nombre": "biblioteca", "tipo": "completo", "archivo": "05_FOTOS-Y-GRAFICOS/UNSPLASH/full_biblioteca_tono.jpg", "inicio": 8.75, "fin": 10.1, "foco": [0.5, 0.5], "pista": 3}
]
```
- `inicio` y `fin` son segundos **de la secuencia**, no de la toma. Ponlos en la palabra exacta.
- Las que coinciden en el tiempo van en pistas distintas. V2 queda libre para la capa de color.
- Tamaño: completas, 2000 px o más de ancho; laterales, el doble de lo que ocupan.
- Unsplash: filtro de licencia gratuita, nunca Unsplash+. Anota enlace y autor en `CATALOGO.txt`. Guarda el original y trabaja sobre la copia `_tono`.

- Completas: `foco` es el punto de la foto que queda centrado en x; `fuerza` regula el zoom (1 por defecto). `entrada` y `salida` en cuadros; 0 es corte seco.
- Laterales: `fijo: 1` las deja quietas.
- Color: `igualar_foto.py video.mp4 "t1,t2" foto.jpg salida.jpg` iguala negros, blancos y saturación con el video ya corregido.
- Si arrastras una captura de pantalla, queda apuntando a una carpeta temporal y se pierde: cópiala a `05_FOTOS-Y-GRAFICOS` enseguida y comprueba su licencia.

## Versión 9:16 desde una toma horizontal 1080p
Escala mínima 178 %. Comprime los zooms del plan 4:3 (`178 + (escala - 100) * 0,62`), rehaz `foco` de cada foto y achica las laterales para que no toquen el pelo. En Premiere: capa de ajuste con Clip > Video Options > Fill frame, y subtítulos en Y -275 (sobre el 20 % inferior).

## Reusar la voz
`"voz": "04_AUDIO/03_VOZ/archivo.wav"` usa una voz limpia que ya existe. `voz_db` (+3 por defecto) compensa lo que Premiere baja: con eso la exportación midió -14,0 LUFS y pico -1,7.
Receta de voz que funcionó: 85 % voz separada con demucs + 15 % audio original, pasa altos 85 Hz, -2,5 dB en 280 Hz, +3,5 dB en 3,4 kHz, +2 dB desde 9 kHz, de-esser ligero, compresor 3:1 y limitador. Sin `subtitulos` no se crea SRT.

## Límites
- Una sola toma de video por plan; los apoyos son imágenes fijas. El B-roll en video se agrega en Premiere.
- La vista previa no lleva color ni subtítulos. Para juzgar el resultado, exporta una prueba desde Premiere.
- El iPhone graba con fps variable (por ejemplo 30,004). Revisa la sincronía de labios al final de la secuencia.

## Antes del plan
1. Transcribe con tiempos por palabra (`faster-whisper`, modelo medium) y corrige escuchando: el texto automático falla en nombres y tildes.
2. Elige la toma y los cortes por sentido. Deja 2 o 3 cuadros a cada lado de la palabra.
3. Saca cuadros de cada corte y comprueba ojos abiertos, boca y encuadre.
