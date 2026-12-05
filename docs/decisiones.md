# Registro de decisiones de arquitectura

Cada decisión sigue el formato: contexto, decisión, consecuencias y estado (PROPUESTA / ACEPTADA / REEMPLAZADA). Las decisiones tomadas por un agente quedan en **PROPUESTA** hasta que un humano las acepte.

## Plantilla

```
## ADR-NNN: Título
- Fecha: AAAA-MM-DD
- Estado: PROPUESTA | ACEPTADA | REEMPLAZADA por ADR-NNN
- Contexto: qué problema o necesidad motiva la decisión.
- Decisión: qué se decidió.
- Consecuencias: qué implica, a favor y en contra.
```

---

## ADR-001: Un repositorio por proyecto de cliente
- Fecha: 2026-12-05
- Estado: ACEPTADA, modificada por ADR-006 (la documentación del documentador vive en este repo)
- Contexto: el marco de trabajo de la cuadrilla se reutiliza entre clientes; los datos de cada cliente deben quedar aislados.
- Decisión: este repo contiene solo el marco (agentes, flujo, plantillas, orchestrator, conocimiento general). Cada proyecto de cliente vive en su propio repositorio.
- Consecuencias: no hay riesgo de mezclar datos entre clientes; el orchestrator debe recibir la ruta del repo del proyecto como parámetro.

## ADR-002: Orchestrator en TypeScript
- Fecha: 2026-12-05
- Estado: ACEPTADA
- Contexto: el coordinador se construirá sobre Claude Agent SDK, que tiene SDK oficial para TypeScript y Python.
- Decisión: usar TypeScript (Node.js ≥ 26, la LTS activa, fijada en `.nvmrc`; módulos ES, `tsx` para ejecutar sin build).
- Consecuencias: tipado estático para las definiciones de agentes y el flujo; mismo ecosistema que la mayoría de los proyectos web de clientes.

## ADR-003: Sin dependencia del Claude Agent SDK hasta implementar llamadas reales
- Fecha: 2026-12-05
- Estado: ACEPTADA
- Contexto: el esqueleto inicial no llama a modelos.
- Decisión: el orchestrator define una interfaz `AgentRunner` con una implementación simulada (`DryRunRunner`). La dependencia del SDK se agrega cuando se implemente el runner real.
- Consecuencias: el esqueleto corre sin credenciales ni red; el cambio al SDK queda acotado a un único archivo.

## ADR-004: AGENT.md como fuente única de la definición de cada agente
- Fecha: 2026-12-05
- Estado: ACEPTADA
- Contexto: las definiciones deben ser legibles por humanos y cargables por el orchestrator.
- Decisión: cada `agents/<id>/AGENT.md` tiene un título `#` y las secciones `##` fijas: Rol, Responsabilidades, Entradas, Salidas, Herramientas permitidas, Límites (lo que NO hace). El orchestrator las parsea y falla si falta alguna.
- Consecuencias: un solo lugar para editar cada agente; el formato de encabezados pasa a ser un contrato.

## ADR-005: Convención de rutas en el repo de cada proyecto
- Fecha: 2026-12-05
- Estado: ACEPTADA
- Contexto: los agentes necesitan saber dónde leer y escribir dentro del repo del proyecto.
- Decisión: `docs/especificacion.md`, `docs/plan.md`, `docs/qa.md`, `docs/diseno.md`, `docs/decisiones.md`, `docs/reportes/` (pruebas, seguridad) y `.cuadrilla/estado.md` para el estado del proyecto.
- Consecuencias: los permisos de escritura de cada agente se pueden expresar como rutas; cambiar la convención requiere actualizar los AGENT.md.

## ADR-006: La documentación de cada proyecto vive en el repo de la cuadrilla
- Fecha: 2026-12-05
- Estado: ACEPTADA
- Contexto: se quiere centralizar la documentación que produce el documentador de todos los proyectos en un solo lugar.
- Decisión: los archivos del documentador (README del proyecto, manual de usuario, guía de despliegue, changelog y handover) se guardan en `proyectos/<proyecto>/docs/` de este repo, no en el repo del cliente. El resto (código, pruebas, configuración, especificación, plan, estado, criterios de QA y reportes) sigue en el repo del cliente según ADR-005. Modifica ADR-001.
- Consecuencias:
  - Este repo pasa a contener datos de clientes, pero solo dentro de `proyectos/`. Nunca credenciales ni valores reales de configuración.
  - El repo del cliente no tiene README ni guía de despliegue propios; si el cliente los necesita en su repo, se copian al entregar.
  - Cada proyecto queda aislado en su propia carpeta; ninguna carpeta de un proyecto referencia datos de otro.
  - `docs/conocimiento/` sigue sin datos de clientes.
