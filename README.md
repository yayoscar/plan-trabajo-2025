# Plan de Trabajo Academia - Landing Page 🎓

Landing page interactiva para el Plan de Trabajo de la Academia de Ciencia de Datos e Información DGETI, Ciclo 2025-2026.

## 🌟 Características

- ✨ Animaciones profesionales al hacer scroll
- 📱 Diseño completamente responsive (móvil, tablet, desktop)
- 🎨 Gradientes modernos y efectos visuales
- 🚀 Navegación suave entre secciones
- 📊 Contadores animados para indicadores
- 🎯 Sin dependencias externas (100% Vanilla JS, HTML, CSS)
- ⚡ Optimizado para rendimiento
- 🌐 Listo para publicar en servicios gratuitos

## 📁 Estructura del Proyecto

```
Plan de trabajo Academia Ciencia de Datos/
│
├── index.html          # Página principal
├── styles.css          # Estilos y animaciones
├── script.js           # Interactividad y animaciones
└── README.md          # Este archivo
```

## 🚀 Cómo Usar

### Visualización Local

1. **Abrir directamente en el navegador:**
   - Simplemente haz doble clic en `index.html`
   - O arrastra el archivo al navegador

2. **Usar un servidor local (recomendado):**
   
   **Opción 1: Python**
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Luego abre: http://localhost:8000
   ```
   
   **Opción 2: Node.js (si tienes instalado)**
   ```bash
   npx serve
   ```
   
   **Opción 3: VS Code**
   - Instala la extensión "Live Server"
   - Clic derecho en `index.html` → "Open with Live Server"

## 🌐 Publicar en Internet (GRATIS)

### Opción 1: GitHub Pages (Recomendado)

1. **Crear repositorio en GitHub:**
   - Ve a [GitHub](https://github.com) y crea una cuenta (si no tienes)
   - Crea un nuevo repositorio (nombre: `plan-academia` o similar)

2. **Subir archivos:**
   ```bash
   git init
   git add .
   git commit -m "Primer commit: Landing page Plan de Trabajo"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/plan-academia.git
   git push -u origin main
   ```

3. **Activar GitHub Pages:**
   - En tu repositorio, ve a `Settings` → `Pages`
   - En "Source" selecciona `main` branch
   - Guarda y espera unos minutos
   - Tu sitio estará en: `https://TU-USUARIO.github.io/plan-academia/`

### Opción 2: Netlify

1. **Visita [Netlify](https://www.netlify.com)**
2. **Arrastra la carpeta completa** a la zona de "Drop"
3. ¡Listo! Tu sitio estará publicado en segundos
4. URL automática: `https://nombre-aleatorio.netlify.app`
5. Puedes cambiar el nombre en la configuración

### Opción 3: Vercel

1. **Visita [Vercel](https://vercel.com)**
2. **Clic en "Import Project"**
3. **Arrastra la carpeta** o conecta con GitHub
4. ¡Publicado! URL: `https://nombre-proyecto.vercel.app`

### Opción 4: Cloudflare Pages

1. **Ve a [Cloudflare Pages](https://pages.cloudflare.com)**
2. **Crea una cuenta gratuita**
3. **Sube los archivos** por Git o directamente
4. URL: `https://nombre-proyecto.pages.dev`

## 🎨 Personalización

### Cambiar Colores

Edita las variables CSS en `styles.css` (líneas 5-15):

```css
:root {
    --primary-color: #2563eb;      /* Color principal */
    --secondary-color: #1e40af;    /* Color secundario */
    --accent-color: #3b82f6;       /* Color de acento */
    /* ... más colores ... */
}
```

### Modificar Contenido

Edita el archivo `index.html` directamente. Cada sección está claramente marcada con comentarios:

```html
<!-- Propósito -->
<section id="proposito" class="section section-light">
    <!-- Tu contenido aquí -->
</section>
```

### Ajustar Animaciones

En `script.js` puedes modificar:
- Velocidad de animaciones (línea con `duration`)
- Efectos de scroll (función `checkReveal`)
- Comportamiento de contadores (función `animateCounter`)

## 📱 Compatibilidad

- ✅ Chrome (últimas versiones)
- ✅ Firefox (últimas versiones)
- ✅ Safari (últimas versiones)
- ✅ Edge (últimas versiones)
- ✅ Navegadores móviles (iOS, Android)

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Estilos modernos, Grid, Flexbox, animaciones
- **JavaScript ES6**: Interactividad y animaciones
- **Sin frameworks**: 100% código nativo

## 📊 Secciones Incluidas

1. **Hero** - Presentación principal
2. **Propósito** - Por qué lo hacemos
3. **Alcance** - Qué abarca
4. **Objetivos** - Principal y específicos
5. **FODA** - Análisis completo
6. **Indicadores** - Metas y métricas
7. **Acciones** - Portafolio de acciones (timeline)
8. **Cronograma** - Tabla resumida
9. **Riesgos** - Mitigación
10. **Roles** - Responsabilidades
11. **Glosario** - Siglas y términos

## ⚡ Características Técnicas

- 🎯 **Zero dependencies**: No requiere npm, webpack, ni build tools
- 📦 **Tamaño pequeño**: ~50KB total
- 🚀 **Carga rápida**: Optimizado para rendimiento
- ♿ **Accesible**: Navegación por teclado, semántica HTML
- 📱 **Mobile-first**: Diseño responsive desde 320px
- 🎨 **Animaciones CSS**: Hardware-accelerated
- 🔍 **SEO-friendly**: Meta tags y estructura semántica

## 🎓 Uso Educativo

Este proyecto es ideal para:
- Presentaciones institucionales
- Planes de trabajo académicos
- Documentación de proyectos educativos
- Portafolios profesionales
- Reportes interactivos

## 📝 Licencia

Este proyecto es de uso libre para la Academia DGETI y fines educativos.

## 🤝 Contribuciones

Si deseas mejorar este proyecto:
1. Haz un fork del repositorio
2. Crea una rama para tu feature (`git checkout -b feature/mejora`)
3. Commit tus cambios (`git commit -m 'Añade nueva mejora'`)
4. Push a la rama (`git push origin feature/mejora`)
5. Abre un Pull Request

## 📞 Soporte

Para dudas o sugerencias sobre el contenido del Plan de Trabajo, contacta a la Academia de Ciencia de Datos DGETI.

---

**Desarrollado con ❤️ para la Academia de Ciencia de Datos e Información**  
**DGETI - Ciclo 2025-2026**

## 🎯 Tips de Publicación

### Para GitHub Pages (Más Detallado)

Si es tu primera vez con Git:

1. **Instalar Git:**
   - Windows: [git-scm.com](https://git-scm.com/)
   - Mac: Ya viene instalado o `brew install git`
   - Linux: `sudo apt install git`

2. **Configurar Git (solo primera vez):**
   ```bash
   git config --global user.name "Tu Nombre"
   git config --global user.email "tu@email.com"
   ```

3. **En la carpeta del proyecto:**
   ```bash
   # Inicializar repositorio
   git init
   
   # Agregar todos los archivos
   git add .
   
   # Confirmar cambios
   git commit -m "Primer commit"
   
   # Conectar con GitHub (reemplaza TU-USUARIO y NOMBRE-REPO)
   git remote add origin https://github.com/TU-USUARIO/NOMBRE-REPO.git
   
   # Subir archivos
   git branch -M main
   git push -u origin main
   ```

### Para Netlify (Sin Git)

1. Abre [Netlify](https://app.netlify.com/drop)
2. Arrastra toda la carpeta del proyecto
3. ¡Ya está publicado!
4. Para actualizar: arrastra de nuevo

## 🔧 Solución de Problemas

**Problema: Las animaciones no funcionan**
- Asegúrate de que `script.js` esté en la misma carpeta que `index.html`
- Verifica que no haya errores en la consola del navegador (F12)

**Problema: Los estilos no se aplican**
- Confirma que `styles.css` esté en la carpeta correcta
- Limpia la caché del navegador (Ctrl + Shift + R)

**Problema: La página no carga en GitHub Pages**
- Espera 5-10 minutos después de activar Pages
- Verifica que el archivo se llame exactamente `index.html`
- Revisa la configuración en Settings → Pages

## 🎨 Capturas Recomendadas

Para compartir tu proyecto, toma capturas de:
- 📸 Hero section (pantalla completa)
- 📸 Sección FODA (muestra el diseño de tarjetas)
- 📸 Timeline de acciones
- 📸 Vista móvil (responsive)

---

✨ **¡Disfruta de tu landing page interactiva!** ✨
