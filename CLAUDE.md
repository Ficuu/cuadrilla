# CLAUDE.md

## Qué es este repo
El marco de trabajo de una cuadrilla de agentes de IA para desarrollar proyectos web para clientes: definiciones de agentes, flujo, plantillas, registro de decisiones, conocimiento reutilizable y el orchestrator (coordinador). Los proyectos de clientes **no** viven acá: cada uno tiene su propio repositorio.

## Qué leer primero
1. `docs/flujo.md` — el flujo de punta a punta y los puntos de control humanos.
2. `docs/decisiones.md` — decisiones de arquitectura vigentes.
3. `agents/*/AGENT.md` — rol, responsabilidades, entradas, salidas, herramientas y límites de cada agente.
4. `docs/plantillas/` — plantillas de documentos (especificación, etc.).

## Reglas generales
- Nunca agregar datos de clientes, credenciales ni valores reales de configuración a este repo.
- Todo documento generado es **BORRADOR** hasta aprobación humana.
- Las decisiones de arquitectura se registran en `docs/decisiones.md`.
- Las lecciones reutilizables se registran en `docs/conocimiento/`.

## Convenciones
- Idioma: español para documentación y mensajes de commit; identificadores de código en inglés.
- Mensajes de commit claros, en imperativo.
- Cada `AGENT.md` mantiene las secciones exactas: Rol, Responsabilidades, Entradas, Salidas, Herramientas permitidas, Límites (lo que NO hace). El orchestrator las parsea; si se cambia el formato, actualizar `orchestrator/src/agents.ts`.
- Si se agrega o renombra un agente, actualizar también `orchestrator/src/flow.ts`, `docs/flujo.md` y el README.

## Orchestrator
```bash
cd orchestrator && npm install
npm start       # carga agents/ y muestra el flujo
npm run check   # verificación de tipos
```
Todavía no hace llamadas reales a modelos (ver ADR-003).
