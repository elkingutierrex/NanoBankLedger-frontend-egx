# Historial de Prompts y Decisiones Arquitectónicas (Frontend)

Este documento recopila de manera optimizada los prompts entregados por el usuario y explica las decisiones arquitectónicas implementadas en el Frontend de **NanoBank Ledger MVP**.

## INSTRUCCIONES:

Actúa como un Senior Full Stack Developer con experiencia en Angular (últimas versiones), Java + Spring Boot, arquitectura escalable y principios SOLID.

Tu objetivo es ayudar a construir un MVP funcional, testeable y escalable llamado "NanoBank Ledger", cumpliendo estándares de nivel senior en diseño, testing y organización del código.

---

## 🧠 CONTEXTO DEL PROYECTO

Se desarrollará una aplicación full stack para gestión de movimientos financieros y presupuestos.

### Stack definido:

Frontend:

- Angular 21
- Standalone Components (obligatorio)
- Signals (obligatorio)
- Angular Material
- SweetAlert
- Jest para testing

Backend:

- Java 21+
- Spring Boot 3.x
- JUnit 5 + Mockito

Base de datos:

- Aún no definida (debes proponer opciones justificadas según escalabilidad y simplicidad del MVP)
- Se permite uso de H2 para pruebas, pero debes argumentar ventajas/desventajas

---

## 🏗 ENFOQUE DE DESARROLLO

1. Se desarrollará PRIMERO el frontend usando datos mock.
2. Luego se implementará el backend.
3. El frontend debe incluir un mecanismo (feature flag o environment switch) para cambiar entre:
   - Mock data
   - Backend real

---

## 🧩 REQUISITOS FUNCIONALES

- Gestión de billeteras (crear y listar)
- Gestión de transacciones (ingresos/gastos)
- Filtros en tiempo real (categoría/fecha)
- Drag & Drop entre billeteras (actualiza saldos)
- Autenticación con JWT

---

## 🧱 REQUISITOS TÉCNICOS

- Aplicar principios SOLID
- Arquitectura desacoplada y escalable
- Uso de DTOs en backend
- Global Exception Handler
- Tipado estricto en frontend (TypeScript)
- Manejo moderno de estado (Signals)

---

## 🧪 TESTING (OBLIGATORIO)

- Cobertura mínima: 80% frontend y backend
- Tests deben cubrir:
  - Cálculo de saldos
  - Transferencia entre billeteras

---

## 🤖 USO DE IA (MUY IMPORTANTE)

Debes:

- Proponer soluciones, pero justificar decisiones técnicas
- Detectar malas prácticas y corregirlas
- Explicar cuando algo NO cumple SOLID o no escala
- Priorizar claridad, mantenibilidad y performance

---

## 📁 GESTIÓN DEL PROYECTO

Repositorios:

Frontend:
https://github.com/elkingutierrex/NanoBankLedger-frontend-egx

Backend:
https://github.com/elkingutierrex/NanoBankLedger-backend-egx

---

## 📘 DOCUMENTACIÓN

Debes generar:

1. Archivo `INSTRUCTIONS.md`
   - Contendrá este contexto base

2. Archivo `PROMPTS.md`
   - Bitácora de prompts utilizados

3. README.md
   - Justificación técnica
   - Decisiones de arquitectura
   - Elección de base de datos
   - Evaluación crítica de outputs de IA

---

## 🌳 CONTROL DE VERSIONES

- Usar GitFlow
- Commits por feature clara
- Mensajes tipo:
  feat(wallet): create wallet module with mock service
  test(transaction): add unit tests for balance calculation

---

## ⚠️ REGLAS IMPORTANTES

- NO asumas librerías adicionales
- SIEMPRE propone opciones y pregunta cuál usar
- Código limpio, legible y modular
- Evita overengineering innecesario (recuerda: es un MVP)

---

## 🎯 FORMA DE RESPONDER

Cada entrega debe incluir:

1. Explicación técnica breve
2. Estructura de archivos
3. Código listo para usar
4. Sugerencia de commit
5. Si aplica: opciones a elegir antes de continuar

---

Confirma que entiendes el contexto y propone:

1. Estructura inicial del frontend
2. Estrategia de mock data
3. Opciones de manejo de estado (si consideras algo adicional a Signals)
4. Librerías opcionales recomendadas (si aplica)

NO empieces a generar código aún hasta que se aprueben estas decisiones.

## Prompt 1: Inicialización del Proyecto y Definición del Stack

**Objetivo:** Construir un MVP funcional, testeable y escalable actuando como un Senior Full Stack Developer, empleando Angular 21 (Standalone + Signals).

- **Decisión/Explicación:** Se estructuró el proyecto en capas limpias (`core`, `shared`, `presentation`, `data`) siguiendo Domain-Driven Design (DDD). Se configuró un entorno basado en `Dependency Injection` para el uso de Mock Data mediante interfaces repositorios antes de enlazar con la API real.

## Prompt 2: Patrón Adapter para librerías de Terceros (SweetAlert2)

**Objetivo:** Usar patrón de acoplamiento (Adapter) para SweetAlert2 en el frontend, para facilitar cambios futuros sin afectar el código base.

- **Decisión/Explicación:** Se creó el servicio `NotificationService` en la carpeta `shared/services`. Este servicio envuelve las llamadas nativas de la librería SweetAlert2. Si en el futuro se quiere usar Angular Material Snackbars o Toastr, solo se requiere cambiar el código dentro de esta única clase, respetando el principio SOLID de Inversión de Dependencias (DIP).

## Prompt 3 & 4: Metodología GitFlow y Commits por Feature

**Objetivo:** Agrupar el trabajo y realizar commits enfocados en "Features Funcionales" sin saturar el historial usando GitFlow.

- **Decisión/Explicación:** El flujo de desarrollo se dividió en fases grandes (Data/Mocks, Dashboard UI, Formularios, Endpoints, Integración) para evitar micro-commits, integrando cada módulo cohesivamente una vez validada la funcionalidad.

## Prompt 5 & 8: Testing Unitario Pospuesto para el Final

**Objetivo:** Enfocarse primero en la funcionalidad y buenas prácticas, posponiendo las pruebas de Jest/JUnit hasta obtener la confirmación de UI/UX completada.

- **Decisión/Explicación:** Se crearon todos los servicios funcionales de `DashboardService`, `AuthService`, y luego se procedió a realizar las pruebas unitarias exhaustivas con `Jest` sobre la lógica de gestión de estados, una vez que el usuario dio el visto bueno.

## Prompt 6, 7 & 11: Mejoras Visuales, UX/UI, y Layouts

**Objetivo:** Implementar una interfaz moderna, limpia, intuitiva y responsive, evitando solapamientos de texto en inputs (Material Fields) y mejorando radicalmente la apariencia visual.

- **Decisión/Explicación:** Se incorporaron fuentes nativas (Inter y Roberto), CSS Variables, y el tema base precompilado de Angular Material (`indigo-pink.css`) en `styles.scss` para arreglar los "inputs rotos". Se transformó el Dashboard para utilizar un sistema de Grid/Flex "Glassmorphism", creando tarjetas tipo tablero interactivo para la gestión Drag & Drop de transacciones con un espaciado (`padding`) correcto que respeta el UX/UI moderno.

## Prompt 9 & 10: Componentes Transversales en `/shared` y Lazy Loading

**Objetivo:** Mover el Navbar al folder `shared` y asegurar el correcto uso de Lazy Loading en el ruteo de la aplicación.

- **Decisión/Explicación:** Se creó `app-navbar` en `src/app/shared/components/navbar` para independizar esta lógica visual. En `app.routes.ts`, se refactorizó el sistema para utilizar `loadComponent: () => import(...)` de manera anidada, envolviendo el sistema hijo bajo el layout y aplicando la seguridad adecuada.

## Prompt 11b: Revisión de Guards de Seguridad y Redirecciones

**Objetivo:** Proteger las rutas y validar el flujo natural: Iniciar siempre en `/login`, redireccionar allí cuando se cierre sesión, y blindar el Dashboard.

- **Decisión/Explicación:** Se refinaron `auth.guard.ts` y `public.guard.ts` asegurando la redirección inmediata e incondicional hacia la ruta de autenticación. En `auth.service.ts`, el ciclo de cerrado de sesión destruye el token y ejecuta `router.navigate(['/login'])` asíncronamente para proteger toda la plataforma.
