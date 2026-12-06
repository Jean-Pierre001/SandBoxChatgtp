# Grupo Korven

Monorepo de proyectos, prototipos y experiencias digitales de Grupo Korven.

## Sitio institucional

La web corporativa está en `public/` y funciona como punto de entrada de la marca.

```bash
npm run dev
```

Abrir http://localhost:3000.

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

## Estructura

```text
.
├── public/                 # Sitio institucional Grupo Korven
├── projects/
│   └── distribuidora/      # Aplicación independiente
│       ├── public/
│       ├── src/
│       └── package.json
├── server.js               # Servidor del sitio institucional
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

Este repositorio agrupa prototipos y el sitio institucional. No implica que cada aplicación esté lista para producción. Revisar el README de cada proyecto antes de desplegarlo.
