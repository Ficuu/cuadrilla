# Proyectos

Documentación de cada proyecto de cliente generada por el documentador (ADR-006). El código y el resto de los documentos de cada proyecto viven en su propio repositorio.

## Estructura

```
proyectos/
  <proyecto>/
    docs/
      README.md            Qué es el proyecto, cómo instalarlo y correrlo
      manual-usuario.md    Manual en lenguaje no técnico
      despliegue.md        Guía de despliegue y variables de entorno (sin valores reales)
      CHANGELOG.md         Cambios a partir del registro de cambios aprobado
      handover.md          Documento de entrega al cliente
```

## Reglas

- `<proyecto>` es un nombre corto en minúsculas y con guiones, igual al del repo del cliente.
- Cada archivo arranca como **BORRADOR** hasta aprobación humana.
- Nunca credenciales ni valores reales de configuración.
- Cada carpeta contiene solo datos de su proyecto; no se mezclan clientes.
