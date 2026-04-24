## ✅ ¿Qué hemos construido hasta ahora? (Logrado)

### Contexto Global y Frontend
1. **Infraestructura Base:** Proyecto orquestado en Angular 21, segmentando Responsabilidades (Core, Shared, Data, Presentation).
2. **Arquitectura Zoneless:** Migramos a `provideZonelessChangeDetection` para máximo rendimiento y compatibilidad con Signals sin necesidad de `zone.js`.
3. **Diseño Premium "Azure Blur":**
    - Implementación de un sistema de diseño basado en **Glassmorphism**.
    - Paleta de colores Azure (Blues/Cyans) con desenfoques de fondo premium.
    - Modularización: Se extrajeron todos los templates y estilos de los diálogos del Dashboard a componentes independientes.
4. **Sistema de Testing:** Jest incorporado para la capa UI; validadas las matemáticas de transferencias.
5. **Máxima Seguridad Frontal:**
    - `auth.guard.ts` asegurando revisiones estructurales.
    - `ApiAuthService` implementado para integración real.
    - `AuthInterceptor` configurado para JWT e inyectado en `app.config.ts`.

16. **Nueva Arquitectura UI/UX:**
    - Refactorización de la lista de billeteras al modelo **CSS Grid** (comportamiento responsivo 3 columnas en Desktop a 1 en Mobile).
    - Agregado soporte **`flex-wrap`** generalizado para evitar desbordamientos de texto.
    - Corrección nativa de selectores `.mat-mdc-select-panel` garantizando el fondo opaco y los *paddings* de Angular Material.
17. **Capa Funcional Ampliada:**
    - Se incorporó la UI de **Registro de Usuario** interactiva en el mismo componente de Login.
    - Captura centralizada de alertas coherentes desde la capa HTTP hacia `Toast` y `Error`.
    - Resolución de colisiones por referencias cruzadas del estado local (MockDuplications).
18. **Flow de Código Moderno:**
    - Repositorio refactorizado mediante **Gitflow** separando estrictamente todos los `features`.
    - HTML Migrado exitosamente a la **Directiva Nativa @Control-Flow** (`@if`, `@for`).

### Contexto Backend
1. **Seguridad JWT Nativa:** Implementación de `JwtService`, `JwtAuthenticationFilter` y `SecurityConfig` en Spring Boot 3.
2. **Servicios Ampliados:** Finalizados los repositorios de Billetera y Transacciones. Incorporado soporte de `initialBalance` y endpoints de `Register`.
3. **Repositorio Organizado:** Migración completada a **Gitflow** almacenando un historial granular en `develop`.

---

## 🚧 ¿Qué nos falta por concluir? (Handoff)

**Próximos pasos determinantes:**

1. **Resolver el entorno Java:** El host presenta un desajuste de `JAVA_HOME`. Las pruebas `mvnw test` se bloquean. Una vez configurado, el backend completo junto a sus Integration Tests estará funcional.
2. **Rehabilitar Tests Frontend:** Debido a la reciente refactorización profunda (Señales, Control-Flow Nativo y Zoneless Angular 21), la configuración de `Jest` debe actualizarse y recalar porque sufre rupturas de sintaxis/DOM al correr `npx jest`.
3. **El Interruptor de API Real:** Cuando el Backend levante, ir a `src/environments/environment.ts` en Angular y cambiar `mock: false` para arrancar el entorno Full-Stack.
