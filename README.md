# Portafolio Profesional — Fabrizzio Risco

Aplicación web desarrollada con **Angular 22**, **TypeScript**, **Tailwind CSS v4** y **Angular SSR / Prerendering**, orientada a presentar el perfil profesional de **Manuel Fabrizzio Risco Gil — Ingeniero de Sistemas** junto con páginas dedicadas para cada sistema desarrollado.

## Requisitos del entorno

- **Node.js:** `>= 22` (verificado con `v24.18.0`)
- **npm:** `>= 10` (verificado con `11.16.0`)

## Comandos principales

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo
npm start

# Ejecutar pruebas unitarias (Vitest)
npx ng test --watch=false

# Compilación de producción (SSR y prerenderizado estático de rutas)
npm run build

# Ejecutar el servidor SSR compilado en producción (http://localhost:4000)
npm run serve:ssr:mi-portafolio
```

## Rutas implementadas y prerenderizadas

- `/` — Página principal (Inicio, Sobre mí, Stack tecnológico, Sistemas Desarrollados, Experiencia profesional, Educación y Contacto)
- `/proyectos/eco-pizza` — Eco Pizza — Plataforma Web E-commerce y Gestión Comercial
- `/proyectos/notificaciones-stock` — Sistema de Notificaciones de Stock — Tecnofilm
- `/proyectos/sistema-documental` — Sistema de Gestión Documental

## Cómo agregar capturas y videos reales

1. **Currículum Vitae (PDF):**
   El archivo actual está en `public/documents/CV_Manuel_Risco.pdf`.
2. **Videos demostrativos de proyectos:**
   Guarda tus videos `.mp4` en `public/videos/projects/<slug>/demo-principal.mp4` y cambia `isPlaceholder: false` en `videos` dentro de `src/app/core/data/projects.data.ts`.
3. **Capturas reales de proyectos:**
   Agrega tus imágenes (`.webp` o `.avif`) dentro de `public/images/projects/<slug>/` y actualiza `coverIsPlaceholder: false` / `isPlaceholder: false` en `src/app/core/data/projects.data.ts`.

## Despliegue en Render

El repositorio incluye `render.yaml` configurado para **Render Web Service (Node.js + SSR)**:

- **Build Command:** `npm ci && npm run build`
- **Start Command:** `npm run serve:ssr:mi-portafolio`
- `src/server.ts` escucha automáticamente la variable de entorno `PORT` asignada por Render.
