# Solicitudes de eliminación HMA

Preparado localmente. No publicado por esta tarea.

Página: `privacy/hurry-match-arena/delete-account/index.html`. URL pública prevista: `https://tropiclabgames.com/privacy/hurry-match-arena/delete-account/`.

Contacto reutilizado del sitio: `contacto@tropiclabgames.com`. El botón abre el cliente de correo y no afirma que haya enviado una solicitud. El contenido funciona sin JavaScript. La política de privacidad enlaza esta página en español e inglés.

Antes de publicar, revisar plazos de conservación, confirmar recepción del correo y asignar responsable que verifique la titularidad y atienda solicitudes. El backend/juego tiene implementación nueva pendiente de despliegue y requiere una siguiente versión del AAB; por ello la página dice «en las versiones que incluyen la función» y ofrece el correo para versiones anteriores.

No borrar cuentas por un apodo público. El operador utiliza el procedimiento autenticado descrito en `Docs/Privacy/HMA-Account-Deletion-Implementation.md` del proyecto HMA. Analytics, datos independientes de Google Play, logs y copias de proveedores requieren el tratamiento específico descrito allí.

Comprobaciones locales:

```text
node tools/test-deletion.mjs
node tools/test-help.mjs
```

Tras publicar, comprobar respuesta HTTPS 200 de la URL y CSS, presentación móvil, enlace de correo y enlaces desde privacidad. Solo entonces pegar la URL en Seguridad de los datos de Google Play.
