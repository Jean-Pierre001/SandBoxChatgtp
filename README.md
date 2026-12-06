# Grupo Korven

Monorepo de proyectos, prototipos y experiencias digitales de Grupo Korven.

## Sitio institucional

La web corporativa está en `public/` y funciona como punto de entrada de la marca.

```bash
npm run dev
```

Abrir http://localhost:3000.

### Despliegue en Render

Crear un **Web Service** conectado a este repositorio:

| Campo | Valor |
|---|---|
| Root Directory | (vacío, raíz del repositorio) |
| Build Command | `npm install` |
| Start Command | `npm start` |

Render asigna automáticamente la variable `PORT`.

El sitio institucional enlaza al catálogo desplegado en:

`https://korven-distribuidora.onrender.com/catalogo`

Nombrar el servicio de Render de la distribuidora como `korven-distribuidora` para conservar esta URL. Si Render asigna otra URL, actualizar el enlace en `public/index.html`.

## Proyectos

Cada proyecto vive aislado dentro de `projects/`, con sus propias dependencias, configuración, backend y frontend.

| Proyecto | Ubicación | Estado |
|---|---|---|
| Distribuidora | `projects/distribuidora/` | Prototipo |

Para iniciar la distribuidora:

```bash
cd projects/distribuidora
npm install
npm run dev
```

Abrir http://localhost:3000/catalogo y http://localhost:3000/admin.

### Despliegue independiente de la distribuidora

Crear un segundo **Web Service** en Render, usando el mismo repositorio:

| Campo | Valor |
|---|---|
| Root Directory | `projects/distribuidora` |
| Build Command | `npm install` |
| Start Command | `npm start` |

Configurar como mínimo:

- `NODE_ENV=production`
- `SESSION_SECRET`: una clave aleatoria larga y privada.

Render asigna automáticamente `PORT`.

La distribuidora continúa siendo una aplicación independiente. El enlace desde el sitio institucional abre su catálogo online; no ejecuta el proyecto desde GitHub.

## Estructura

```text
.
├── public/                 # Sitio institucional Grupo Korven
├── projects/
│   └── distribuidora/      # Aplicación independiente
│       ├── public/
│       ├── src/
│       └── package.json
├── server.js
└── package.json
```

## Convenciones

- Cada proyecto es autónomo y mantiene sus propias dependencias.
- Backend Node.js con CommonJS, salvo que un proyecto documente otra decisión.
- Mantener arquitectura MVC en las aplicaciones que la utilicen.
- Centralizar las rutas HTTP en el archivo de rutas definido por cada proyecto.
- No compartir estado ni dependencias entre prototipos por defecto.
- Los proyectos se pueden desplegar de forma independiente.

## Alcance

Este repositorio agrupa prototipos y el sitio institucional. La distribuidora actual es una demo: todavía necesita persistencia y autenticación antes de utilizarse con datos reales o exponerse como sistema de producción.
