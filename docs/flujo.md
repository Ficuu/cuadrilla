# Flujo de trabajo

Flujo de punta a punta de un proyecto de cliente. Los pasos marcados con 🔒 son **puntos de control humanos**: el flujo no avanza sin una aprobación explícita.

| # | Paso | Responsable | Entrada | Salida |
|---|------|-------------|---------|--------|
| 1 | Especificación en borrador | Analista | Brief y notas del cliente | `proyectos/<proyecto>/especificacion.md` (BORRADOR) |
| 2 | 🔒 Aprobación de la especificación | Humano | Especificación en borrador | Especificación APROBADA |
| 3 | Plan y reparto de tareas | Team leader | Especificación aprobada | `proyectos/<proyecto>/plan.md`, `proyectos/<proyecto>/estado.md` |
| 4 | Sistema visual + desarrollo | Diseño, luego backend y frontend en paralelo | Plan, especificación | Tokens, código backend, código frontend |
| 5 | Pruebas y validación | Tester, luego QA | Código, criterios de aceptación | Reporte de pruebas, dictamen de QA |
| 6 | Auditoría de seguridad | Seguridad | Código, configuración | Reporte de seguridad |
| 7 | Documentación | Documentador | Especificación, código, reportes | README, manual, guía de despliegue, changelog, handover en `proyectos/<proyecto>/docs/` |
| 8 | Despliegue a staging | DevOps | Código validado | URL de staging |
| 9 | 🔒 Aprobación del pase a producción | Humano | Staging, reportes, documentación | Autorización para producción |

## Detalle por paso

### 1. Analista produce la especificación en borrador
- Usa `docs/plantillas/especificacion.md`.
- No inventa requisitos: lo que falta va a "Preguntas abiertas".
- Estado: **BORRADOR**.

### 2. Humano aprueba la especificación
- Un humano revisa, responde las preguntas abiertas y cambia el estado a **APROBADO**.
- **Sin esta aprobación, nada avanza.** Si la especificación cambia después, vuelve a BORRADOR hasta una nueva aprobación.

### 3. Team leader crea el plan y reparte tareas
- Divide el trabajo en tareas con responsable, dependencias y criterio de terminado.
- Registra el estado del proyecto en `proyectos/<proyecto>/estado.md` de este repo.

### 4. Diseño define el sistema visual; backend y frontend trabajan en paralelo
- Diseño entrega primero los tokens y componentes base.
- Backend publica el contrato de la API; frontend lo consume.
- QA define los criterios de aceptación y el checklist de calidad en paralelo a este paso.

### 5. Tester escribe y ejecuta pruebas; QA valida contra los criterios
- Las fallas vuelven al responsable (backend o frontend) y se repite el ciclo hasta cumplir.
- El team leader valida cada entrega contra la especificación.

### 6. Seguridad audita
- Los hallazgos críticos y altos bloquean el avance hasta corregirse y verificarse.

### 7. Documentador genera la documentación
- La guarda en `proyectos/<proyecto>/docs/` de este repo, no en el repo del cliente (ADR-006 y ADR-007).
- Todo arranca como BORRADOR hasta aprobación humana.
- Propone lecciones reutilizables para `docs/conocimiento/` de este repo.

### 8. DevOps despliega a staging
- Verifica el despliegue y comparte la URL de staging.

### 9. Humano aprueba la entrega a producción
- Solo con esta aprobación explícita DevOps puede desplegar a producción.

## Ciclos de retorno

- Una entrega que no cumple la especificación vuelve a su responsable con observaciones.
- Un cambio de alcance vuelve al paso 1: el analista actualiza la especificación y se repite la aprobación humana.
- Un hallazgo de seguridad crítico o alto vuelve al paso 4.

## Dónde vive cada cosa

- **Este repo**: definiciones de agentes, flujo, plantillas, decisiones del marco, conocimiento general y, en `proyectos/<proyecto>/`, toda la documentación de trabajo de cada proyecto: especificación, plan, estado, decisiones, diseño, QA, reportes y documentación final (ADR-007).
- **Repo de cada proyecto**: solo código, pruebas y configuración. Sin documentación de trabajo ni menciones a la cuadrilla.
