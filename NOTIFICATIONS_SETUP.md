# Avisos voluntarios de LegadoMC

La web ya guarda las preferencias explícitas de cada visitante por categoría: **importantes**, **actualizaciones**, **eventos** y **comunidad**. El control aparece como una campana en la navegación y permite activar, guardar o desactivar los avisos sin crear una cuenta.

Para entregar avisos cuando el navegador esté cerrado, la siguiente etapa técnica requiere un par de claves de entrega de notificaciones y un pequeño servicio de navegador registrado por el sitio. Esas claves se deben guardar como configuración privada del proyecto y no dentro del código.

| Paso pendiente | Finalidad |
|---|---|
| Configurar claves privadas de entrega | Firmar los avisos que se envían a navegadores suscritos. |
| Registrar el servicio de avisos en el navegador | Permitir la recepción de mensajes fuera de la página abierta. |
| Guardar la suscripción del navegador | Asociar de forma anónima un dispositivo con sus preferencias elegidas. |
| Enviar al publicar un anuncio | Filtrar por categoría y consentimiento antes de cada entrega. |

Mientras se completa esa integración, las preferencias, el consentimiento y las categorías quedan listos en la base de datos. El panel de administración ya indica que un anuncio solo debe llegar a los visitantes que hayan elegido su categoría.

> No se deben usar los avisos para publicidad repetitiva de la tienda. Su propósito es informar cambios importantes, eventos y novedades reales del servidor.
