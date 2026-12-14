# DevSebas — Portafolio personal

![Vista previa del portafolio](img/og-image.jpg)

Portafolio de **Sebastián Rodríguez (DevSebas)**, desarrollador Full Stack Junior con enfoque en Backend (Python, Flask, SQL) y ciberseguridad.

🌐 **Sitio en vivo:** [devsebas.tech](https://devsebas.tech)

## Características

- Diseño oscuro responsive, estilo "terminal", con fondo animado tipo matrix.
- **Bilingüe ES / EN** con un sistema de traducción propio en JavaScript (`data-i18n`).
- Efecto *typewriter* en el hero, cursor personalizado y animaciones de aparición al hacer scroll (respetando `prefers-reduced-motion`).
- Sección de experiencia en línea de tiempo y habilidades agrupadas por área.
- Proyectos destacados con capturas y enlaces a demo y repositorio.
- Certificaciones con filtro por categoría.
- Formulario de contacto con [Web3Forms](https://web3forms.com/): validación nativa, trampa anti-spam (*honeypot*), tiempo máximo de espera y mensajes de estado traducidos.
- Metadatos SEO, Open Graph y Twitter Card para previews al compartir el enlace.

## Tecnologías

HTML5 · CSS3 (variables, Grid, Flexbox) · JavaScript vanilla · Tabler Icons · Google Fonts (Barlow, Barlow Condensed, Fira Code)

**Despliegue:** Vercel, con dominio propio.

## Estructura

```
portfolio-devsebas/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── main.js      # interacciones, animaciones, formulario
│   └── i18n.js      # traducciones ES / EN
├── img/             # imágenes, favicon y avatar
└── docs/            # CV en PDF
```

## Ejecutar en local

1. Clona el repositorio:
   ```bash
   git clone https://github.com/CodeBySebas/portfolio-devsebas.git
   cd portfolio-devsebas
   ```
2. Abre la carpeta en VS Code y ejecuta `index.html` con la extensión **Live Server**, o abre el archivo directamente en el navegador.

No requiere instalación de dependencias ni paso de build.

## Formulario de contacto

El formulario envía los mensajes con Web3Forms. La clave de acceso (`access_key`) es pública por diseño. Si haces un fork, crea tu propia clave en [web3forms.com](https://web3forms.com/) y reemplaza el valor del campo oculto `access_key` en `index.html`.

## Contacto

- 📧 sr.mariano13@gmail.com
- 💼 [LinkedIn](https://www.linkedin.com/in/sebastian-rodriguez-mariano-16883b383)
- 🐙 [GitHub](https://github.com/CodeBySebas)

---

© 2026 Sebastián Rodríguez. Todos los derechos reservados.
