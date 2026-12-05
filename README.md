# SandBoxChatgtp

Base de proyectos Node.js siguiendo la arquitectura y las convenciones de desarrollo utilizadas en Node-Navilens y las preferencias de trabajo del autor.

Este README funciona como **guía obligatoria del proyecto**. Antes de agregar funcionalidades, modificar archivos o incorporar dependencias, se deben respetar estas reglas.

---

## 1. Filosofía de desarrollo

- Priorizar una arquitectura clara, modular y fácil de mantener.
- Mantener cada responsabilidad en su capa correspondiente.
- Evitar soluciones improvisadas, duplicación de código y archivos innecesariamente grandes.
- No sobrearquitecturar: crear módulos y abstracciones cuando aporten una responsabilidad real.
- Preferir código explícito, legible y consistente antes que soluciones excesivamente compactas.
- No introducir funcionalidades, tecnologías o dependencias que no hayan sido solicitadas o justificadas.
- Mantener la compatibilidad con la estructura y las convenciones ya establecidas.

## 2. Tecnologías y convenciones

### Backend

- Node.js.
- Express 5.
- CommonJS como sistema de módulos: `require()` y `module.exports`.
- EJS para renderizar vistas del servidor.
- Express Session cuando el proyecto necesite sesiones.
- SQLite u otro motor de base de datos según las necesidades del proyecto. La elección debe definirse antes de implementar persistencia.

### Estilo JavaScript

- No utilizar punto y coma al final de las instrucciones.
- Usar nombres descriptivos para variables, funciones y módulos.
- Preferir `const` y utilizar `let` únicamente cuando el valor deba cambiar.
- Mantener la indentación y el formato uniformes.
- Desestructurar módulos cuando mejore la lectura: `const { Router } = require('express')`.
- Evitar variables globales y efectos secundarios innecesarios.
- No mezclar estilos de módulos CommonJS y ES Modules dentro del mismo backend.
- No agregar TypeScript, Babel ni herramientas de compilación si no son necesarias y aprobadas para el proyecto.

## 3. Arquitectura MVC

El backend debe separar responsabilidades en capas:

| Capa | Responsabilidad |
|---|---|
| Routes | Define endpoints y conecta métodos HTTP con controladores |
| Controllers | Interpreta la petición y construye la respuesta |
| Services | Contiene reglas de negocio, validaciones y coordinación de operaciones |
| Models | Accede, consulta y modifica los datos |
| Config | Centraliza configuración de la aplicación |
| Database | Inicializa y administra la conexión y persistencia |
| Utils | Funciones auxiliares reutilizables |
| Middleware | Autenticación, autorización y procesamiento transversal |

### Flujo obligatorio

```text
Cliente
  |
  v
Routes
  |
  v
Controller
  |
  v
Service
  |
  v
Model
  |
  v
Base de datos
```

La respuesta vuelve desde el controlador hacia el cliente. Las capas no deben saltarse responsabilidades sin una razón concreta.

### Routes

- **Todas las rutas HTTP deben declararse en un único archivo:** `src/routes/index.js`.
- No crear archivos de rutas separados por módulo o entidad.
- No declarar endpoints dentro de controladores, servicios, modelos o vistas.
- Las rutas deben ser breves: método HTTP, endpoint, middleware correspondiente y controlador.
- Aplicar autenticación y permisos en la capa de rutas mediante middleware cuando corresponda.
- Usar nombres de endpoints claros y consistentes.
- No incluir consultas SQL ni lógica de negocio en el router.

Ejemplo:

```js
const router = require('express').Router()
const homeController = require('../controllers/homeController')

router.get('/', homeController.index)
router.get('/api/status', homeController.status)

module.exports = router
```

### Controllers

- Reciben `req` y `res`.
- Extraen los datos necesarios de la petición.
- Llaman a los servicios correspondientes.
- Devuelven vistas, redirecciones, archivos o respuestas JSON.
- No contienen consultas a la base de datos ni reglas de negocio.
- No deben registrar rutas.
- Delegar los errores al middleware centralizado cuando corresponda.

### Services

- Concentran la lógica de negocio.
- Validan reglas y condiciones propias del dominio.
- Coordinan llamadas a modelos y otros servicios.
- No dependen de objetos HTTP como `req` y `res`.
- No renderizan vistas ni envían respuestas HTTP.
- No deben contener SQL si esa responsabilidad corresponde al modelo.

### Models

- Son responsables del acceso y manipulación de datos.
- Centralizan consultas y operaciones de persistencia.
- No conocen Express, las vistas ni los objetos de petición y respuesta.
- No deben decidir redirecciones ni códigos HTTP.
- Mantener las consultas parametrizadas para evitar inyección SQL.

### Middleware

- Implementar autenticación, autorización y controles transversales como middleware reutilizable.
- No duplicar la misma validación en todos los controladores.
- Diferenciar autenticación (usuario identificado) de autorización (permiso para realizar una acción).
- Las respuestas de una API deben usar códigos HTTP adecuados, por ejemplo 401 y 403.

## 4. Estructura de directorios

La estructura inicial recomendada es:

```text
project/
├── package.json
├── package-lock.json
├── .env.example
├── .gitignore
├── README.md
│
├── public/
│   ├── css/
│   ├── js/
│   ├── images/
│   └── views/
│       ├── layouts/
│       ├── partials/
│       └── pages/
│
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

No es obligatorio crear directorios vacíos si todavía no tienen una función. Al agregar un módulo, ubicar cada archivo en la capa que le corresponde.

### Archivos principales

- `src/app.js`: configuración de Express, middlewares, vistas, estáticos, router y manejo de errores.
- `src/routes/index.js`: único punto de declaración de rutas.
- `public/views/`: plantillas EJS.
- `public/css/`, `public/js/` y `public/images/`: recursos del frontend.

## 5. Vistas EJS y frontend

- Separar las vistas de la lógica del backend.
- Reutilizar layouts y partials en lugar de copiar bloques de HTML.
- Para paneles administrativos, utilizar un layout común y componentes reutilizables.
- En ese tipo de panel, separar como mínimo la navegación lateral (`sidebar`), la barra superior (`navbar`) y el contenido de cada página.
- El sidebar debe ocuparse de la navegación; el navbar, de información contextual como título y usuario; cada página debe contener su propio contenido.
- Las páginas deben poder incorporarse al layout sin duplicar toda la estructura HTML.
- No agregar un footer al panel por defecto: incluirlo únicamente si el diseño o los requisitos lo necesitan.
- Mantener CSS y JavaScript del navegador en archivos separados dentro de `public`, evitando grandes bloques inline.
- No mezclar consultas a la base de datos con plantillas EJS.
- Escapar contenido dinámico por defecto. Usar salida HTML sin escape de EJS (`<%- ... %>`) solamente para contenido confiable y controlado, como la inclusión de una plantilla parcial.
- Mantener una interfaz consistente, responsive y accesible.

### Preferencias visuales para paneles

Cuando el proyecto requiera un panel de administración:

- Estética minimalista, oscura y sobria.
- Usar una paleta coherente de fondos, superficies, bordes, texto y estados.
- Evitar adornos, gradientes y elementos visuales que no aporten información.
- Priorizar jerarquía visual, legibilidad y uso eficiente del espacio.
- Mantener los componentes reutilizables y las páginas visualmente consistentes.

Estas preferencias no deben imponerse a una interfaz pública o a una identidad visual distinta que el proyecto requiera.

## 6. Configuración y variables de entorno

- Los secretos, contraseñas, tokens y credenciales nunca se escriben directamente en el código.
- Usar variables de entorno para configuración sensible o dependiente del entorno.
- Mantener un `.env.example` con los nombres de variables necesarias y valores ilustrativos no sensibles.
- Incluir `.env` en `.gitignore`.
- No subir archivos de sesión, bases de datos locales ni credenciales.
- No imprimir secretos en logs ni mensajes de error.
- Separar configuración de desarrollo y producción.

## 7. Sesiones, autenticación y seguridad

Cuando la aplicación tenga usuarios:

- Configurar sesiones desde un punto central.
- Utilizar cookies `httpOnly` y `sameSite: 'lax'`.
- Habilitar `secure: true` en producción cuando se utilice HTTPS.
- No utilizar el secreto de sesión de desarrollo en producción.
- Elegir un almacén persistente de sesiones para producción; no depender del MemoryStore predeterminado.
- Regenerar la sesión al iniciar sesión y destruirla al cerrar sesión.
- Comprobar permisos en el backend, no solamente ocultar botones en la interfaz.
- Validar y normalizar los datos recibidos antes de procesarlos.
- Usar consultas parametrizadas.
- Proteger las operaciones que modifican datos contra CSRF cuando la arquitectura de autenticación lo requiera.
- No devolver trazas internas ni detalles sensibles al cliente.

## 8. Errores y respuestas

- Centralizar el manejo de errores de Express en `app.js`.
- Evitar repetir bloques de manejo de errores en cada endpoint.
- Usar códigos HTTP correctos.
- Mantener mensajes para el usuario separados de los detalles técnicos internos.
- Registrar información útil para depuración sin exponer credenciales ni datos sensibles.
- Las respuestas JSON deben mantener una estructura consistente dentro de cada API.
- No ocultar errores de manera silenciosa.

## 9. Base de datos

- La conexión y configuración deben estar centralizadas.
- Los modelos son los responsables de las operaciones de persistencia.
- Utilizar parámetros en todas las consultas con datos externos.
- Definir claves primarias, claves foráneas, índices y restricciones según el dominio.
- Evitar duplicar consultas en controladores y servicios.
- Si se utilizan migraciones, mantenerlas versionadas y documentadas.
- No incluir datos reales, contraseñas ni información privada en datos de prueba.

## 10. Dependencias y paquetes

- Antes de incorporar una dependencia, comprobar si Node.js o una librería ya instalada resuelve la necesidad.
- No instalar paquetes por comodidad si agregan complejidad innecesaria.
- No reemplazar tecnologías o paquetes existentes sin una razón técnica y sin explicarlo.
- Mantener `package-lock.json` actualizado junto con `package.json`.
- Usar versiones compatibles entre sí.
- Documentar cualquier dependencia relevante y su propósito.

## 11. Convenciones de nombres y organización

- Usar nombres que describan la responsabilidad del archivo.
- Mantener una convención consistente en todo el proyecto.
- Sufijos orientativos: `Controller`, `Service`, `Model`.
- Evitar nombres genéricos como `helpers2`, `newFile` o `misc` cuando exista una responsabilidad identificable.
- Un módulo funcional debe distribuir sus archivos entre las capas correspondientes, sin crear un router propio.
- Evitar archivos gigantes que mezclen varias responsabilidades.

## 12. Comentarios y documentación

- Comentar decisiones, reglas o comportamientos que no sean evidentes.
- No llenar el código de comentarios que repitan literalmente cada instrucción.
- Mantener los comentarios existentes cuando se modifica código, salvo que sean incorrectos o se solicite cambiarlos.
- Documentar en el README cómo instalar, ejecutar y configurar el proyecto.
- Actualizar la documentación cuando una modificación cambie la arquitectura, los comandos o la configuración.

## 13. Reglas para modificar código existente

Estas reglas son especialmente importantes al trabajar sobre un proyecto ya iniciado:

1. Analizar primero la estructura y el código existente.
2. Identificar cómo se relacionan las rutas, controladores, servicios, modelos y vistas antes de modificar.
3. Respetar nombres, estructuras, orden y comentarios existentes.
4. No reescribir archivos completos si el cambio puede hacerse de forma localizada, salvo que se solicite expresamente el archivo completo.
5. No eliminar funcionalidades que no estén relacionadas con el cambio pedido.
6. No inventar archivos, funciones, rutas o configuraciones que no correspondan al diseño actual.
7. No cambiar varias capas por comodidad si el cambio solo requiere una.
8. Indicar claramente qué archivos se modificaron y por qué.
9. Cuando se soliciten archivos completos, entregar el contenido completo, listo para copiar y pegar.
10. Explicar en español qué se cambió y cómo probarlo.

## 14. Verificación antes de dar por terminado un cambio

Antes de considerar una tarea terminada:

- Revisar que las rutas estén declaradas únicamente en `src/routes/index.js`.
- Comprobar que cada capa respete su responsabilidad.
- Verificar imports y exports CommonJS.
- Comprobar que no se hayan agregado dependencias innecesarias.
- Ejecutar las pruebas disponibles.
- Probar los endpoints y los flujos afectados.
- Revisar errores de consola y del servidor.
- Verificar que las vistas y recursos estáticos carguen correctamente.
- Comprobar que no se hayan filtrado secretos ni archivos locales.
- Actualizar el README si cambió algún procedimiento.

No afirmar que algo fue probado si no se ejecutó realmente.

## 15. Comandos del proyecto

Instalar dependencias:

```bash
npm install
```

Iniciar en modo normal:

```bash
npm start
```

Iniciar con reinicio automático usando Node.js:

```bash
npm run dev
```

Servidor local:

```text
http://localhost:3000
```

---

## Regla principal

**La arquitectura se respeta en todo momento: rutas centralizadas, controladores delgados, lógica de negocio en servicios y persistencia en modelos.**

Cualquier decisión que se aparte de estas convenciones debe responder a una necesidad técnica real y quedar explicada en la documentación.
