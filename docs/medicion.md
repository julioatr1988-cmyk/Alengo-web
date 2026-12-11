# Medición web, app y operación

| Evento | Disparador | Parámetros de negocio |
| --- | --- | --- |
| view_route | Vista de la ruta, incluida navegación interna | route_id=santo-domingo-quito |
| download_app | Clic en badge | app_type, platform, location; route_id en route_page |
| contact_click | Clic en WhatsApp o correo de soporte en bloques instrumentados | channel, location; route_id o app_type donde corresponde |
| registration_success_page_view | Carga/navegación a la confirmación informativa | source=app, etiqueta del flujo, no prueba del origen |
| registration_support_click | Botón de ayuda de la confirmación | source=app |

Se mantiene un solo gtag y una configuración de G-FSPZN915CB. Los comandos tempranos se encolan hasta inicializar; la cola normal espera la librería externa. No se crea otro page_view manual ni se modifica el consentimiento. No se vio un gestor de consentimiento en el código; el propietario debe revisar ajustes de la propiedad, medición mejorada y requisitos aplicables antes de activar anuncios o enlazar audiencias.

## Etiquetas comerciales de campaña

En la ruta Quito–Santo Domingo, el enlace de la campaña de Navidad abre el precio y las tiendas. El clic en Google Play de esa campaña lleva las UTM comerciales admitidas en el parámetro `referrer`. Una instalación se comprueba en Play Console por su fuente cuando haya datos disponibles.

La URL del navegador no se modifica. Para GA4 se construye una copia: origen y ruta pública conocida (o /404), más las UTM aprobadas. Se descartan el fragmento y los demás parámetros. La referencia se reduce al origen HTTP(S), conservando así un referido como https://chatgpt.com cuando el navegador lo proporciona. Una visita sin etiquetas no recibe UTM nuevas; una fuente sola no se convierte en tráfico pagado.

El catálogo único está en [lib/campaign-tags.ts](../lib/campaign-tags.ts). Cada etiqueta debe coincidir con un valor aprobado, una sola vez; el medio debe corresponder a la fuente y el contenido y el ID a la campaña. Se ignoran valores libres, repetidos o no aprobados. No se incluyen utm_term ni IDs de clic (gclid, gbraid, wbraid, fbclid) en la copia: su forma no garantiza que sean comerciales. Esto no equivale a certificar atribución automática de Ads; validar el comportamiento de las integraciones de Google en la propiedad antes de usarlas.

| Uso | utm_source | utm_medium | utm_campaign | utm_content opcional |
| --- | --- | --- | --- | --- |
| Google Ads existente | google | cpc | pasajeros_sd_quito | ruta, precio o marca |
| Otra campaña de Google | google | cpc | pasajeros_rutas_ec | ruta |
| Meta Navidad, anuncios de pasajeros | meta | paid_social | navidad_asiento_verificacion | android o ios |
| Facebook pagado | facebook | paid_social | pasajeros_rutas_ec | publicacion |
| Instagram orgánico | instagram | social | descarga_pasajeros | historia |
| Enlace de WhatsApp | whatsapp | messaging | descarga_pasajeros | mensaje |
| Radio Colorado / QR | radio_colorado | qr | descarga_pasajeros | afiche |
| Material con QR sin marca de radio | qr | qr | descarga_pasajeros | afiche |
| Referido de ChatGPT etiquetado | chatgpt.com | referral, solo si ya viene | no añadir si no viene | — |

Usa minúsculas y guiones bajos para etiquetas propias. Registra una clave descriptiva, un utm_id comercial estable y, si hacen falta, variantes compartidas de contenido. No uses nombres de personas, teléfonos, documentos, correos, direcciones, credenciales o códigos por destinatario. Para ampliar, marketing propone la etiqueta, una persona revisa que sea comercial y desarrollo actualiza el catálogo y publica por el flujo habitual; no se modifica el inicializador de GA4. Los enlaces existentes y sus QR no se reescriben. Ejemplo: ?utm_source=radio_colorado&utm_medium=qr&utm_campaign=descarga_pasajeros&utm_id=ag_descarga&utm_content=afiche.

El filtro cubre los campos page_location y page_referrer de la configuración y los eventos propios. La etiqueta activa de Google lee los parámetros de búsqueda q, s, search, query y keyword directamente de la URL inicial. Si hay alguno, no se carga la etiqueta en esa entrada: la URL se conserva y los eventos propios quedan en cola hasta una navegación interna a otra página sin esos parámetros. Se pierde la vista automática de esa entrada; el sitio no tiene buscador. Para retirar esta precaución, desactivar la búsqueda del sitio en [Medición mejorada](https://support.google.com/analytics/answer/9216061) con acceso autorizado y volver a revisar las solicitudes. No se hicieron cambios en la propiedad. Revisar también [redacción de datos](https://support.google.com/analytics/answer/13544947). No usar parámetros privados en enlaces de campañas. La recepción y atribución en la cuenta son comprobaciones separadas.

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
