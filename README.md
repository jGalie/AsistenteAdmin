# Landing page de Julieta I. Gauna

Proyecto React con TypeScript, Tailwind CSS y Vite.

## Ejecutar con Live Server en VS Code

1. Abrir esta carpeta (`AsistenteAdmin`) como carpeta de trabajo en VS Code.
2. Instalar dependencias con `npm ci` si aún no están instaladas.
3. Ejecutar `npm run build`. Esto genera `dist/index.html`, JavaScript y CSS compilados, y copia las imágenes de `public`.
4. Iniciar Live Server con **Go Live** y abrir http://127.0.0.1:5500/.

La configuración de `.vscode/settings.json` hace que Live Server sirva `dist` en el puerto 5500. Si ya estaba iniciado, detenerlo y volverlo a iniciar para aplicar la configuración. Abrir la URL raíz, sin `/dist` ni `/src`.

Para actualizar la compilación al editar los archivos, dejar `npm run build:watch` ejecutándose en una terminal mientras se usa Live Server.

El `index.html` de la raíz es la entrada de Vite: no se debe servir directamente con un servidor estático porque carga TypeScript/JSX e imports que requieren compilación. El HTML listo para el navegador se genera en `dist/index.html`; no editarlo manualmente.

## Desarrollo con Vite

También se puede ejecutar `npm run dev` y abrir la URL que indique Vite. En este modo Vite transforma los archivos y actualiza la página automáticamente.

Diseño original: https://www.figma.com/design/xXezNriLid85d6D8CMW8oV/Landing-page-para-Administrativa.