# Web de RESTAMUDA

Web estática en francés (principal), español, árabe e inglés. No necesita instalar dependencias, solo Node.js.

```
node build.mjs     # genera la web en dist/
```

Abre `dist/index.html` en el navegador para verla.

## Qué editar

- `config.json`: número de WhatsApp, email, dirección y horario.
- `src/content.mjs`: todos los textos, por idioma.
- `src/style.css`: colores y diseño.
- `assets/`: logo y fotos. Son fotos de banco (ver `assets/FOTOS.md`); para usar las tuyas, guárdalas con el mismo nombre.

## Antes de publicar

Mientras `whatsapp` esté vacío en `config.json`, la web es un borrador: muestra un aviso y pide a Google que no la indexe. Los botones abren WhatsApp sin destinatario. Al escribir el número (por ejemplo `"+212 6..."`), todo eso cambia solo al volver a generarla.

No menciones ONSSA, HACCP ni ISO hasta que la autorización o el sistema estén en vigor.

## Publicar en Vercel

Crea un proyecto con este repositorio y elige `restamuda` como **Root Directory**. Después añade el dominio `restamuda.com` y copia en Zoho los registros DNS web que indique Vercel. No toques los registros MX, SPF ni DKIM: son los del correo.
