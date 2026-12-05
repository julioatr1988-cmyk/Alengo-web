# Medición web, app y operación

| Evento | Disparador | Parámetros de negocio |
| --- | --- | --- |
| view_route | Vista de la ruta, incluida navegación interna | route_id=santo-domingo-quito |
| download_app | Clic en badge | app_type, platform, location; route_id en route_page |
| contact_click | Clic en WhatsApp o correo de soporte en bloques instrumentados | channel, location; route_id o app_type donde corresponde |
| registration_success_page_view | Carga/navegación a la confirmación informativa | source=app, etiqueta del flujo, no prueba del origen |
| registration_support_click | Botón de ayuda de la confirmación | source=app |

Se mantiene un solo gtag y una configuración de G-FSPZN915CB. Los comandos tempranos se encolan hasta inicializar; la cola normal espera la librería externa. No se crea otro page_view manual ni se modifica el consentimiento. No se vio un gestor de consentimiento en el código; el propietario debe revisar ajustes de la propiedad, medición mejorada y requisitos aplicables antes de activar anuncios o enlazar audiencias.

Los eventos propios no leen datos personales ni incluyen URL de contacto, correos o números. Su page_location usa origen y ruta, sin parámetros. Antes de configurar GA se quitan de la URL los parámetros no reconocidos; se admite únicamente etiquetado aprobado (Google/CPC/pasajeros_sd_quito, contenido ruta/precio/marca) y los identificadores opacos gclid/gbraid/wbraid. No usar utm_term con texto libre o información privada en enlaces. La referencia inicial se reduce al origen. Revisar redacción y URLs de eventos automáticos en DebugView con acceso a la propiedad.

En GA4, revisar DebugView y Tiempo real antes de registrar dimensiones como route_id. Comparar visitas a la ruta con sesiones que tuvieron al menos un clic, por canal y dispositivo; no sumar view_route y page_view como visitantes distintos. La prueba de navegador comprueba emisión, no recepción, atribución ni procesamiento en la cuenta.

## Qué representa cada paso

- download_app mide un clic hacia una tienda, no una instalación.
- Un clic en WhatsApp no demuestra una conversación.
- Una visita a /registroexitoso no demuestra un registro real.
- Una instalación no equivale a una reserva. Una reserva no equivale a un viaje completado.

| Etapa | Fuente e integración pendientes |
| --- | --- |
| Conversación | Registrar consultas válidas por un procedimiento autorizado. Sin copiar mensajes ni contactos a GA4. |
| Instalación / primera apertura | Google Play para conversiones de instalación Android compatibles. Firebase/GA4 o proveedor compatible para primeras aperturas/eventos; verificar paquetes y asociaciones. En iOS, validar opciones según restricciones de privacidad y atribución disponibles. |
| Registro confirmado | Emitir solo tras éxito real en app/backend; deduplicar reintentos. No simularlo desde la página pública. |
| Reserva confirmada | Usar estado persistido. Separar inicio, confirmación y cancelación. |
| Pasajero asignado / viaje completado | Usar estados operativos verificados en backend, deduplicar y reportar agregados. |

Importar a Ads solo conversiones validadas que correspondan al objetivo. Mantener clics web como diagnóstico, no como instalaciones o reservas. No se añadió SDK ni se integraron cuentas.

Referencias: [GA4: configuración](https://developers.google.com/analytics/devguides/collection/ga4/reference/config), [vistas en SPA](https://developers.google.com/analytics/devguides/collection/ga4/single-page-applications) y [conversiones de apps](https://support.google.com/google-ads/answer/6100665?hl=es).
