# Quind · sitio (vista previa)

Vista previa estática de la página de inicio de Quind, exportada desde el diseño «Home QUIND».

- `index.html`: la página. Usa el runtime `support.js`, que carga React 18.3.1 desde unpkg.
- `coe-figure.js` y `sector-figure.js`: las ilustraciones de los Centros de Excelencia y de Sectores.
- `assets/`: logo, imágenes, ilustraciones y logos de aliados.
- La onda de partículas usa three.js r128 desde cdnjs.

Se publica con GitHub Pages desde la rama `main`, carpeta raíz. La página lleva `noindex` para que los buscadores no la indexen mientras es una vista previa.

Para verla en local, sirve la carpeta con cualquier servidor estático (por ejemplo `python3 -m http.server`) y abre `http://localhost:8000`. Abrir `index.html` directo desde el disco no funciona, porque las ilustraciones de Sectores se cargan con `fetch`.
