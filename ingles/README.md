# Tuki, inglés hablando

App instalable (PWA) para aprender inglés desde cero, en español. No necesita compilación.

- **Aprender:** 10 unidades, 30 lecciones y 10 retos (180 palabras y 120 frases).
- **Hablar:** 6 conversaciones guiadas por voz y una charla libre con IA (opcional).
- **Repasar:** repaso espaciado de las palabras vistas.
- **Yo:** racha, puntos, logros y ajustes.

El contenido está en `data.js`. El progreso se guarda en el móvil.

## Activar la charla con IA

En el proyecto de Vercel, añade dos variables de entorno y vuelve a desplegar:

- `ANTHROPIC_API_KEY`: clave de la API de Anthropic (tiene coste por uso).
- `INGLES_CODIGO`: una contraseña que inventes. Se escribe en la app, en «Yo», para que nadie más gaste tu saldo.

## Probar en local

`npm test` ejecuta las pruebas. `npx vercel dev` abre la app en `/ingles/`.
