# AGENTS.md — Grupo Korven

Este archivo define las reglas de trabajo para cualquier agente de IA que modifique este repositorio. Debe leerse antes de cambiar código, estilos, contenido o estructura.

## 1. Regla principal: preservar antes que rediseñar

La web institucional actual de Grupo Korven tiene una identidad visual aprobada. **No la rediseñes, modernices, simplifiques ni reinterpretes por iniciativa propia.**

Ante una solicitud de cambios:
1. Inspecciona primero la implementación existente y el alcance exacto de la petición.
2. Conserva la composición, jerarquía, proporciones, espaciados, colores, tipografía y comportamiento que no estén incluidos en el cambio solicitado.
3. Realiza el cambio más pequeño que resuelva el pedido.
4. No reemplaces una solución existente por otra tecnología o patrón solo por preferencia personal.
5. Si una mejora implica alterar significativamente la identidad visual o la estructura, consulta antes de implementarla.

La prioridad es continuidad visual y funcional, no novedad.

## 2. Doctrina visual de Grupo Korven

La referencia principal es el sitio institucional en `public/`, especialmente `public/index.html` y `public/css/site.css`, junto con el historial de commits que consolidó el diseño gris y la composición de ancho completo.

### Identidad y paleta

- Estética minimalista, sobria, corporativa y tecnológica.
- Paleta base: blanco, negro, gris plata y azul marino.
- Colores de referencia actuales:
  - Negro: `#000000`
  - Blanco: `#ffffff`
  - Plata: `#c4c8cf`
  - Azul marino: `#001838`
  - Gris de texto: `#606878`
  - Fondo gris claro de secciones: `#eef0f3`
- El gris/plata de la portada es parte importante de la identidad.
- El azul marino se utiliza como tono de apoyo, no como un acento brillante dominante.
- No introducir gradientes, neones, paletas saturadas, glassmorphism ni efectos visuales de moda.
- No cambiar ni recrear los logotipos e isotipos oficiales si no se solicita expresamente.

### Tipografía

- La web institucional utiliza Archivo.
- Mantener la tipografía y sus pesos actuales.
- No incorporar nuevas familias tipográficas sin una razón funcional y autorización.
- Mantener títulos claros, contundentes y proporcionados; evitar tamaños exagerados o estilos decorativos.

### Composición y espaciado

- La web institucional utiliza fondos de sección de borde a borde.
- El contenido interior mantiene márgenes laterales amplios y consistentes.
- La referencia de margen de escritorio está definida por `--margen` en el CSS.
- No volver a introducir un marco central, una tarjeta envolvente para toda la página, márgenes exteriores decorativos o sombras alrededor del sitio.
- Conservar la separación generosa entre secciones y la jerarquía de lectura.
- Las grillas deben seguir siendo ordenadas, equilibradas y funcionales.
- Las tarjetas existentes son discretas: bordes sutiles, radios moderados y sin sombras llamativas.
- No convertir cada sección en una tarjeta.

### Componentes y recursos de marca

- Mantener el encabezado simple, el logotipo corporativo y la navegación actual.
- Mantener la portada centrada y su jerarquía visual.
- Los botones deben conservar el contraste negro/blanco y sus variantes actuales.
- Las secciones oscuras deben respetar el azul marino y el contraste de texto claro.
- Reutilizar los recursos existentes en `public/images/` antes de crear o descargar otros.
- No sustituir imágenes, capturas o logotipos por placeholders sin autorización.

### Responsive y accesibilidad

- La versión móvil debe conservar la misma identidad y jerarquía que escritorio.
- Adaptar grillas, márgenes y navegación sin introducir un diseño visual diferente.
- No ocultar contenido importante para resolver problemas de espacio.
- Mantener HTML semántico, textos alternativos útiles, navegación por teclado, estados de foco visibles y contraste suficiente.
- Respetar `prefers-reduced-motion`.

## 3. Regla de alcance: no mezclar identidades de productos

Este repositorio contiene el sitio institucional y aplicaciones independientes dentro de `projects/`.

- La doctrina visual de esta guía se aplica directamente al sitio institucional de `public/`.
- No imponer automáticamente el diseño corporativo a la distribuidora ni a otros proyectos.
- Cada aplicación conserva su identidad, interfaz y arquitectura existentes, salvo que el usuario solicite unificar diseños.
- Compartir la marca Grupo Korven no significa que todas las aplicaciones deban tener la misma interfaz.

## 4. Arquitectura y convenciones del repositorio

- Respetar la estructura de monorepo existente.
- El sitio institucional vive en `public/` y se sirve desde `server.js`.
- Las aplicaciones independientes viven dentro de `projects/`.
- Cada proyecto mantiene sus propias dependencias, configuración, backend y frontend.
- Backend Node.js: CommonJS por defecto, salvo que el proyecto documente otra decisión.
- En aplicaciones que usan MVC, respetar el flujo existente: Routes → Controller → Service → Model.
- No mover archivos, fusionar aplicaciones ni compartir estado o dependencias sin una solicitud explícita.
- No agregar dependencias si la funcionalidad puede resolverse razonablemente con lo que ya existe.
- Mantener el estilo de código y las convenciones documentadas por cada proyecto.

## 5. Forma de trabajar

Antes de modificar:
- Leer este archivo y la documentación específica del proyecto afectado.
- Revisar los archivos y componentes relacionados con el cambio.
- Comprobar cómo se comporta actualmente la funcionalidad.
- Identificar dependencias, rutas, estilos compartidos y posibles efectos secundarios.

Al implementar:
- Cambiar únicamente lo necesario.
- Evitar refactors no solicitados.
- No duplicar reglas CSS ni agregar overrides acumulativos cuando se puede modificar la regla existente.
- No introducir estilos globales que afecten otras aplicaciones.
- No borrar contenido, comentarios, componentes o funcionalidades que no formen parte del pedido.
- No inventar datos, enlaces, estados de producción ni capacidades que el sistema no tenga.

Al terminar:
- Revisar el diff y confirmar que solo se modificó el alcance previsto.
- Comprobar navegación, enlaces, rutas y comportamiento afectado.
- Verificar escritorio y móvil cuando se modifique la interfaz.
- Ejecutar las comprobaciones disponibles y comunicar con precisión qué se probó y qué no.
- Informar los archivos modificados y cualquier limitación pendiente.

## 6. Límites de autonomía

No hacer sin autorización expresa:
- Rediseñar la web institucional.
- Cambiar la paleta, tipografía, logotipo o identidad de marca.
- Reorganizar secciones o navegación por preferencia estética.
- Reemplazar tecnologías o introducir frameworks.
- Reestructurar el monorepo o fusionar proyectos.
- Eliminar funcionalidades existentes.
- Convertir un prototipo en un supuesto sistema de producción sin implementar y verificar los requisitos necesarios.

## 7. Documentación complementaria

Antes de trabajar en una aplicación concreta, consultar también su documentación local, especialmente:

- `README.md` en la raíz para el monorepo y el despliegue.
- `projects/distribuidora/README.md` para alcance, arquitectura y limitaciones de la distribuidora.
- Cualquier otra guía `AGENTS.md`, `CLAUDE.md` o documentación ubicada dentro del proyecto afectado.

Si dos instrucciones entran en conflicto, prevalece la instrucción explícita más reciente del usuario para esa tarea. Fuera de ese alcance, preservar las reglas y decisiones existentes.
