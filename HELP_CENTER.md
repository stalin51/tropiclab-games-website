# Centro de ayuda / Help Center

## Estado

Implementación revisada localmente y publicación autorizada expresamente por el propietario el 2 de diciembre de 2026. `master` publica automáticamente en Cloudflare Pages. El resultado del despliegue y la verificación HTTPS se registran en el informe consolidado de HMA. `published` en el catálogo significa que el artículo se incluye en la salida estática candidata; no prueba que esa ruta exista todavía en producción.

Dominio contractual: `https://tropiclabgames.com`. Rutas bilingües:

- `/ayuda/?lang=es|en`
- `/ayuda/hurry-match-arena/?lang=es|en`
- `/ayuda/hurry-match-arena/ranking-privado/?lang=es|en`

El catálogo selecciona ES por defecto y EN sólo con `lang=en`. No se envían identificadores de usuario ni datos de juego en las URLs. Las otras páginas existentes del estudio siguen en español. La política HMA acepta ahora `lang=en` para el enlace del pie de ayuda, sin editar el contenido legal.

## Arquitectura y edición

`ayuda/content.mjs` contiene juegos, categorías y artículos por ID estable. Cada artículo tiene slug, juego, categoría, estado editorial, fecha, relacionados, fuentes oficiales y contenido/SEO ES/EN. `render.mjs` comparte los componentes entre generador y navegador. `help.mjs` aporta búsqueda local, filtros y selección de idioma; no requiere servidor ni SDK. `help.css` está aislado bajo clases `help-*` y reutiliza fuentes, color y marca existentes.

No hay base de datos ni telemetría nueva. Las búsquedas se ejecutan sólo en memoria sobre `status: published`. Los borradores de ejemplo en las pruebas se excluyen de resultados y de rutas generadas. No añadir al catálogo entregado a navegador soluciones sin verificar: el filtro no debe tratarse como control de confidencialidad.

## Agregar un artículo sin cambiar Android

1. Agregar su entrada en `ARTICLES` de `content.mjs`, con ID único, referencias y ambas traducciones. Reutilizar las categorías y el juego o añadir un juego en `GAMES`.
2. Verificar la solución, fuentes y recursos antes de establecer `status: published`. Mantener borradores editoriales fuera del contenido público; no usar rutas de artículos inexistentes.
3. Ejecutar `node tools/build-help.mjs`. Esto escribe un `index.html` en cada ruta publicada. El centro y el buscador descubren el artículo automáticamente; no requieren otro APK.
4. Ejecutar `node tools/test-help.mjs`, `node --check ayuda/help.mjs`, `node --check ayuda/render.mjs`, `node --check ayuda/content.mjs` y las pruebas HTTP/visuales.
5. Revisar el diff y, sólo con autorización, hacer commit y push por el procedimiento habitual. Verificar las URLs públicas después del check de Cloudflare Pages.

Los IDs reconocidos por un enlace contextual específico de Unity sí necesitan existir en su contrato de enlaces; los artículos nuevos siempre son descubribles desde el hub/buscador sin cambiar la aplicación.

## SEO y accesibilidad

Las páginas generadas incluyen título, descripción, canonical, Open Graph y alternates ES/EN. La salida HTML por defecto contiene la guía completa en español y funciona sin JavaScript. EN y sus metadatos se seleccionan en cliente con `lang=en`, como el patrón bilingüe existente de privacidad; no se afirma renderizado servidor diferenciado para motores sin JavaScript. La guía tiene encabezados, enlaces descriptivos, campos etiquetados, estado de búsqueda accesible, foco visible y respeta movimiento reducido.

## Guía visual pendiente

El artículo usa un ejemplo HTML ilustrativo con nombres ficticios, no una captura de PGS ni datos personales. Los pasos son texto verificado contra las guías oficiales de Google el 2 de diciembre de 2026. No hay imágenes de Google fabricadas ni `src` rotos.

`tools/help-resources-pending.json` detalla cada captura real necesaria, su indicador, texto alternativo y anonimización. El propietario debe aportar esas capturas o permitir obtenerlas en un teléfono apropiado. La guía visual completa y la certificación Android permanecen pendientes. La ausencia de capturas se comunica explícitamente en la guía textual.

## Borradores editoriales (no publicados)

Preparar y verificar antes de crear rutas o enlaces públicos: GoogleSignIn (account), PracticeMode y CloudSynchronization (connection), MissingBalances (progress), PurchaseRecovery y RemoveAds (purchases), MultiplayerConnection (multiplayer), ReportIssue (technical). Este listado es un backlog, no instrucciones de resolución verificadas.

## Fuentes

- https://developer.android.com/games/pgs/leaderboards#public_and_social_leaderboards
- https://support.google.com/googleplay/answer/16562063

No se diagnostica privacidad con certeza por un rango ausente. No se pide hacer público el perfil para jugar o cobrar recompensas, ni se garantiza publicación inmediata en el ranking.


## Preview y MIME de módulos

Usar `py tools/serve-help.py --port 8038` y abrir `http://127.0.0.1:8038/ayuda/?lang=en`. El servidor se limita a loopback y asigna explícitamente `text/javascript; charset=utf-8` a módulos `.mjs`, evitando la asignación `text/plain` del registro MIME de algunos Windows. No basta con comprobar HTTP 200: un tipo no JavaScript bloquea idioma y buscador en el navegador.

`py tools/serve-help.py --check` verifica las tres respuestas MIME por HTTP y las rutas estáticas. El archivo raíz `_headers` contiene reglas exactas para esos tres módulos y conserva `nosniff`. Cloudflare Pages documenta este mecanismo para sobrescribir headers de assets estáticos: https://developers.cloudflare.com/pages/configuration/headers/. Este proyecto publica la raíz y no usa Pages Functions. La comprobación de los headers públicos tras el despliegue autorizado sigue pendiente; no se ha publicado para probarlo.


## Identidad visual oficial de HMA

La tarjeta del juego usa el icono oficial responsive (128/256/512 px) y la cabecera de ayuda HMA usa su logo transparente (480/960/1448 px), preservando alfa y proporción. La página dedicada del juego y su tarjeta de inicio usan el gráfico de funciones oficial, también incluido en Open Graph. Procedencia, tamaños y conservación de originales en el apéndice del 2 de diciembre de `HMA_ACTUALIZACION.md`. No se utiliza el recurso promocional generado para estas portadas.
