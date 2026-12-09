LO APRENDIDO DE COLOR
Fuente: "El Único Tutorial de Colorización que vas a Necesitar", AlwaysJoan (1 h 11 min, DaVinci Resolve).
https://www.youtube.com/watch?v=naJlbJ2XVss   Estudiado el 8 dic 2026. Traducido a Premiere (Lumetri).

ORDEN
1. Corregir no es dar estilo. Primero que se vea normal; después el look.
2. Orden: ruido, balance de blancos, exposición, saturación, contraste, piel, LUT, luces, máscaras, viñeta.
   (En el clip Rec.709 él hace contraste y luego saturación; más adelante recomienda saturación antes, porque el contraste también satura.)
3. Un ajuste por paso, para poder apagarlo y compararlo.

BALANCE Y LUZ
4. Si domina un color, empujar toda la imagen hacia el contrario, poco a poco.
5. La mayor parte de la imagen en la mitad del medidor, sin pegarse arriba ni abajo.
6. Negros pegados al suelo = textura perdida. Levantarlos un poco, sin dejarlos lavados.
7. Los medios son donde vive la piel: cambios pequeños se notan mucho.
8. Contraste con curva en S suave o con pivote, no a lo bruto.

COLOR
9. Saturación color por color (Hue vs Sat), no con el control general.
10. Quitar color en sombras y blancos (Luma vs Sat): evita negros teñidos y blancos pintados.
11. Piel sobre la línea de piel del vectorscopio. Muy roja = quemada; muy amarilla = enferma.

LUT
12. Va al final, sobre una imagen ya corregida. Multiplica los errores que encuentre.
13. Casi nunca al 100 %. Ninguno sirve para todos los clips.
14. Cada LUT espera un espacio de color. Uno hecho para log se ve mal en Rec.709.

MIRADA
15. Máscaras: más luz del lado de donde viene la luz, menos del otro. Guían el ojo.
16. Viñeta, brillo, halation y grano: si se notan, sobran.
17. Textura con detalle de medios antes que con enfoque.
18. Ruido: quitarlo al principio y, si hace falta, añadir grano fino al final.
19. Una o dos imágenes de referencia al lado. Descansar la vista y revisar al día siguiente.

GRABAR Y EXPORTAR
20. Log guarda más luces y sombras, pero hay que convertirlo. No arregla una mala exposición.
21. Guardar el color como preset para la misma escena y ajustar solo blancos y exposición.
22. Exportar en Rec.709, mismos fps de la secuencia. Él usa H.264, 1080p y unos 80.000 kbps.
23. Revisar el archivo final en el celular, que es donde se va a ver.

CÓMO HACERLO EN PREMIERE
DaVinci separa el trabajo en nodos. En Premiere, cada paso es una sección de Lumetri en la capa de ajuste.
- Balance, exposición: Corrección básica.
- Saturación por color: Curvas > Hue vs Sat. Saturación por luz: Curvas > Luma vs Sat.
- Tono de piel: Curvas > Hue vs Hue. Aislar un color: HSL secundario.
- Lift, gamma, gain: ruedas de sombras, medios y luces.
- Máscara con seguimiento: máscara dentro de un efecto Lumetri aparte.
- Powergrade: preset de Lumetri.

RECETA DE TRABAJO
1. Ocultar los subtítulos: el blanco del texto engaña a los medidores.
2. Medir pared, ropa blanca, negro, frente y mejilla con medir_color.py, en el archivo original.
   Un blanco neutro tiene R, G y B casi iguales. La piel cae cerca de 120-123° (línea de piel).
3. Corregir blancos y exposición. No mover la piel si ya está en su línea.
4. Si una pared tiene otra luz, bajar solo ese color en Hue vs Sat. El naranja de la pared y la piel
   son vecinos: cerrar el rango hacia el rojo para no apagar la cara.
5. Quitar color en sombras y blancos con Luma vs Sat.
6. Probar el LUT al final y volver a medir. Si la ropa blanca deja de ser neutra, bajarlo o quitarlo.
7. Revisar plano abierto, cerrado y cierre. Comparar con fx apagado y encendido.

