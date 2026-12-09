---
name: flujos-n8n-redes
description: Diseña y construye workflows de n8n para automatizar tareas de redes sociales y marketing (publicación programada desde un Sheet o Airtable, avisos de comentarios o menciones, reportes semanales automáticos, leads de formularios a un CRM). Úsala cuando pidan "automatizar con n8n", "workflow para Instagram, Facebook o LinkedIn", "auto publicar" o "que me llegue un reporte cada semana". Entrega el JSON importable y una explicación de cada nodo sin tecnicismos.
---

# Flujos de n8n para redes

Arma automatizaciones que alguien sin experiencia técnica pueda importar, entender y mantener.

## Antes de construir
1. Describe el flujo en una frase: "cuando pase X, haz Y y avísame en Z". Si no cabe en una frase, son dos flujos.
2. Confirma qué herramientas tiene la persona y si usa n8n en la nube o instalado. No supongas cuentas ni planes de pago.
3. Revisa los límites de cada API antes de prometer: la publicación en Instagram necesita una cuenta profesional conectada a una página de Facebook y la Graph API; LinkedIn pide una app aprobada; algunas cosas solo se pueden hacer con una herramienta intermedia. Si algo no se puede, dilo y propone la alternativa.

## Reglas de construcción
- **Disparador claro**: Schedule Trigger, Webhook o el disparador de la app. Uno por flujo.
- **Validar la entrada**: un nodo IF o Code que descarte filas vacías, fechas pasadas o datos incompletos antes de llamar a cualquier API.
- **Credenciales**: nunca escribas una clave en el JSON. Usa las credenciales de n8n y deja el nombre que debe tener cada una.
- **Errores**: siempre un Error Trigger en un flujo aparte que avise por correo, Slack o Telegram con el nombre del flujo y el mensaje.
- **Registro**: cada ejecución deja una fila en un Sheet o Airtable con fecha, qué se hizo y el resultado. Así se audita sin abrir n8n.
- **Nombres**: cada nodo con un nombre que diga lo que hace ("Leer publicaciones de hoy"), no "HTTP Request1".
- **Prueba**: incluye datos de ejemplo para correrlo una vez sin publicar nada real (un nodo de "modo prueba" que corta antes de publicar).

## Flujos típicos
| Flujo | Disparador | Pasos |
|---|---|---|
| Publicar desde un calendario | Schedule cada hora | Leer filas con estado "Aprobado" y hora pasada → publicar → marcar "Publicado" con el enlace |
| Aviso de comentarios | Webhook de Meta | Filtrar por palabras clave → avisar al equipo → registrar |
| Reporte semanal | Schedule lunes 8 a. m. | Leer métricas → calcular variación → enviar resumen por correo |
| Leads a CRM | Webhook del formulario | Validar correo → crear o actualizar contacto → avisar al vendedor |

## Qué entregar
1. El archivo `.json` del workflow, listo para Import from File.
2. Un `LEEME.md` con: qué hace, credenciales que hay que crear y con qué nombre, cómo probarlo y cómo activarlo.
3. Una explicación nodo por nodo, en una línea cada uno y sin jerga.
4. La lista de lo que no se pudo automatizar y por qué.
