# Auditoría SEO y captación web · 5 de diciembre de 2026

| Prioridad | Antes: hallazgo comprobado | Después |
| --- | --- | --- |
| P0 | HTTP sin www → 308 a HTTPS sin www → 307 a HTTPS con www → 200. HTML, Open Graph, sitemap y robots declaraban el dominio intermedio. No se observó una caída general. | Canonical, Open Graph, sitemap, robots y JSON-LD usan www. Se conservan las redirecciones administradas por el hosting; ningún enlace canónico necesita esos saltos. |
| P1 | La ruta específica de Quito devolvía 404. La página general no reunía precio por pasajero, recargos, horarios y reserva. | Una página para ambos sentidos, enlazada desde inicio, rutas y servicios. Tarifa compartida, FAQ en HTML y descargas para pasajeros. |
| P1 | Mockups mostraban «Online», «Disponible» y estrellas sin contexto. Logos optimizados se servían desde candidatos mayores que su tamaño real. | Ilustraciones identificadas, sin estrellas ni señales de disponibilidad en tiempo real. Logos con tamaños declarados. |
| P1 | Sin eventos de consulta de ruta y clic de contacto; respaldo temprano de GA4 no utilizaba comandos gtag. | Eventos de ruta/contacto y descargas con contexto; cola que se vacía después de la única configuración. |
| P2 | Sin JSON-LD en el HTML de inicio/rutas. No se dispuso de Search Console, GA4, Google Ads ni métricas de campo. | Organization y WebSite en inicio; BreadcrumbList en la ruta. Validar resultados con acceso autorizado; sin reseñas, FAQPage ni LocalBusiness. |

## Búsquedas e intenciones

Muestra pública cualitativa: [Milenium Express](https://mileniumexpress.com.ec/destinos/entrada/1/santo-domingo-quito%28viceversa%29) explica el trayecto en ambos sentidos; [Transporte Puerta a Puerta](https://www.transportepuertaapuerta.com/reservas.php) ofrece un flujo de reserva. La búsqueda de marca muestra la [ficha oficial para Android](https://play.google.com/store/apps/details?id=com.alengo.app.cliente). La oportunidad es reunir tarifa y condiciones, reserva y enlaces oficiales; esta muestra no mide posiciones locales, demanda ni volúmenes.

| Intención | Consultas a revisar | Página |
| --- | --- | --- |
| Viajar / reservar | puerta a puerta Santo Domingo Quito; puerta a puerta Quito Santo Domingo; viajes Santo Domingo Quito; reservar asiento Santo Domingo Quito | /rutas/santo-domingo-quito |
| Comparar | precio de viaje Santo Domingo Quito; precios puerta a puerta desde Santo Domingo | Ruta dedicada y /rutas-y-precios |
| Marca / descarga | Alen Go; Alen Go pasajeros | Inicio y bloque de pasajeros |
| Trabajo / alianzas | Alen Go chofer; trabajar de chofer; empresas aliadas | CTA de alianzas y descargas de choferes |

Los Valles, Manta y Guayaquil siguen en el índice de rutas. Abrir páginas propias solo cuando existan detalles operativos verificables y preguntas específicas sobre cada trayecto.

## Rastreo y rendimiento

- El comodín de robots permite OAI-SearchBot. No se cambia la política para GPTBot. Una prueba con un agente simulado verifica acceso básico, no los rangos IP reales ni la aparición en respuestas. No se cambian reglas del CDN.
- La confirmación mantiene noindex/nofollow; queda fuera del sitemap pero se permite su lectura. Vercel añade noindex a previews; no equivale a autenticación.
- Línea base: Chrome móvil emulado a 390 × 844 sin límite controlado de red: portada LCP 748 ms, CLS 0, sin overflow. No mide INP ni un percentil real. Objetivos de campo p75: LCP ≤2,5 s, INP ≤200 ms, CLS ≤0,1. Revisar CrUX/Search Console si hay datos suficientes.
- JSON válido no equivale a elegibilidad para un resultado enriquecido. Permitir rastreo no garantiza indexación, citas o recomendaciones.

## Validación antes del push

- TypeScript, ESLint y build de 18 salidas estáticas aprobados. Las 12 páginas HTML respondieron 200; se revisaron destinos internos, HTML sin JavaScript, metadatos y JSON-LD.
- Chrome a 360, 390, 768 y 1440 px: sin overflow en la ruta, inicio, índice de rutas, contacto y confirmación. Las FAQ se pueden abrir por teclado sin JavaScript. Muestra local a 390 px (no comparable directamente con la red de producción): LCP 108 ms en la ruta y 392 ms en inicio; CLS 0 en ambos. INP de campo pendiente.
- Cuatro destinos de tienda con HTTP 200 y fichas correctas; QR decodificados a los anclajes existentes de pasajeros y de choferes. Sin cambios en los recursos, tarifas o contenido legal.
- Prueba con carga diferida simulada de GA4: una configuración, una vista por entrada en la ruta y un evento por clic probado. No se enviaron eventos de prueba a la cuenta.

Referencias: Google Search Central ([SEO](https://developers.google.com/search/docs/fundamentals/seo-starter-guide), [canónicas](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls), [spam](https://developers.google.com/search/docs/essentials/spam-policies), [IA](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), [Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals)); [OpenAI Crawlers](https://developers.openai.com/api/docs/bots); Next.js 14 ([metadatos](https://nextjs.org/docs/14/app/api-reference/functions/generate-metadata), [imágenes](https://nextjs.org/docs/14/app/api-reference/components/image)); [cabeceras de Vercel](https://vercel.com/docs/headers/response-headers).
