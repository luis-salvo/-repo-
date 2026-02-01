# Sitio web - Nuestra Boda

Sitio estático básico para invitar a tus invitados y recoger RSVP.

Archivos principales:
- index.html
- css/styles.css
- js/script.js
- assets/hero.svg

Cómo abrir localmente:

- Abrir `index.html` en el navegador.
- O bien, servir con un servidor simple (recomendado para evitar restricciones de CORS en algunas extensiones):

```bash
# desde la carpeta del proyecto
python -m http.server 8000
# luego abrir http://localhost:8000
```

Despliegue rápido (GitHub Pages):
1. Inicializa un repositorio git en la carpeta.
2. Sube al repositorio GitHub.
3. En GitHub, activa Pages desde la rama `main` (o `gh-pages`).

Siguientes pasos sugeridos:
- Añadir fotos y una galería.
- Integrar un backend para almacenar RSVP (opcional).
- Personalizar estilos y textos.

Netlify Forms — despliegue y pruebas
---------------------------------

Este proyecto ya incluye un formulario compatible con Netlify Forms (`data-netlify="true"`). Pasos para desplegar y probar:

1) Desplegar en Netlify

	- Crea un repositorio Git (si aún no lo tienes):

		```bash
		git init
		git add .
		git commit -m "Initial wedding festival site"
		# crea repo en GitHub y push
		git remote add origin <url-del-repo>
		git push -u origin main
		```

	- En Netlify: "New site from Git" → conecta tu repo → Publish directory: `/` (sitio estático). Netlify detectará las formas automáticamente.

2) Probar localmente con Netlify CLI

	- Instala Netlify CLI (requiere Node.js):

		```bash
		npm install -g netlify-cli
		netlify login
		netlify dev
		```

	- `netlify dev` sirve el sitio y procesa formularios como Netlify lo haría en el entorno de producción. Abre `http://localhost:8888` y envía un RSVP. En el panel de Netlify verás la entrada en *Forms*.

3) Comprobaciones rápidas

	- Si no quieres desplegar aún, las respuestas también se guardan en `localStorage`. Para verlas, abre la consola del navegador y ejecuta:

		```js
		JSON.parse(localStorage.getItem('rsvp-submissions') || '[]')
		```

	- Para evitar spam básico el formulario usa un honeypot (`bot-field`).

Notas

- Si prefieres que el formulario envíe un correo a una dirección concreta, podemos integrar una función serverless (Netlify Functions) o usar un servicio de email API.
- Cuando quieras, puedo preparar el repo con `netlify.toml` y ejemplo de `deploy` script o crear una rama `gh-pages` para GitHub Pages.
 - He añadido un ejemplo de función serverless `functions/notify.js` que reenvía el RSVP a través de SendGrid.

Configurar env vars para la función (SendGrid)
-------------------------------------------

La función requiere que establezcas estas variables en Netlify (Site settings → Build & deploy → Environment):

- `SENDGRID_API_KEY` — tu clave de SendGrid
- `SENDER_EMAIL` — dirección desde la que se envía (p. ej. no-reply@tudominio.com)
- `RECIPIENT_EMAIL` — dirección que recibirá las notificaciones (tu correo)

Prueba local con `netlify dev`:

```bash
npm install -g netlify-cli
netlify login
netlify dev
```

Luego, enviando el formulario en `http://localhost:8888` la función `notify` intentará usar SendGrid y Netlify Forms almacenará la entrada también.

¡Felicidades y que tengáis un día inolvidable!