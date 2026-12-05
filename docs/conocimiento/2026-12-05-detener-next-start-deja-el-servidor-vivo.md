## Matar `next start` puede dejar vivo el servidor viejo
- Estado: BORRADOR
- Contexto: verificar un build de producción de Next.js en local, reconstruir y volver a levantarlo.
- Lección: `next start` (o `npx next start`) lanza un proceso hijo llamado `next-server`. Si se mata solo el comando original (por ejemplo, `pkill -f "next start"`), el hijo sigue escuchando en el puerto. El nuevo arranque falla con `EADDRINUSE` en su log y las pruebas siguen corriendo contra el build anterior. Así un arreglo parece no funcionar.
- Cómo aplicarla:
  - Detener el servidor por el puerto o por el proceso `next-server`, no por el comando de arranque.
  - Después de levantarlo, revisar el log o verificar algo que solo exista en el build nuevo antes de probar.
- Agentes afectados: tester, devops.
