# 🌿 Restaurant El Huanacaxtle - Sitio Web Oficial

Un sitio web elegante, totalmente responsivo y con alto impacto visual diseñado para el restaurante campestre **El Huanacaxtle** ubicado en la carretera Culiacán-Guamúchil, Sinaloa.

El proyecto está construido usando **HTML5**, **CSS3 (Vanilla)** y **JavaScript**, ideal para ser alojado de forma **100% gratuita** en **GitHub Pages**.

---

## 🚀 Guía de Hospedaje en GitHub Pages (Paso a Paso)

GitHub Pages es un servicio gratuito de GitHub que te permite hospedar páginas estáticas directamente desde un repositorio. Sigue estos pasos sencillos para publicar tu sitio en vivo:

### Paso 1: Crear un Repositorio en GitHub
1. Inicia sesión en tu cuenta de [GitHub](https://github.com/). Si no tienes una, crea una cuenta gratis.
2. Haz clic en el botón **"New"** (Nuevo) en la sección de repositorios.
3. Nombra tu repositorio (por ejemplo: `el-huanacaxtle`).
4. Déjalo como **Public** (Público).
5. No marques ninguna opción de inicialización (como agregar un README o .gitignore).
6. Haz clic en **"Create repository"** (Crear repositorio).

### Paso 2: Subir los Archivos de tu Proyecto
Puedes subir los archivos usando la terminal de Git (recomendado) o directamente arrastrando los archivos en la web de GitHub.

#### Método con Git (Terminal):
Abre una terminal (PowerShell, CMD, o Git Bash) dentro de la carpeta `el-huanacaxtle` y ejecuta los siguientes comandos:

```bash
# Inicializar el repositorio local
git init

# Agregar todos los archivos (HTML, CSS, JS e Imágenes)
git add .

# Hacer el primer commit
git commit -m "Commit inicial: Sitio web de Restaurant El Huanacaxtle"

# Cambiar el nombre de la rama principal a main
git branch -M main

# Vincular tu repositorio local con el repositorio de GitHub
# (Reemplaza TU_USUARIO y TU_REPOSITORIO con tus datos reales)
git remote add origin https://github.com/TU_USUARIO/TU_REPOSITORIO.git

# Subir los archivos a GitHub
git push -u origin main
```

#### Método Web (Arrastrar y Soltar):
1. En la página de tu repositorio recién creado en GitHub, haz clic en el enlace que dice **"uploading an existing file"** (subir un archivo existente).
2. Selecciona y arrastra todos los archivos de la carpeta (`index.html`, `styles.css`, `script.js` y la carpeta `images`) al cuadro de carga.
3. Haz clic en **"Commit changes"** (Confirmar cambios) en la parte inferior.

### Paso 3: Activar GitHub Pages
1. Dentro de tu repositorio en GitHub, ve a la pestaña **"Settings"** (Configuración) en el menú superior.
2. En la barra lateral izquierda, busca la sección **"Code and automation"** (Código y automatización) y haz clic en **"Pages"** (Páginas).
3. En la sección **"Build and deployment"** -> **"Source"**, asegúrate de que esté seleccionado **"Deploy from a branch"** (Desplegar desde una rama).
4. Abajo en **"Branch"** (Rama), cambia `None` por **`main`** (o la rama correspondiente) y mantén la carpeta en **`/(root)`**.
5. Haz clic en el botón **"Save"** (Guardar).

### Paso 4: ¡Tu Sitio Está En Vivo!
* Espera de 1 a 2 minutos.
* Recarga la pestaña de **Pages**. Verás un cuadro verde arriba que dice:
  > **Your site is live at:** `https://TU_USUARIO.github.io/TU_REPOSITORIO/`
* ¡Haz clic en el enlace para abrir tu sitio web oficial!

---

## 🛠️ Tecnologías Utilizadas

- **Estructura Semántica**: HTML5 moderno con etiquetas SEO optimizadas para buscadores.
- **Estilos a la Medida (CSS3)**: Sistema de diseño personalizado con variables de color HSL cálidas (colores terracota, crema, verde bosque), tipografía web moderna (Playfair Display & Outfit), animaciones micro-interactivas y diseño 100% responsivo para móviles, tablets y computadoras.
- **Interactividad (JavaScript)**:
  - Scrollspy para destacar la sección activa en el menú de navegación superior.
  - Pestañas dinámicas para navegar entre categorías del menú gastronómico.
  - Validación y simulación interactiva con animación de éxito del formulario de contacto/reservaciones.
  - **Mapa Interactivo Leaflet.js**: Se integra un mapa dinámico con un pin verde personalizado que apunta a las coordenadas exactas de la carretera Culiacán-Guamúchil Km 12.5 (no requiere de API Keys pagadas).
