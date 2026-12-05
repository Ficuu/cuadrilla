## El mensaje de éxito se pierde si el formulario deja de mostrarse
- Estado: BORRADOR
- Contexto: formularios con server actions de React/Next.js (`useActionState`) cuya acción cambia el estado de un registro, y la página muestra u oculta formularios según ese estado (por ejemplo, "Confirmar pago" solo en pedidos impagos).
- Lección: el mensaje de resultado vive en el estado del formulario. Si la acción hace que el formulario ya no se renderice, el mensaje desaparece con él y la persona no ve ninguna confirmación, aunque la operación haya salido bien.
- Cómo aplicarla:
  - Para acciones que cambian qué se muestra, redirigir a la misma página con un parámetro (`?hecho=pago`) y mostrar el aviso a nivel de página, con textos fijos según la clave (nunca el texto del parámetro).
  - Los errores sí pueden quedar en el formulario, porque en ese caso no cambia nada y el formulario sigue visible.
  - En las pruebas de punta a punta, verificar que después de cada acción se vea una confirmación, no solo que cambió el dato.
- Agentes afectados: frontend, tester.
