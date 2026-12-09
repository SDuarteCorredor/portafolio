# Cómo instalar esta skill

Una skill es una carpeta con instrucciones (`SKILL.md`) que Claude lee cuando la tarea lo pide. No hay que programar nada.

## En Claude Code
1. Copia la carpeta de la skill (la que tiene el `SKILL.md`) en `~/.claude/skills/`.
2. Abre una sesión nueva. Claude la usa sola cuando pides algo que encaja con su descripción, o puedes llamarla por su nombre con `/nombre-de-la-skill`.

## En la app de Claude (web o escritorio)
1. Ve a **Configuración → Capacidades → Skills** y activa las skills.
2. Sube el `.zip` de la carpeta de la skill (no el zip completo de la descarga, sino la carpeta que tiene el `SKILL.md` comprimida).

## Antes de usarla
- Llena la plantilla de voz de marca (`voz-de-marca.md`) si la skill la pide. Es lo que hace que el resultado suene a tu marca y no a texto genérico.
- Todo lo que la skill entrega es un borrador: revísalo antes de publicarlo.

---
Hecha por Iván Santiago Duarte · https://www.ivansantiagoduarte.com/recursos/
Licencia CC BY 4.0: puedes usarla y adaptarla, también con fines comerciales, citando la autoría.
