# Proyectos

Toda la documentación de trabajo de cada proyecto de cliente (ADR-006 y ADR-007). El repo de cada cliente tiene solo código, pruebas y configuración: ninguno de estos documentos se sube ahí.

## Estructura

```
proyectos/
  <proyecto>/
    estado.md              Estado del proyecto (team leader)
    especificacion.md      Especificación (analista)
    plan.md                Plan y reparto de tareas (team leader)
    decisiones.md          Decisiones de arquitectura del proyecto (team leader)
    diseno.md              Sistema visual y criterios de uso (diseño)
    qa.md                  Criterios de aceptación y checklist (QA)
    referencia-*.md        Material de referencia relevado (analista), opcional
    reportes/
      pruebas.md           Reporte de pruebas (tester)
      seguridad.md         Reporte de seguridad (seguridad)
    docs/                  Documentación final (documentador)
      README.md            Qué es el proyecto, cómo instalarlo y correrlo
      manual-usuario.md    Manual en lenguaje no técnico
      despliegue.md        Guía de despliegue y variables de entorno (sin valores reales)
      CHANGELOG.md         Cambios a partir del registro de cambios aprobado
      handover.md          Documento de entrega al cliente
```

## Reglas

- `<proyecto>` es un nombre corto en minúsculas y con guiones, igual al del repo del cliente.
- Cada archivo arranca como **BORRADOR** hasta aprobación humana.
- Nunca credenciales ni valores reales de configuración (CBU, claves, tokens, contraseñas).
- Cada carpeta contiene solo datos de su proyecto; no se mezclan clientes.
- Nada de esta carpeta se copia al repo del cliente salvo lo que el documentador entregue explícitamente, sin referencias a la cuadrilla.

## Proyectos

| Proyecto | Estado |
|----------|--------|
| [`rdxmotos`](rdxmotos/estado.md) | Paso 1: especificación en borrador |
