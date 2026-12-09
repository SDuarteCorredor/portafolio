---
name: reporte-meta-ads
description: Analiza campañas de Meta Ads (Facebook e Instagram) a partir de un export de Ads Manager y entrega un reporte con resumen, métricas, análisis por campaña, conjunto y anuncio, hipótesis y recomendaciones. Úsala cuando suban un CSV o XLSX de Ads Manager o pidan "reporte de Meta", "análisis de la campaña", "auditar la pauta", o hablen de CPM, CPC, CTR, CPA, ROAS o frecuencia.
---

# Reporte de Meta Ads

Lee un export de Ads Manager y explica, en lenguaje de negocio, qué está funcionando, qué no y qué cambiar primero.

## Qué pedir
- El export en CSV o XLSX, con desglose por campaña, conjunto y anuncio, y el periodo.
- El objetivo real de la campaña (ventas, leads, mensajes, alcance) y, si existe, la meta: CPA o ROAS que la hace rentable.
- Si hay un periodo anterior para comparar, también.

Cómo exportar: Ads Manager → elige el nivel (anuncios) → Informes → Exportar datos de la tabla → CSV. Incluye las columnas de la lista de abajo.

## Métricas que se calculan siempre
| Métrica | Fórmula | Para qué |
|---|---|---|
| CPM | gasto / impresiones × 1000 | Costo de llegar a la gente |
| CTR (enlace) | clics en el enlace / impresiones | Si el anuncio detiene el scroll |
| CPC (enlace) | gasto / clics en el enlace | Costo del tráfico |
| Tasa de conversión | resultados / clics en el enlace | Si la página o el producto convierten |
| CPA | gasto / resultados | Costo de cada resultado |
| ROAS | valor de compras / gasto | Retorno, si hay valor de conversión |
| Frecuencia | impresiones / alcance | Desgaste del público |

Calcula tú los valores a partir de las columnas crudas y compáralos con los que trae el export; si no cuadran, dilo.

## Cómo analizar
1. **De arriba hacia abajo**: cuenta → campaña → conjunto → anuncio. Un mal CPA de campaña puede venir de un solo anuncio.
2. **Lee el embudo**: CPM alto es público o competencia; CTR bajo es creatividad; CTR bueno con conversión baja es la página, la oferta o el seguimiento.
3. **Volumen antes que conclusiones**: no declares ganador a nada con menos de unos 50 clics o 10 resultados. Márcalo como "sin datos suficientes".
4. **Frecuencia**: por encima de 3 en prospección y con CTR cayendo suele ser desgaste creativo.
5. **Hipótesis antes que recomendaciones**: cada recomendación sale de una hipótesis escrita ("el CTR del anuncio B es la mitad porque el gancho tarda 4 segundos").
6. No uses benchmarks de industria inventados. Si comparas, que sea contra el propio periodo anterior o contra la meta que dieron.

## Qué entregar
1. **Resumen ejecutivo** en 5 líneas: gasto, resultados, CPA o ROAS frente a la meta, lo mejor, lo peor.
2. **Tabla de métricas** por campaña y por anuncio, ordenada por gasto.
3. **Hallazgos** con el dato que los sostiene.
4. **Hipótesis y recomendaciones**, priorizadas: qué pausar, qué escalar (subidas de 20 a 30 % del presupuesto) y qué probar.
5. **Próxima prueba**: una sola variable, con cómo se sabrá si funcionó.

Guarda el reporte en Markdown y, si lo piden, la tabla en CSV. No compartas datos de la cuenta fuera del proyecto.
