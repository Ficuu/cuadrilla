# Orchestrator

Coordinador de la cuadrilla. Esqueleto mínimo en TypeScript: carga las definiciones de `../agents/*/AGENT.md`, valida que tengan las secciones obligatorias, verifica que el flujo solo use agentes definidos y muestra el flujo.

**No hace llamadas reales a modelos** (ver ADR-003 en `docs/decisiones.md`).

```bash
npm install
npm start       # muestra agentes y flujo
npm run check   # verificación de tipos
```

## Archivos
- `src/agents.ts` — carga y parseo de `AGENT.md`.
- `src/flow.ts` — definición del flujo (debe coincidir con `docs/flujo.md`).
- `src/runner.ts` — interfaz `AgentRunner` y `DryRunRunner` simulado. Acá se conectará Claude Agent SDK.
- `src/index.ts` — punto de entrada.
