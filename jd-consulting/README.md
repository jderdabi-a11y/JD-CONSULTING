# Jalal DERDABI — Página Web de Consultoría

## INSTRUCCIONES RÁPIDAS

### 1. Instalar Node.js
- Ve a: https://nodejs.org
- Descarga la versión LTS (botón verde grande)
- Ejecuta el instalador y haz clic en "Next" en todo
- IMPORTANTE: Reinicia el ordenador después de instalar

### 2. Personalizar tu WhatsApp y email
- Abre el archivo `src/App.jsx` con el Bloc de notas
- Busca la línea 3: `const WA = "https://wa.me/212600000000...`
- Cambia 212600000000 por tu número real (ej: 212612345678)
- Busca la línea 4: `const EMAIL = "jalal@jdeveloppement.ma";`
- Cambia el email por el tuyo
- Guarda el archivo (Ctrl+S)

### 3. Probar en tu ordenador
Abre PowerShell (busca "PowerShell" en Windows), navega a la carpeta del proyecto y ejecuta:
```
cd C:\Users\TU-USUARIO\Desktop\jd-consulting
npm install
npm run dev
```
Se abrirá en tu navegador en http://localhost:5173

### 4. Subir a GitHub
- Crea cuenta en https://github.com
- Instala GitHub Desktop: https://desktop.github.com
- En GitHub Desktop: File > Add Local Repository > selecciona esta carpeta
- Si dice que no es un repo, haz clic en "Create a Repository"
- Haz clic en "Publish Repository" (arriba)

### 5. Publicar en Vercel (GRATIS)
- Ve a https://vercel.com
- Haz clic en "Sign Up" con tu cuenta de GitHub
- Haz clic en "Add New Project"
- Selecciona "jd-consulting" de la lista
- Haz clic en "Deploy"
- ¡LISTO! Tu página estará en: https://jd-consulting.vercel.app
