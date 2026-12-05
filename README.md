# SandBoxChatgtp

Base inicial de aplicación Node.js con Express, EJS y arquitectura MVC.

## Requisitos

- Node.js 20 o superior
- npm

## Instalación

```bash
npm install
npm start
```

La aplicación estará disponible en http://localhost:3000.

## Arquitectura

```text
src/
├── app.js
├── routes/
│   └── index.js
├── controllers/
│   └── homeController.js
├── services/
│   └── homeService.js
├── models/
│   └── homeModel.js
└── utils/

public/
├── css/
├── js/
├── images/
└── views/
    └── home.ejs
```

## Reglas del proyecto

1. Todas las rutas HTTP se declaran en un único archivo: `src/routes/index.js`.
2. Las rutas solo conectan métodos HTTP con controladores. No contienen lógica de negocio.
3. Los controladores reciben la petición, llaman a servicios y devuelven la respuesta.
4. Los servicios concentran la lógica de negocio y validaciones.
5. Los modelos se encargan del acceso y manipulación de datos.
6. `src/app.js` configura Express, middlewares, vistas, archivos estáticos y monta el router.
7. Las vistas EJS se guardan en `public/views`.
8. CSS, JavaScript del navegador e imágenes se separan en sus carpetas dentro de `public`.
9. Se utiliza CommonJS (`require` / `module.exports`).
10. No se agregan rutas directamente desde controladores, servicios ni vistas.
