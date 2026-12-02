# Hurry Match Arena — revisión del sitio

Fecha: 1 de diciembre de 2026. Estado: revisión aprobada por el propietario; publicación autorizada el 1 de diciembre de 2026.

## Alcance

La tarjeta de Hurry Match en el inicio ahora lleva a `/juegos/hurry-match-arena/`. La página explica selección por tres toques, cambio de color, cascadas, presión del tablero y los seis poderes. Incluye una práctica interactiva, laboratorio, skins y misiones, una captura del menú y dos capturas de gameplay proporcionadas por el propietario. No anuncia lanzamiento ni enlaces de descarga no confirmados.

El artículo, imágenes, datos de la galería y estilos originales del metroidvania se conservan. Los estilos nuevos se limitan a `.hma-page`, `.hma-home-card` y clases `hma-*`. Los recursos conceptuales antiguos de Hurry Match siguen en disco, pero no se usan en el sitio.

## Fuentes del juego

Proyecto actual: `C:/Users/USUARIO/HurryMatchArenaV2`. La copia en `Documents/GitHub/HurryMatchArenaV2` contiene recursos anteriores y no se usó como fuente de las imágenes finales.

- `Assets/Prefabs/Gem.prefab` y `Assets/Resources/Skins/Gems.asset` referencian el atlas `Assets/Art/Gems/Skins/gemas_formas_v2.png` (GUID `8824ea44e5cc7c44baad9b9cb0449bb2`).
- `hma-sprites.css` utiliza las coordenadas de los seis frames intactos `_0` del `.png.meta`. El PNG se copia sin alterar. No se utiliza el atlas de Crystal Alchemy.
- `Docs/HurryMatchArena_Tutorial_Refresh_Report_For_ChatGPT.md` y el código de `SelectionModel`/`GameEngine` respaldan la selección de tres gemas no adyacentes y la resolución inmediata al tercer toque.
- `Docs/HurryMatchArena_Current_Status_For_ChatGPT.md`, `Docs/HMA_MainMenu_V2.md` y los sistemas actuales de colecciones respaldan laboratorio, skins y misiones. Estos documentos se consultaron como evidencia del producto.
- `assets/images/hma/menu-actual.png` es copia de `Docs/UI/MainMenuV2/menu-real.png`. Es una captura de Unity Editor, no una captura certificada de la última build Android.

## Capturas incorporadas

Las dos imágenes proporcionadas por el propietario el 1 de diciembre de 2026 se copiaron sin recortes, retoques ni regeneración:

- `Downloads/Partida en curso.jpeg` → `assets/images/hma/partida-en-curso.jpeg` (720 × 1600): partida con las gemas actuales, HUD y barra de poderes.
- `Downloads/Poder activo.jpeg` → `assets/images/hma/poder-activo.jpeg` (720 × 1600): potenciador azul activo con efectos de hielo.

Reemplazan los dos placeholders de la galería. Cada captura se abre a tamaño completo desde su enlace y conserva toda la interfaz. La galería mantiene marcos de igual altura con `object-fit: contain`, sin cortar las capturas de proporciones distintas.

## Arte generado

Herramienta: generador de imágenes integrado, sin CLI. Referencia: atlas actual `gemas_formas_v2.png`; solo se usaron las formas intactas de la primera columna. La imagen anterior basada en recursos viejos se descartó y no se incorporó al sitio.

Archivo final: `assets/images/hma/portada-promocional.png`. Se utiliza en la tarjeta del inicio y en la portada de la página. Está identificado como arte promocional.

Prompt final:

```text
Use case: ads-marketing. Asset type: wide promotional website artwork for Hurry Match Arena. Reference: supplied sprite sheet is the CURRENT actual game art. Use ONLY the INTACT gems from the FIRST COLUMN as shape and appearance references: red beveled square ruby, blue teardrop sapphire, green rectangular emerald, yellow triangle, purple hexagon and orange round faceted gem. The other columns are destruction frames and must NOT be reproduced. Compose these six distinct glossy crystal gems floating dynamically with strong depth, centered in an elegant midnight navy environment with restrained cyan/magenta arcade glow and tiny sparks. Keep gem silhouettes and colors faithful to first-column references, premium polished arcade mobile-game finish. Landscape 3:2, main objects within center safe area for 16:9 crops. No text, no logo, no phone, no board, no UI, no characters, no map, no extra shapes. Promotional composition rather than simulated gameplay.
```

## Publicación y Cloudflare Pages

El sitio es estático y publica mediante la integración GitHub de Cloudflare Pages. Repositorio: `https://github.com/stalin51/tropiclab-games-website.git`; rama de producción utilizada: `master`; proyecto Pages: `tropiclab-games-website`. La comprobación Cloudflare Pages del commit anterior `ddcbca5783e200931442dd32357c4391284afffb` confirmó un despliegue exitoso.

Procedimiento: revisar el diff, validar recursos y enlaces y ejecutar `node --check app.js`, `node --check hma.js` y `git diff --check`. Tras la aprobación del propietario, hacer commit y push a `master`. Esperar a que la comprobación Cloudflare Pages del nuevo commit termine con `success` y verificar la página del juego y sus imágenes en el sitio publicado. No requiere compilación ni migración de hosting. Un push a la rama de producción puede publicar de inmediato.

## Revisión local

Desde esta carpeta: `py -m http.server 8037 --bind 127.0.0.1`. Abrir `http://127.0.0.1:8037/juegos/hurry-match-arena/`. No requiere dependencias ni build.

Se revisaron en navegador escritorio y viewport móvil de 390 × 844: portada, sprites actuales, práctica de selección, reinicio al cambiar de color, match al tercer toque, reinicio del ejemplo, menú móvil, galería y apertura/cambio/cierre de la galería conceptual del metroidvania. La práctica no mostró errores en consola. La comprobación HTTP de rutas, archivos y fragmentos, la sintaxis de JavaScript y la comparación del bloque del metroidvania se completaron antes de publicar.

## Reto editorial de los 18.000 puntos

Por indicación del propietario, los textos del inicio y la página desafían a alcanzar y superar 18.000 puntos. La dificultad de esa marca y la intensificación de la música proceden de su experiencia con el juego. Se presenta como un reto editorial, sin afirmar porcentajes de jugadores, récord oficial ni un desbloqueo o cambio de velocidad al alcanzar exactamente esa puntuación. Se conserva el estado en desarrollo y los botones llevan al reto y a la explicación, sin simular una descarga disponible.


## Recursos oficiales del propietario — integración local del 2 de diciembre de 2026

Esta sección documenta una nueva candidata local; no amplía las autorizaciones de publicación de secciones históricas. No se hizo commit, push ni despliegue para esta integración.

El propietario suministró tres PNG oficiales en Downloads. Se conservan intactos allí y no se regeneraron con IA ni se modificaron creativamente. El proceso de optimización produjo versiones WebP; las versiones completas conservan los píxeles decodificados y el alfa del original según la verificación de conversión del principal. Las variantes reducidas son para descarga responsive, sin recortar ni rediseñar.

| Original del propietario | Recurso web completo | Dimensiones | Bytes WebP | Variantes responsive |
| --- | --- | --- | ---: | --- |
| GraficoDeFunciones.png | assets/images/hma/feature-graphic.webp | 1024 × 500 | 854874 | feature-graphic-640.webp: 379328 bytes |
| LogoApp512x512.png | assets/images/hma/app-icon.webp | 512 × 512 | 404124 | app-icon-128.webp: 37212 bytes; app-icon-256.webp: 122268 bytes |
| LogoFondoTransparente.png | assets/images/hma/logo-transparent.webp | 1448 × 1086, alfa real | 1416768 | logo-transparent-480.webp: 221230 bytes; logo-transparent-960.webp: 724624 bytes |

Uso: gráfico de funciones oficial en la portada de la página dedicada HMA y en la tarjeta HMA del inicio; icono oficial en la tarjeta del juego dentro del Centro de ayuda; logo transparente en la cabecera de la ayuda HMA. `object-fit: contain` conserva los logos completos, se desactiva el zoom de hover que pudiera recortarlos y se usan `srcset`/`sizes` para no descargar por defecto el logo completo de 1,4 MB en móviles. El logo transparente es decorativo junto al encabezado accesible con el nombre del juego; no duplica el anuncio para lectores de pantalla.

Se añaden metadatos Open Graph con el gráfico oficial a la página HMA y las rutas de ayuda. El recurso promocional generado anterior queda en disco como archivo, pero ya no ocupa esas portadas. Las capturas reales del menú/gameplay, el atlas de gemas, los sprites de poderes y la práctica interactiva permanecen intactos. El branding del estudio TropicLab Games no se sustituye por el del juego.

Validaciones locales: generador de las tres páginas de ayuda; pruebas de contenido, rutas bilingües, búsqueda/drafts y reutilización para otro juego; sintaxis JS; recursos presentes y dimensiones; diff check. Revisión visual final y publicación pública pendientes de la validación del principal y autorización correspondiente.


## Autorización Centro de Ayuda y recursos oficiales — 2 de diciembre de 2026

El propietario revisó el sitio local y autorizó expresamente su publicación. Incluye el centro ES/EN, la guía textual de privacidad de ranking (con capturas reales pendientes claramente indicadas), navegación de soporte y los tres recursos oficiales optimizados. La guía visual completa no se declara certificada. Publicar por commit/push a master y verificar Cloudflare Pages, rutas HTTPS, módulos, recursos e idiomas. No autoriza publicar Android ni alterar backend.
