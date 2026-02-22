# Guía de Despliegue en GitHub Pages (Cuenta Institucional)

Para presentar este proyecto en clase, sigue estos pasos para subirlo a tu cuenta institucional.

### 1. Preparación en GitHub
1. Inicia sesión en tu cuenta de GitHub institucional.
2. Crea un nuevo repositorio (ejemplo: `unidad-uno-redes`).
3. **IMPORTANTE**: No inicialices con README (ya hemos creado uno).

### 2. Comandos en tu Terminal
Abre la terminal en la carpeta de tu proyecto (`paginaclase1`) y ejecuta:

```bash
# Inicializar Git
git init

# Agregar todos los archivos
git add .

# Realizar el primer commit
git commit -m "Versión final terminada y depurada"

# Vincular con tu repositorio institucional
# Reemplaza [USUARIO] y [REPOSITORIO] con tus datos reales
git remote add origin https://github.com/[USUARIO]/[REPOSITORIO].git

# Subir los archivos
git branch -M main
git push -u origin main
```

### 3. Activar GitHub Pages
1. Ve a la pestaña **Settings** de tu repositorio en GitHub.
2. En el menú lateral izquierdo, haz clic en **Pages**.
3. En la sección "Build and deployment", asegúrate de que esté seleccionado "Deploy from a branch".
4. Selecciona la rama `main` y la carpeta `/ (root)`. Haz clic en **Save**.
5. Espera un par de minutos y GitHub te dará una URL (ej: `https://[USUARIO].github.io/[REPOSITORIO]/`).

¡Listo! Esa es la URL que podrás mostrar en clase.
