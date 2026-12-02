# TropicLab Games

Sitio estático en español para el estudio. No necesita instalar dependencias ni compilar.

## Ejecutar localmente

Abre `index.html` en un navegador moderno. Para probarlo por HTTP en Windows, desde esta carpeta ejecuta:

```powershell
py tools/serve-help.py --port 8000
```

Visita `http://127.0.0.1:8000`. Detén el servidor con `Ctrl+C`. El servidor incluido asigna MIME JavaScript a `.mjs`, necesario para el Centro de ayuda; `http.server` sin este ajuste puede bloquear los módulos en Windows.

## Configuración antes de publicar

Edita `SITE_CONFIG` al inicio de `app.js` para cambiar el nombre de marca, la ubicación, el dominio público (`productionUrl`), el correo de contacto y los enlaces de redes y tiendas. Los valores no confirmados se dejan vacíos; no se crean enlaces de contacto o perfiles falsos. Cuando `productionUrl` tenga un dominio aprobado, el sitio genera las etiquetas canonical y `og:url` para ambas páginas.

El formulario solo se habilita cuando `contactEmail` tiene una dirección verificada. Prepara un mensaje `mailto:` y deja que la persona lo revise y lo envíe desde su aplicación de correo; el sitio no afirma que el mensaje ya fue enviado. No hay backend configurado.

## Ilustraciones

Los originales proporcionados se conservan en `assets/images/`. Hurry Match Arena tiene una página propia en `juegos/hurry-match-arena/`, con el gráfico oficial del juego, una captura del menú y dos capturas reales de gameplay. El Centro de ayuda utiliza el icono y el logo transparente oficiales, con variantes responsive. Sus recursos están en `assets/images/hma/`. Las ilustraciones conceptuales antiguas de Hurry Match se conservan como archivo, pero ya no se muestran. La práctica interactiva y los seis poderes usan el atlas original del juego, con sus coordenadas de importación de Unity. El arte del metroidvania es conceptual y su pixel art debe mantenerse fiel, sin suavizado ni ampliación borrosa.

La procedencia de los recursos, las capturas incorporadas y la revisión previa al despliegue están en `HMA_ACTUALIZACION.md`. La actualización fue revisada y aprobada por el propietario para publicación.

## Política de privacidad

`privacidad.html` es una estructura editable, no una política aprobada. Completa la identidad responsable, los datos reales del alojamiento y formulario, proveedores, transferencias, conservación y canal de solicitudes. Revisa y aprueba el texto con asesoría adecuada antes de publicarlo. La política de privacidad de cada juego debe revisarse por separado a la luz de sus integraciones; este sitio no hace afirmaciones sobre los datos de los juegos.

## Pendiente para publicación

- Confirmar dominio y configurar canonical y `og:url`.
- Confirmar correo de contacto y enlaces oficiales de redes/tiendas.
- Revisar las capturas incorporadas de Hurry Match y aprobar la nueva página.
- Revisar y aprobar la política de privacidad del sitio; preparar políticas independientes para cada juego según sus integraciones.
- Validar el contenido legal y los datos de alojamiento/proveedores.

## Despliegue

El proyecto Cloudflare Pages `tropiclab-games-website` está conectado a este repositorio. La publicación se realiza mediante commit y push a `master`, después de revisión y aprobación. Comprobar que el check Cloudflare Pages del commit termine correctamente y verificar el sitio publicado. Ver `HMA_ACTUALIZACION.md` para el procedimiento y las validaciones.
