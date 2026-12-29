# Verificación de LegadoMC

## Revisión completada

La portada se revisó en escritorio y móvil. La navegación, la IP visible, las llamadas a Discord y la guía de inicio se mantienen legibles en ambos formatos. Las secciones largas pasan a una columna en móvil, conservando los botones y la jerarquía de contenido.

Las páginas públicas de Novedades y Normas se revisaron en escritorio. Ambas muestran estados vacíos honestos cuando todavía no se han publicado anuncios y ofrecen rutas claras para volver a la página principal.

| Verificación | Resultado |
|---|---|
| Tipado de TypeScript | Correcto mediante `pnpm check`. |
| Pruebas automatizadas | 7 pruebas aprobadas mediante `pnpm test`. |
| Portada de escritorio | Correcta y con las llamadas principales visibles. |
| Portada de celular | Correcta, con contenido apilado y acciones accesibles. |
| Novedades y Normas | Correctas con estados públicos sin contenido inventado. |
| Tienda preparada | Correcta en escritorio y móvil, con estructura lista para enlazar la URL futura. |
| Panel administrativo | Correcto en escritorio y móvil; el formulario y la lista se adaptan a una columna en pantallas pequeñas. |
| Normas oficiales | Correctas en escritorio y móvil, con reglamentos de Minecraft y Discord separados, completos y legibles. |
| Animaciones | Portada y secciones revisadas en escritorio y móvil; las transiciones mantienen contraste y jerarquía visual. |
| Transiciones por desplazamiento | Verificadas tras sustituir el enfoque anterior: las secciones se activan con IntersectionObserver y conservan la disposición en escritorio y móvil. |
| Activación real de scroll | Durante la navegación real, 6 secciones recibieron la clase de animación y las secciones ya recorridas quedaron en estado visible. |
| Cuentas y roles | La pantalla de cuenta y el directorio de miembros se revisaron en escritorio y celular; los formularios y el panel se adaptan sin desbordamientos. |
| Acceso local | La ruta `/cuenta` carga los controles de inicio de sesión y creación de cuenta en la vista previa; las rutas y permisos se validan además con pruebas automatizadas. |
| Perfil de cuenta | La ruta Cuenta redirige al perfil con sesión activa; el perfil se revisó en escritorio y celular, sin problemas de jerarquía o desbordamiento. |
| Rangos y permisos | El panel de asignación por correo, selección manual y revisión de permisos se revisó en escritorio y móvil; las casillas permanecen legibles y no se aplican sin el botón de confirmación. |
| Jerarquía y asistente | Se verificó la cuenta Fundador autorizada, la exclusión de rangos VIP/bots, la asignación por correo y que la IA devuelve solo propuestas revisables. |
| Moderación de comentarios | La sección de Comentarios se revisó en escritorio y celular; presenta correctamente el estado vacío y los controles quedan listos para comentarios reales. |
| Interacciones de Novedades | 27 pruebas automatizadas correctas cubren consulta, Me gusta y comentario autenticado, rechazo sin sesión local, comentario vacío o fuera de límite, permiso `support.respond` y los estados visible, oculto y eliminado. No hay Novedades públicas reales en la base; para preservar la honestidad editorial no se insertó una publicación ficticia solo para capturar esta vista. La integración del componente se comprobó con `pnpm check` y sus contratos tRPC. |
| Catálogo de Tienda | Se verificó el catálogo público de Tip4Serv con 33 productos organizados en 6 categorías. Los botones Comprar generan la ruta oficial de cada ficha; se revisó la tienda en escritorio y celular, con categorías navegables y tarjetas legibles. |
| Navegación administrativa | El acceso Administración se muestra antes de Cuenta para sesiones autorizadas y se validó con pruebas de roles. El encabezado se revisó en escritorio y el diseño móvil conserva el menú desplegable sin desbordamientos. |
| Panel de anuncios | La guía de seis pasos, el selector de fecha/hora, las acciones de borrador, programar y publicar, y la lista de publicaciones se revisaron en escritorio y celular. El borrado requiere confirmación y elimina también las interacciones del anuncio. |
| Música ambiental (histórico) | La pista proporcionada se integró inicialmente como reproducción opcional y manual. Esta función fue retirada después por solicitud del propietario; la prueba y los controles asociados ya no forman parte de la aplicación. |
| Preferencias de avisos | La consulta ahora devuelve `null` cuando no hay datos guardados, en vez de `undefined`. La regresión está cubierta por prueba y una recarga de `/?from_webdev=1` dejó la consola sin errores. |
| Importación de Discord y fotos | Se autenticó el bot en modo lectura, se analizaron dos anuncios existentes y se importaron al panel: Arena PvP y Nueva Scoreboard. La imagen del anuncio de Scoreboard se copió al almacenamiento del sitio; el panel ya permite añadir fotos PNG/JPG/WEBP y marcar cada una como spoiler. Las vistas de panel y Novedad se revisaron en escritorio y celular. En una prueba funcional temporal, la imagen spoiler se mostró desenfocada, se reveló tras pulsarla y luego se restauró como visible para respetar el anuncio original. La interacción de toque también reveló el spoiler correctamente en la validación móvil simulada. |
| Marca de plataforma | El distintivo de la plataforma antigua fue eliminado del código. La versión actual expone el favicon propio de LegadoMC. |
| Publicación programada | Se creó y registró el Heartbeat `legadomc-publish-scheduled-announcements`, configurado con la expresión UTC `0 * * * * *` y vinculado a `/api/scheduled/publish-announcements`; la ruta solo admite la tarea autorizada y publica de forma idempotente los anuncios cuya fecha ya llegó. Tras alinear la clave persistida con el registro validado por la ruta, se confirmó una ejecución real satisfactoria el 27 de agosto de 2026 a las 18:48:31 UTC: HTTP 200 y respuesta `{"ok":true}`, sin estado `orphan`. |
| Retirada de música | Se eliminó el reproductor ambiental, sus controles, lógica y prueba asociada. La portada publicada se revisó el 27 de agosto de 2026 sin controles, botones ni reproductor de audio. |
| Pasada de detalle | Se ajustaron las tarjetas de Novedades para limitar títulos y resúmenes largos, conservar alturas uniformes y encuadrar imágenes desde arriba. Los anuncios ya importados se limpiaron para no repetir el título dentro del texto. La portada ahora muestra la tienda disponible y el pie no ofrece Administración a cuentas sin permiso. La vista móvil de portada, Novedades, detalle y panel de anuncios se comprobó sin desbordamientos. |
| Validación final | El código pasó `pnpm check` y `pnpm test` con 38 pruebas correctas. La nueva prueba del callback confirma que una tarea cron registrada ejecuta el publicador y que una ajena se detiene como `orphan`. La portada en vivo confirma la Tienda oficial, el favicon y la ausencia del reproductor de música. |

## Avisos voluntarios

La interfaz guarda el consentimiento y las categorías elegidas por el visitante. Para notificaciones del navegador fuera de una página abierta, se mantiene documentada la configuración privada adicional necesaria en `NOTIFICATIONS_SETUP.md`.

Las animaciones no esenciales se desactivan cuando el dispositivo comunica una preferencia de movimiento reducido.
