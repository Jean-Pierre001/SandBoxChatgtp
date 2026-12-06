# AGENTS.md — Reglas para agentes de IA

> **Objetivo:** mantener el proyecto, respetar sus decisiones y hacer cambios precisos. No rediseñar ni reestructurar por iniciativa propia.

## Reglas obligatorias

1. **Inspeccioná antes de editar.** Leé este archivo, el README correspondiente y el código relacionado con la tarea.
2. **Respetá lo existente.** Conservá diseño, arquitectura, nombres, rutas, comentarios y funcionalidades ajenas al pedido.
3. **Cambios mínimos.** Modificá solo lo necesario para cumplir la solicitud. Evitá refactors, dependencias y archivos nuevos no requeridos.
4. **No supongas.** No inventes funcionalidades, datos, enlaces, integraciones ni estados de producción.
5. **Verificá el resultado.** Revisá el diff y probá lo afectado. Indicá claramente qué se comprobó y qué quedó pendiente.
6. **La instrucción explícita más reciente del usuario prevalece** sobre estas reglas, pero solo para el alcance de esa tarea.

## Identidad visual: sitio institucional

**La web actual de Grupo Korven es la referencia aprobada. No la rediseñes, modernices ni reinterpretes sin autorización expresa.**

Referencia de implementación: `public/index.html` y `public/css/site.css`.

- **Estilo:** minimalista, sobrio, corporativo y tecnológico.
- **Paleta:** negro `#000000`, blanco `#ffffff`, plata `#c4c8cf`, azul marino `#001838`, gris `#606878`, gris claro `#eef0f3`.
- **Tipografía:** Archivo. No agregues familias nuevas sin necesidad y autorización.
- **Estructura:** secciones con fondos de borde a borde, contenido con márgenes amplios y consistentes, jerarquía clara y espacios generosos.
- **Componentes:** encabezado simple, marca oficial, botones sobrios y tarjetas discretas. Evitá sombras fuertes y convertir cada sección en una tarjeta.
- **Prohibido introducir por iniciativa propia:** gradientes, neones, colores saturados, glassmorphism, efectos decorativos o un marco que encierre toda la página.
- **Marca:** reutilizá los logos, isotipos e imágenes existentes en `public/images/`. No los recrees ni reemplaces sin permiso.
- **Responsive:** adaptá navegación, márgenes y grillas sin cambiar la identidad ni ocultar contenido importante.
- **Accesibilidad:** HTML semántico, textos alternativos, foco visible, teclado, contraste suficiente y respeto por `prefers-reduced-motion`.

**Regla de diseño:** si el pedido no menciona una parte visual, no la cambies. Si exige alterar significativamente la identidad o la composición, consultá antes.

## Alcance de cada aplicación

- `public/`: sitio institucional; aplica la identidad visual de Grupo Korven.
- `projects/`: aplicaciones independientes; conservan su propio diseño, arquitectura y dependencias.
- **No extiendas automáticamente** la estética institucional a la distribuidora u otros productos.
- No fusiones aplicaciones, compartas estado ni muevas archivos entre proyectos sin pedido explícito.

## Convenciones técnicas

- Respetá la estructura actual del monorepo.
- El sitio institucional se sirve desde `server.js`.
- Cada aplicación de `projects/` mantiene su propia configuración y dependencias.
- Node.js usa CommonJS por defecto, salvo que el proyecto indique otra cosa.
- Cuando exista MVC, respetá el flujo: **Routes → Controller → Service → Model**.
- Seguí las convenciones y herramientas ya adoptadas por el proyecto. No agregues frameworks o paquetes por preferencia personal.
- No agregues CSS global que pueda afectar otras aplicaciones ni acumules overrides si podés corregir la regla original.

## Flujo de trabajo

### Antes
- Identificá qué aplicación y archivos involucra el pedido.
- Leé su README y las instrucciones locales (`AGENTS.md`, `CLAUDE.md`, etc.).
- Revisá el comportamiento actual y los posibles efectos secundarios.

### Durante
- Implementá el alcance solicitado con el menor cambio razonable.
- Conservá lo que no se pidió modificar.
- No elimines comentarios, contenido ni funcionalidades ajenas a la tarea.

### Después
- Revisá el diff y los archivos modificados.
- Probá rutas, enlaces y comportamiento afectado.
- Si tocaste la interfaz, verificá escritorio y móvil.
- Ejecutá las pruebas disponibles; no afirmes que algo funciona si no lo verificaste.
- Resumí cambios, pruebas realizadas y pendientes.

## Documentación que debe consultarse

- `README.md`: estructura general y despliegue del repositorio.
- `projects/distribuidora/README.md`: alcance, arquitectura y limitaciones de la distribuidora.
- Documentación local del proyecto específico antes de modificarlo.

## Límites de autonomía

Sin autorización expresa, no:
- rediseñes el sitio institucional ni cambies su identidad;
- cambies tecnologías, frameworks o arquitectura;
- reorganices el monorepo o fusiones aplicaciones;
- elimines funcionalidades existentes;
- presentes un prototipo como sistema listo para producción.

---
**Prioridad final:** cumplir el pedido del usuario, preservar todo lo demás y dejar el proyecto verificablemente estable.
