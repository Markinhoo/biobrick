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
- El carrusel inicial usa seis imágenes horizontales en escritorio y diez imágenes verticales optimizadas en celular; el texto de portada permanece fijo.
- Los enlaces de contacto usan WhatsApp, `mailto:` y `tel:`; no se almacena información del visitante.

## Estructura

- `src/components/`: elementos reutilizables de navegación, pie y tarjetas.
- `src/sections/`: bloques de contenido de la landing.
- `src/data/`: catálogo de servicios y filtros.
- `src/styles/`: estilos base, de componentes, secciones y reglas responsivas.
- `public/images/`: recursos visuales de BIOBRICK.

## Interacciones

- El encabezado permanece visible al desplazarse. El sitio usa tema oscuro y, en celular, una barra inferior fija reúne la navegación y WhatsApp.
- En escritorio, el botón flotante de WhatsApp abre un mensaje predefinido al número comercial y se une visualmente al botón de cotización. En celular, WhatsApp está fijo en la barra inferior.
- El botón para volver al inicio aparece al avanzar por la página.
