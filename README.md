# Portafolio Profesional — Manuel Fabrizzio Risco Gil

Aplicación web desarrollada con **Angular 22**, **TypeScript**, **Tailwind CSS v4** y **Angular SSR / Prerendering**, diseñada para presentar el perfil profesional de **Manuel Fabrizzio Risco Gil — Desarrollador de Software** junto con páginas individuales de documentación técnica para cada proyecto.

## Requisitos del entorno

- **Node.js:** `>= 22` (verificado con `v24.18.0`)
- **npm:** `>= 10` (verificado con `11.16.0`)

## Comandos principales

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo (CSR con recarga en vivo)
npm start

# Ejecutar pruebas unitarias (Vitest)
npx ng test --watch=false

# Compilación de producción (incluye SSR y prerenderizado estático de rutas)
npm run build

# Ejecutar el servidor SSR compilado en producción (por defecto en http://localhost:4000)
npm run serve:ssr:mi-portafolio
```

## Rutas implementadas y prerenderizadas

- `/` — Página principal (Hero, Sobre mí, Stack tecnológico, Proyectos destacados, Experiencia profesional, Educación y Contacto)
- `/proyectos/eco-pizza` — Eco Pizza — Plataforma Web E-commerce y Gestión Comercial
- `/proyectos/notificaciones-stock` — Sistema de Notificaciones de Stock — Tecnofilm
- `/proyectos/reconocimiento-emociones` — Reconocimiento de Emociones Faciales con CNN
- `/proyectos/sistema-documental` — Sistema de Gestión Documental

## Cómo completar datos reales y capturas

1. **Datos de contacto y enlaces:**
   Edita `CONTACT_CONFIG` en `src/app/core/data/portfolio.data.ts`, reemplazando los valores de correo, GitHub, LinkedIn y WhatsApp y cambiando `isPlaceholder` a `false`.
2. **Currículum Vitae (PDF):**
   Coloca tu archivo en `public/documents/cv-manuel-risco.pdf`. El botón **Descargar CV** detecta automáticamente cuando el PDF está disponible.
3. **Capturas reales de proyectos:**
   Agrega tus imágenes (`.webp` o `.avif`) dentro de `public/images/projects/<slug>/` y actualiza `coverIsPlaceholder: false` y `isPlaceholder: false` en el proyecto correspondiente dentro de `src/app/core/data/projects.data.ts`.

## Despliegue en Render

El repositorio incluye `render.yaml` configurado para **Render Web Service (Node.js + SSR)**:

- **Build Command:** `npm ci && npm run build`
- **Start Command:** `npm run serve:ssr:mi-portafolio`
- `src/server.ts` escucha automáticamente la variable de entorno `PORT` asignada por Render.
