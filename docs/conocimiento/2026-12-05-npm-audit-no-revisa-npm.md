## `npm audit` no revisa al propio npm
- Estado: BORRADOR
- Contexto: auditoría de seguridad de cualquier proyecto Node.js.
- Lección: `npm audit` solo analiza las dependencias declaradas en el lockfile del proyecto. No revisa la herramienta npm ni las librerías que trae adentro (por ejemplo `tar`, `cross-spawn`, `minimatch`), que pueden tener vulnerabilidades conocidas aunque el proyecto dé "0 vulnerabilidades". Actualizar npm no siempre las corrige: a veces la última versión sigue usando una dependencia vulnerable.
- Cómo aplicarla:
  - Revisar por separado la versión de Node.js, la de npm y sus dependencias internas contra la base de avisos de seguridad.
  - Mientras haya fallos sin corregir en npm, reducir el riesgo: instalar solo desde el registro oficial, usar `npm ci` con lockfile y `--ignore-scripts` cuando un paquete no necesite scripts de instalación.
  - Actualizar Node.js y npm cuando salga una versión que corrija los avisos.
- Agentes afectados: seguridad (revisa las herramientas de trabajo), devops (versiones de Node.js y npm en CI).
