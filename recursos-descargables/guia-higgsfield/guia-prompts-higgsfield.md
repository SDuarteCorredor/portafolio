# Guía de prompts para fotos y video con IA (Higgsfield, Nano Banana, Kling, Seedance)

Iván Santiago Duarte · ivansantiagoduarte.com/recursos/ · Versión 1, noviembre de 2026
Licencia CC BY 4.0: úsala y adáptala citando la autoría.

Es la guía que uso antes de escribir un prompt de imagen o de video con una persona real (yo o un cliente). Sale de probar en Higgsfield, de la guía oficial de Google para Nano Banana Pro, del blog de Higgsfield y de estudiar a creadores que lo usan bien. Los nombres y planes de los modelos cambian cada pocas semanas: verifica en la web antes de pagar créditos.

---

## 1. Flujo de trabajo

1. **Genera en la web, no por conectores.** En Higgsfield, el modo ilimitado de algunos modelos solo funciona en la web; por API o por el conector de Claude siempre se descuentan créditos.
2. **Descarga todo y ordénalo**, porque el historial de las plataformas se borra:
   ```
   IA-imagen/
     01-referencias/      fotos reales de la persona: rostro/ y cuerpo/ (no se tocan)
     02-generaciones/AAAA-MM-DD_proyecto/   descargas + prompts.md
     03-guias/            esta guía
   ```
   - Nombre de cada archivo: `AAAA-MM-DD_proyecto_modelo_01.png`.
   - En cada carpeta, un `prompts.md` con el modelo, el prompt exacto, las referencias usadas y una nota: sirve o no sirve, y por qué.
3. **Primero la imagen, después el video.** Se fija la luz, el encuadre y la identidad en una foto fija (el "hero frame") y solo después se anima.
4. **Corregir, no regenerar.** Si la imagen está 80 % bien, pide el cambio puntual ("igual, pero la luz a contraluz cálido"). Volver a generar desde cero es lo que se come los créditos.

## 2. Qué modelo para qué

| Uso | Modelo | Por qué |
|---|---|---|
| Fotos de una persona real con identidad fiel | Nano Banana Pro | Hasta 14 referencias (6 de alta fidelidad); el mejor para fijar identidad y editar |
| Borradores y variaciones rápidas | Nano Banana 2 | Rápido, 4K, admite máscara |
| Look editorial o de moda "real" | Soul 2.0 (+ Soul ID) | Modelo propio de Higgsfield con gusto de foto de moda |
| Editar por instrucción, cambiar fondo u objetos | Seedream 5.0, FLUX.2 | Edición precisa |
| Hoja de personaje y retratos cuando Nano Banana Pro no está en ilimitado | Seedream 4.5 | 4K, muchas referencias, sigue bien layouts complejos |
| Video con una cara | Kling 3.0, Seedance 2.x | Kling: movimiento cinematográfico. Seedance: referencias de imagen, video y audio |
| Video con control de cámara | Cinema Studio | Lente, luz y movimiento como parámetros |
| Cambiar ángulo, luz o lugar de un video grabado | Genjutsu | De una cámara fija a varios planos |

**Soul ID** (personaje entrenado): cuesta unos 25 créditos y tarda de 3 a 5 minutos. Después se llama con `@` dentro del prompt. Es la forma más estable de tener a la misma persona en todo.

## 3. Fotos de referencia

- 15 a 25 fotos variadas valen más que 60 casi iguales. Mínimo 960 px.
- Ángulos: frente, 3/4 a cada lado, perfil, un poco desde arriba y desde abajo, medio cuerpo y cuerpo entero.
- Gestos: neutral y unas pocas sonrisas. Nada extremo.
- Luz pareja en todo el set. Sin gafas, gorras ni sombras duras en la cara.
- Mismo pelo y misma ropa en todo el set, para que el modelo no mezcle.
- Descarta fondos cargados, gestos exagerados y fotos repetidas.

### Por qué fondo gris
- **Gris neutro (18 a 30 %)**: no tiñe la piel, el pelo ni la ropa. El modelo lee la luz real de la cara y después puedes poner a la persona en cualquier escena.
- **Verde o azul**: rebotan sobre la piel y el borde del pelo. La IA aprende ese tinte como parte de la identidad.
- **Blanco**: quema las altas luces.
- **Negro**: se pierde el contorno del pelo oscuro.

## 4. Bloque de identidad

Se escribe una vez por persona, en inglés, y se pega en cada prompt. Plantilla:
```
IDENTITY: Keep his/her face exactly: [edad aproximada], [complexión], [forma de cara], [cejas], [ojos], [nariz], [labios], [tono de piel], [marcas o lunares], [accesorios fijos]. Hair: [color, textura, largo, corte; di también lo que NO es, ej. "NOT a mullet"]. [Reglas de vestuario fijas, ej. "arms always covered by long sleeves"]. Do not beautify, slim, symmetrize or lighten the skin. Real skin: visible pores, natural imperfections, flyaway hairs.
```
Lo que el modelo exagera, se niega explícitamente. Si una versión del bloque produce un rasgo que no es, corrige el bloque y anota la fecha.

## 5. Hoja de personaje (antes de cualquier proyecto)

Se genera una vez y se adjunta a todo lo demás.
```
Use the attached photos as the strict identity reference for one real person (same face, bone structure, skin tone, marks, hair). Create a professional character reference sheet on a seamless neutral mid-grey studio background (18% grey). Left half: full-body turnaround — front, 3/4, side profile, back — same height, same outfit, arms relaxed. Upper right: six head studies — front, 3/4 left, 3/4 right, left profile, slightly from above, slightly from below — neutral expression. Lower right: four expression close-ups — neutral, soft smile, laughing, serious — plus detail crops of hair texture, eyes and hands. Flat, even soft-box lighting from the front with gentle fill, no dramatic shadows, no colour cast, natural skin texture with visible pores, no retouching, no beautification. Consistent scale and alignment across panels. No text, no labels, no watermark. 16:9.
```
Si sale un rasgo distinto, se corrige sobre esa misma imagen: "keep everything, fix the nose to match Image 1".

## 6. Anatomía de un prompt de foto

En frases naturales en inglés, no en lista de palabras sueltas. En este orden:
1. **Referencias y rol**: "Image 1–6: identity of the man. Image 7: lighting reference. Image 8: location."
2. **Bloqueo de identidad**: "Keep the person's facial features exactly the same as Image 1."
3. **Sujeto y acción**, con un verbo concreto.
4. **Encuadre y ángulo**: plano, altura de cámara, distancia.
5. **Óptica**: 24, 35, 50 u 85 mm. 35 mm es documental y cercano; 85 mm es retrato con fondo suave.
6. **Luz**: fuente, dirección, dureza y temperatura. Es lo que más cambia el resultado.
7. **Color y textura**: película o teléfono, grano.
8. **Formato**: 4:5 para carrusel, 1:1 para perfil, 16:9 para web.
9. **Exclusiones**: no text, no logos, no watermark, no extra people, no plastic skin.

Los puntos 6 a 9 son iguales en todo un proyecto: eso hace que las imágenes parezcan de la misma sesión. Los puntos 3 a 5 cambian en cada imagen.

### Contra la piel de plástico
- "natural skin texture, visible pores, fine peach fuzz, slight unevenness, no over-smoothing, no retouching"
- Luz lateral suave e imperfecta. La luz perfectamente pareja delata la IA.
- Para el look "lo tomé yo": "shot on iPhone main camera, 26mm equivalent, handheld, slight noise, candid, unposed".
- Si un detalle sale mal: edita esa zona, no regeneres todo.

## 7. Recetas de luz

| Look | Frase base |
|---|---|
| Ventana lateral | soft window light from frame left, 5000K, gentle falloff, no fill |
| Noche de ciudad | single practical light source, sodium streetlight 2200K, cool blue ambient shadows, crushed blacks |
| Bar | warm tungsten practicals 2700K, teal neon rim light from behind, haze, low-key |
| Hora dorada | low sun backlight, warm rim on hair, lens flare, lifted shadows |
| Retrato de perfil o web | large soft key 45° camera left, subtle fill, mid-grey backdrop, 85mm, f/2.8 |
| Editorial duro | hard single strobe, sharp shadow on wall, high contrast, saturated colour gel |

**Transferencia de luz** (darle a una foto la luz de un referente sin cambiar a la persona):
```
Use the first uploaded image as the base photo and the second uploaded image as the lighting reference. Analyze the lighting in the reference: light direction, number of sources, hardness or softness, contrast, colour temperature, intensity ratios, shadow depth, highlight behaviour and overall exposure. Recreate exactly that lighting on the base photo. Do NOT change the person: strictly preserve identity, face, body, pose, expression, clothing, camera angle, framing and background geometry. Only the lighting may change. Do NOT beautify, do NOT add new light sources, do NOT stylize. Physically realistic, as if both were photographed in the same light.
```

## 8. Tres looks de estudio

**A. Ámbar de película** (perfil, web):
```
Seamless studio backdrop lit by a single spotlight behind the subject, creating a warm amber-to-umber radial gradient that falls off to near-black at the edges. One large soft key light from camera right at 45°, slightly above eye level, no fill. Warm 3200K tones, skin natural and slightly golden. Shot on 35mm film, Kodak Portra 800 look, visible fine grain, lifted blacks, soft contrast, subtle halation. 85mm lens, f/2, eyes sharp.
```
**B. Gel monocromático** (carruseles, portadas; cambia el color por el de tu marca):
```
Monochrome colour-gel studio portrait: one hard key light with a deep [color] gel from camera left, the whole frame tinted, pale backdrop blown slightly, deep shadow on the far side of the face, high contrast. Skin keeps real texture under the coloured light. Fine digital grain. 50mm lens, f/2.8.
```
**C. Estudio visible, cinemático** (banners, portadas de video):
```
Wide cinematic shot inside a dark concrete photo studio. The lighting equipment is visible in frame (a large octagonal softbox overhead, a gridded strip light to the side), casting a pool of light on the subject and a hard shadow on the floor; everything else falls to dark slate blue-grey. Cool desaturated grade, crushed blacks, film grain. 28mm lens, camera at waist height, subject small in the frame.
```

## 9. Poses y planos

- **Retrato**: 3/4 hacia la luz, mentón un poco abajo, mirada a cámara, cerrado a la altura del pecho.
- **Pensativo**: mano en el mentón, mirada fuera de cuadro.
- **Seguridad**: brazos cruzados, plano medio, cámara a la altura del pecho.
- **Distante**: de espaldas o de perfil mirando lejos. No compite con el texto de un carrusel.
- **Cándido**: caminando, mirando a un lado. Es lo que más parece "tomado por alguien".

Secuencia para carrusel o video: plano general (lugar) → plano medio (acción) → primer plano (emoción) → detalle (manos, objeto) → cierre (espalda o paisaje). Cambia de lente entre tomas.

## 10. Video

- **Imagen a video**: no vuelvas a describir la escena. Di solo el movimiento y la cámara: "Animate the provided image, preserve composition, colours and identity. He slowly turns his head toward the window and exhales. Camera: slow push-in. Avoid jitter, bent limbs, flicker, identity drift."
- **Un solo movimiento de cámara por toma** (push-in, pull-out, pan, tracking, orbit, handheld, fija). Mezclar varios desestabiliza la toma.
- Separa el movimiento de la cámara del de la persona. Si alguien camina, tracking a su ritmo.
- Verbos físicos y detalles concretos ("el humo sube", "la tela se mueve"), no "épico" ni "cinematic" a secas.
- 60 a 100 palabras. Si dura más de 5 s, divide por tiempo: [00:00-00:04] ... [00:04-00:08] ...
- Referencias con rol explícito: "@Image1 = character, @Image2 = location, @Video1 = camera movement only".
- Encadenar clips: el último cuadro de uno es el primero del siguiente, máximo 2 o 3 eslabones; después, empieza de nuevo desde un retrato limpio.
- Planea las tomas antes de generar (ángulo, luz, número de tomas): es la forma de ahorrar créditos.

## 11. Cine sin "AI slop"

1. Hoja de personaje sobre gris antes de cualquier escena.
2. Escribe como guion de cine: lente, luz y película en cada toma. Ej.: "35mm anamorphic, golden-hour backlight, Kodak Portra 400 grain".
3. Composición con aire: personas pequeñas en lugares grandes, horizonte bajo, bruma.

## 12. A quién estudiar
- @higgsfield.ai y @higgsfield.soul: lanzamientos y estilos.
- @sega.cut: cine con IA, hojas de personaje en gris, lente + luz + película.
- @withgeorgy: video con teléfono y el prompt de transferencia de luz.
- @futurist__: diseño de luz editorial.
- @billycreative__: edición, ganchos visuales, transiciones.

## 13. Fuentes
- Google, guía de prompts de Nano Banana Pro: https://dev.to/googleai/nano-banana-pro-prompting-guide-strategies-1h9n
- Higgsfield, personajes consistentes (Soul ID): https://higgsfield.ai/blog/keep-ai-character-consistent
- Higgsfield, Cinema Studio: https://higgsfield.ai/blog/cinema-studio-3.0
- Guía de prompts para Seedance 2.0: https://github.com/issastash/AI_Complete_Prompting_Guides
- Colecciones de prompts: https://github.com/ZeroLu/awesome-nanobanana-pro · https://github.com/cmd8/awesome-nano-banana-pro-prompts
