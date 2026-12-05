# Cuadrilla

Marco de trabajo de una cuadrilla de agentes de IA que desarrolla proyectos web para clientes.

Este repositorio contiene **cómo trabaja la cuadrilla**: la definición de cada agente, el flujo de trabajo, las plantillas, el registro de decisiones y el coordinador (orchestrator). Además guarda **toda la documentación de trabajo de cada proyecto** (especificación, plan, estado, QA, reportes y documentación final) en `proyectos/<proyecto>/`. El repo de cada cliente tiene solo código, pruebas y configuración (ver ADR-001, ADR-006 y ADR-007).

## Estructura

```
agents/                 Definición de cada agente (AGENT.md)
  team-leader/          Coordina, reparte tareas y valida entregas
  analista/             Brief del cliente → especificación
  backend/              APIs, base de datos, lógica de negocio, autenticación
  frontend/             Interfaces y componentes
  diseno/               Sistema visual y tokens de diseño
  qa/                   Criterios de aceptación y checklist de calidad
  tester/               Pruebas unitarias, de integración y end-to-end
  seguridad/            Auditoría de seguridad
  documentador/         Documentación del proyecto
  devops/               CI/CD, entornos y despliegue a staging
proyectos/              Documentación de trabajo de cada proyecto de cliente (ver proyectos/README.md)
orchestrator/           Coordinador en TypeScript (Claude Agent SDK, aún sin llamadas reales)
docs/
  flujo.md              Flujo de trabajo de punta a punta
  decisiones.md         Registro de decisiones de arquitectura (ADR)
  conocimiento/         Lecciones generales y reutilizables (sin datos de clientes)
  plantillas/           Plantillas de documentos (especificación, etc.)
CLAUDE.md               Instrucciones para Claude Code al trabajar en este repo
```

## Cómo se usa la cuadrilla

1. Se crea un repositorio nuevo para el código del cliente y la carpeta `proyectos/<proyecto>/` en este repo.
2. El **analista** convierte el brief y las notas del cliente en una especificación usando `docs/plantillas/especificacion.md`. Arranca como **BORRADOR**.
3. Un **humano aprueba** la especificación. Sin esa aprobación, nada avanza.
4. El **team leader** arma el plan y reparte tareas entre diseño, backend, frontend, tester, QA, seguridad, documentador y DevOps.
5. DevOps despliega a **staging**. Un **humano aprueba** el pase a producción.

El detalle de cada paso está en [`docs/flujo.md`](docs/flujo.md) y las responsabilidades de cada agente en `agents/*/AGENT.md`.

### Orchestrator

```bash
cd orchestrator
npm install
npm start        # carga las definiciones de agents/ y muestra el flujo
npm run check    # verificación de tipos
```

Por ahora el orchestrator no llama a ningún modelo: solo valida las definiciones y muestra el flujo.

## Reglas

- Nunca agregar credenciales ni valores reales de configuración a este repo.
- Los datos de clientes solo pueden estar dentro de `proyectos/<proyecto>/`.
- En el repo del cliente no va documentación de trabajo ni menciones a la cuadrilla.
- Todo documento generado por un agente es **BORRADOR** hasta que un humano lo apruebe.
- Las decisiones de arquitectura se registran en `docs/decisiones.md`.
- Las lecciones reutilizables se registran en `docs/conocimiento/`.
