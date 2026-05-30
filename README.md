# Con Amor y Arte · On Stage

Web one-page de la compañía **Con Amor y Arte**, actividades extraescolares de teatro musical para colegios.

## 🎭 Stack

Sitio estático sin frameworks — solo HTML + CSS + un poco de JavaScript vanilla. Pensado para desplegarse en cualquier host estático (Vercel, Netlify, GitHub Pages…).

## 📂 Estructura

```
index.html         · Landing one-page
logo.png           · Logo principal (transparente)
logo-white.png     · Versión clara para fondos oscuros
team/              · Retratos del equipo docente
  julen.jpg
  cintia.jpg
  dani.jpg
  laura.jpg
```

Los scripts `clean-logo.js`, `invert-logo.js` y `process-team.js` son utilidades de
build que se usaron una sola vez para procesar las imágenes (recorte inteligente,
sharpen, exportación). No se ejecutan en runtime.

## 🚀 Desarrollo local

Abre `index.html` directamente en el navegador o sirve la carpeta con cualquier
servidor estático:

```bash
npx serve .
```

## 📬 Formulario de contacto

El formulario usa [FormSubmit](https://formsubmit.co) (sin servidor). La primera
vez que se envíe, llegará un correo de activación a `conamoryarte@hotmail.com`
que debe confirmarse. A partir de ahí, los mensajes llegan a la bandeja de entrada.

## ☁️ Deploy

Conectado a Vercel — cada push a `main` despliega automáticamente.
