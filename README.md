# BIOBRICK landing

Landing page en React y Vite basada en el perfil comercial y el prototipo HTML de BIOBRICK.

## Desarrollo local

```bash
npm install
npm run dev
```

## Despliegue en Vercel

Publica esta carpeta como un repositorio independiente e impórtalo en Vercel. Deja **Root Directory** en la raíz del proyecto. Vercel usará `npm run build` y publicará `dist` mediante `vercel.json`.

## Contenido

- Los datos de contacto y el catálogo provienen de los archivos proporcionados.
- El carrusel inicial usa las seis imágenes WebP suministradas y mantiene fijo el texto de portada.
- Los enlaces de contacto usan WhatsApp, `mailto:` y `tel:`; no se almacena información del visitante.

## Estructura

- `src/components/`: elementos reutilizables de navegación, pie y tarjetas.
- `src/sections/`: bloques de contenido de la landing.
- `src/data/`: catálogo de servicios y filtros.
- `src/styles/`: estilos base, de componentes, secciones y reglas responsivas.
- `public/images/`: recursos visuales de BIOBRICK.

## Interacciones

- El encabezado permanece visible al desplazarse y permite cambiar entre tema claro y oscuro; la preferencia se guarda en el navegador.
- El botón flotante de WhatsApp abre un mensaje predefinido al número comercial. Al llegar al botón de cotización, ambos se unen visualmente.
- El botón para volver al inicio aparece al avanzar por la página.
