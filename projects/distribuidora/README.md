# Prototipo de distribuidora

Aplicación independiente con catálogo público y panel de administración. Consultar la documentación de arquitectura, alcance, limitaciones e importación en este archivo.

## Puesta en marcha

Requisitos: Node.js 20 o superior.

```bash
npm install
npm run dev
```

- Catálogo: http://localhost:3000/catalogo
- Administración: http://localhost:3000/admin

## Alcance y limitaciones

Es un prototipo. El inventario vive en memoria, no hay base de datos ni persistencia real, y el panel no cuenta con autenticación. No exponer el panel públicamente ni utilizarlo como sistema productivo sin implementar persistencia, autenticación, autorización y controles de seguridad.

## Arquitectura y reglas

Se conserva la guía original del proyecto: Node.js, Express 5, CommonJS, EJS y arquitectura MVC.

Flujo: Routes → Controller → Service → Model.

- Todas las rutas HTTP se declaran en `src/routes/index.js`.
- Controllers gestionan solicitudes y respuestas.
- Services contienen lógica de negocio.
- Models gestionan datos y persistencia.
- Vistas EJS en `public/views`.
- CSS y JavaScript de navegador en `public/css` y `public/js`.
- JavaScript sin punto y coma.
- No introducir dependencias ni tecnologías sin justificación.
- Validar datos en backend y no exponer secretos.
- Antes de modificar, revisar relaciones y respetar las estructuras existentes.
