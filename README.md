# Quind · sitio (vista previa)

Vista previa estática del sitio de Quind, exportada desde el diseño «Desarrollo web QUIND».

## Páginas

- `index.html`: la página de inicio (página «Home QUIND» del diseño).
- `Data IA Analytics.dc.html`: la página del CoE de Data, IA & Analytics. La Home la enlaza desde «Explorar capacidades» (Datos e IA) y desde «Datos y analítica» en el pie.
- `DevOps Cloud.dc.html`: la página del CoE de DevOps & Cloud. La Home la enlaza desde «Explorar capacidades» (DevOps) y desde «DevOps y cloud» en el pie.

Las páginas de los CoE conservan el nombre del diseño para que esos enlaces y las transiciones al hacer clic funcionen sin cambios.

## Archivos

- `support.js`: el runtime de las páginas; carga React 18.3.1 desde unpkg.
- `coe-figure.js` y `sector-figure.js`: las ilustraciones de los Centros de Excelencia y de Sectores.
- `assets/`: logo, imágenes, video, ilustraciones y logos de aliados.
- La onda de partículas de la Home usa three.js r128 desde cdnjs.

## Cómo se exporta desde el diseño

Los archivos se copian tal cual del diseño (carpeta `project/`), con estos únicos cambios:

1. `Home QUIND.dc.html` se publica como `index.html`, con `lang="es"`, un `<title>`, una meta `description` y `<meta name="robots" content="noindex, nofollow">`.
2. Cada página de CoE lleva `lang="es"` y la misma meta `robots`; su enlace de vuelta (`href="Home%20QUIND.dc.html"`) pasa a `href="./"`.
3. Solo se copian los scripts y las imágenes que usan las páginas publicadas.

## Publicación

Se publica con GitHub Pages desde la rama `main`, carpeta raíz. Las páginas llevan `noindex` para que los buscadores no las indexen mientras son una vista previa.

Para verla en local, sirve la carpeta con cualquier servidor estático (por ejemplo `python3 -m http.server`) y abre `http://localhost:8000`. Abrir `index.html` directo desde el disco no funciona, porque algunas ilustraciones se cargan con `fetch`.
