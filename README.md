# SandBoxChatgtp · Prototipo de distribuidora

Prototipo web de una distribuidora multiproducto. Incluye una tienda pública para clientes y un panel de administración para gestionar catálogo e inventario.

La arquitectura y las convenciones de desarrollo están documentadas en este archivo y deben mantenerse en futuras iteraciones.

## Puesta en marcha

Requisitos: Node.js 20 o superior y npm.

```bash
npm install
npm run dev
```

Abrir en el navegador:

- Tienda de clientes: http://localhost:3000/catalogo
- Panel administrador: http://localhost:3000/admin

## Qué incluye el prototipo

### Vista de clientes

- Catálogo visual con productos de ejemplo.
- Búsqueda por nombre y categoría.
- Filtros por categoría.
- Precio, presentación, SKU y disponibilidad.
- Carrito de pedido con cantidades y subtotal estimado.
- Preparación de una consulta de pedido mediante WhatsApp.
- Diseño responsive para escritorio, tablet y móvil.

### Panel de administración

- Resumen de productos, unidades, valor estimado del inventario y alertas de stock bajo.
- Tabla de inventario con búsqueda.
- Alta y edición de productos.
- Carga individual desde formulario.
- Importación de archivos CSV.
- Importación pegando filas copiadas desde una planilla.
- Los cambios del inventario se reflejan en el catálogo público mientras el servidor está activo.

### Formato de importación

La primera fila puede incluir encabezados. Las columnas deben seguir este orden:

```text
nombre,categoria,precio,stock,sku,unidad,imagen
```

Ejemplo:

```csv
nombre,categoria,precio,stock,sku,unidad,imagen
Arroz largo fino,Almacén,1800,25,ALM-010,paquete 1 kg,https://ejemplo.com/arroz.jpg
Detergente limón,Limpieza,1450,18,LIM-010,botella 750 ml,https://ejemplo.com/detergente.jpg
```

También se aceptan archivos separados por punto y coma o tabulaciones. El importador tiene un límite de 500 filas por operación.

## Alcance y limitaciones actuales

Este es un prototipo funcional de interfaz, no un sistema listo para producción.

- El inventario vive en memoria dentro del proceso Node.js. Al reiniciar el servidor, vuelve a los datos de ejemplo.
- No hay base de datos ni persistencia real.
- El panel administrador no tiene autenticación ni autorización. No debe exponerse públicamente.
- El pedido se prepara como mensaje de WhatsApp. No se registra como orden en el servidor.
- No hay integración real con medios de pago, facturación, logística ni proveedores.
- Los productos, precios, imágenes y métricas son datos ilustrativos.
- Las imágenes externas requieren conexión a internet.

Antes de producción se deberá definir e implementar base de datos, autenticación real, permisos, persistencia de imágenes, gestión de pedidos y políticas de precios.

---

# Guía de arquitectura y reglas del proyecto

## 1. Filosofía de desarrollo

- Priorizar una arquitectura clara, modular y fácil de mantener.
- Mantener cada responsabilidad en su capa correspondiente.
- Evitar soluciones improvisadas, duplicación de código y archivos innecesariamente grandes.
- No sobrearquitecturar: crear módulos y abstracciones cuando aporten una responsabilidad real.
- Preferir código explícito, legible y consistente antes que soluciones excesivamente compactas.
- No introducir funcionalidades, tecnologías o dependencias que no hayan sido solicitadas o justificadas.
- Mantener la compatibilidad con la estructura y las convenciones ya establecidas.

## 2. Tecnologías y convenciones

- Node.js y Express 5.
- CommonJS: `require()` y `module.exports`.
- EJS para vistas renderizadas desde el servidor.
- JavaScript sin punto y coma al final de las instrucciones.
- Preferir `const`, usar `let` solo cuando el valor cambie.
- Nombres descriptivos y consistentes.
- No mezclar CommonJS y ES Modules en el backend.
- No agregar TypeScript, Babel ni herramientas de compilación sin necesidad y aprobación.
- Mantener las dependencias al mínimo razonable.

## 3. Arquitectura MVC

Flujo obligatorio:

```text
Cliente → Routes → Controller → Service → Model → Datos
```

| Capa | Responsabilidad |
|---|---|
| Routes | Declara endpoints y conecta middleware/controladores |
| Controllers | Interpreta la petición y construye la respuesta |
| Services | Lógica de negocio, reglas y validaciones |
| Models | Acceso y manipulación de datos |
| Config | Configuración centralizada |
| Database | Conexiones y persistencia |
| Middleware | Autenticación, autorización y procesos transversales |
| Utils | Funciones auxiliares reutilizables |

### Rutas centralizadas

- **Todas las rutas HTTP deben declararse en un único archivo: `src/routes/index.js`.**
- No crear routers separados por módulo, entidad o funcionalidad.
- No registrar endpoints desde controladores, servicios, modelos o vistas.
- Las rutas solo conectan método, endpoint, middleware y controlador.
- No incluir SQL ni reglas de negocio en el router.

### Controllers

- Reciben `req` y `res`.
- Extraen los datos de la petición y llaman a servicios.
- Devuelven vistas, JSON, redirecciones o archivos.
- No contienen SQL ni reglas de negocio.
- No registran rutas.

### Services

- Concentran la lógica de negocio y validaciones.
- Coordinan modelos y otros servicios.
- No dependen de objetos HTTP.
- No renderizan vistas ni envían respuestas.

### Models

- Centralizan operaciones de datos y persistencia.
- No conocen Express, vistas ni objetos HTTP.
- No deciden redirecciones ni códigos de respuesta.
- Usan consultas parametrizadas cuando corresponda.

## 4. Estructura de carpetas

```text
project/
├── package.json
├── package-lock.json
├── .env.example
├── .gitignore
├── README.md
├── public/
│   ├── css/
│   ├── js/
│   ├── images/
│   └── views/
│       └── pages/
└── src/
    ├── app.js
    ├── routes/
    │   └── index.js
    ├── controllers/
    ├── services/
    ├── models/
    ├── middleware/
    ├── config/
    ├── database/
    └── utils/
```

No crear carpetas vacías sin propósito. Cada archivo debe ubicarse en la capa que corresponda.

## 5. Vistas y frontend

- Usar EJS para vistas del servidor.
- Mantener vistas en `public/views`.
- Separar CSS y JavaScript del navegador en `public/css` y `public/js`.
- Reutilizar layouts y partials cuando existan estructuras repetidas.
- No mezclar consultas ni lógica de negocio en EJS.
- Escapar contenido dinámico por defecto.
- Usar HTML sin escape solo para contenido confiable y controlado.
- Mantener diseño responsive y accesible.
- En paneles, separar navegación lateral, barra superior y contenido.
- No agregar footer a paneles por defecto.
- Para interfaces administrativas, priorizar jerarquía visual, legibilidad y componentes consistentes.

### Preferencias visuales

- Interfaz minimalista y ordenada.
- Para paneles administrativos, estética oscura y sobria como preferencia inicial, salvo que el proyecto requiera otra identidad.
- Para tiendas o páginas públicas, respetar la identidad visual solicitada. En este prototipo se utiliza una paleta blanca, verde salvia y tonos cálidos muy suaves.
- Evitar adornos, gradientes y elementos que no aporten información.
- Priorizar espacio, legibilidad y adaptación a dispositivos.

## 6. Configuración y seguridad

- Nunca escribir secretos, tokens ni contraseñas en el código.
- Usar variables de entorno y mantener `.env.example`.
- Incluir `.env` y datos locales sensibles en `.gitignore`.
- No imprimir credenciales en logs.
- Configurar sesiones desde un punto central.
- En producción, utilizar HTTPS, cookies seguras y un almacén de sesiones persistente.
- Regenerar sesiones al autenticar y destruirlas al cerrar sesión.
- Validar datos en el backend.
- Verificar permisos en servidor, no solo ocultar controles en la interfaz.
- Proteger operaciones sensibles contra CSRF cuando corresponda.
- No exponer trazas internas al cliente.

## 7. Base de datos

- Definir motor de base de datos antes de implementar persistencia.
- Centralizar conexión y configuración.
- Mantener operaciones de persistencia en modelos.
- Usar consultas parametrizadas.
- Definir claves, restricciones e índices según el dominio.
- Versionar migraciones cuando se utilicen.
- No incluir datos personales reales en muestras o pruebas.

## 8. Errores y respuestas

- Centralizar el manejo de errores de Express en `app.js`.
- Usar códigos HTTP apropiados.
- Mantener mensajes de usuario separados de detalles técnicos.
- Registrar información útil sin exponer datos sensibles.
- Mantener estructuras JSON consistentes.
- No ocultar errores silenciosamente.

## 9. Dependencias

- Comprobar si una dependencia existente resuelve la necesidad antes de instalar otra.
- No agregar paquetes por comodidad si aumentan complejidad innecesaria.
- No cambiar tecnologías sin motivo técnico.
- Mantener `package.json` y `package-lock.json` sincronizados.
- Documentar dependencias relevantes.

## 10. Nombres, comentarios y documentación

- Usar nombres descriptivos y consistentes.
- Sufijos orientativos: `Controller`, `Service`, `Model`.
- Comentar decisiones y comportamientos no evidentes.
- No llenar el código de comentarios redundantes.
- Mantener comentarios existentes salvo que sean incorrectos o se solicite cambiarlos.
- Actualizar este README cuando cambien instalación, arquitectura o configuración.

## 11. Modificación de código existente

1. Analizar estructura y código antes de cambiar.
2. Identificar relaciones entre rutas, controladores, servicios, modelos y vistas.
3. Respetar nombres, orden, estructuras y comentarios existentes.
4. Evitar reescrituras completas cuando un cambio localizado sea suficiente.
5. No eliminar funcionalidades ajenas a la tarea.
6. No inventar configuraciones ni archivos sin necesidad.
7. Indicar qué archivos se modificaron y por qué.
8. Cuando se pidan archivos completos, entregar versiones listas para copiar.
9. Explicar en español los cambios y cómo probarlos.

## 12. Verificación antes de terminar

- Confirmar que las rutas estén únicamente en `src/routes/index.js`.
- Revisar responsabilidades MVC.
- Verificar imports y exports CommonJS.
- Ejecutar pruebas y comprobar los flujos afectados.
- Revisar errores de servidor y navegador.
- Verificar vistas y recursos estáticos.
- Comprobar que no se filtraron secretos.
- No afirmar que algo fue probado si no se ejecutó.

## Regla principal

**Rutas centralizadas, controladores delgados, lógica de negocio en servicios y persistencia en modelos.** Toda excepción debe responder a una necesidad técnica real y documentarse.
