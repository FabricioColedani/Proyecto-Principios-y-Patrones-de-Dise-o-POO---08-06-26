# Sistema de Gestión de Suscripciones y Facturación Premium

Backend en TypeScript que gestiona usuarios, planes de suscripción y pagos automáticos aplicando **principios SOLID** y **patrones de diseño**.

## Patrones Implementados

| Patrón | Ubicación | Rol |
|--------|-----------|-----|
| **Singleton** | `src/Config/DatabaseConnection.ts`, `AppConfig.ts` | Persistencia en memoria y configuración global |
| **Factory Method** | `src/Factories/NotificationFactory.ts`, `PlanFactory.ts` | Creación dinámica de notificadores y planes |
| **Repository** | `src/Repositories/` | Abstracción CRUD para User, Subscription, Invoice |
| **Observer** | `src/Services/PaymentService.ts` + `src/Observers/` | Eventos post-pago (factura, métricas, acceso) |
| **MVC** | `Models/`, `Controllers/`, `Views/` | Separación de datos, lógica de flujo e interfaz CLI |

## Principios SOLID

- **S** — Cada clase tiene una responsabilidad única (Controller ≠ Service ≠ Repository).
- **O** — Nuevos canales (`WhatsAppNotifier`), planes o procesadores (`CryptoPaymentProcessor`) se agregan sin modificar código existente.
- **L** — `FreePlan`, `PremiumPlan` y `EnterprisePlan` son intercambiables vía la clase base `Plan`.
- **I** — Interfaces segregadas: `INotifier`, `IPaymentProcessor`, `IUserRepository`, etc.
- **D** — Servicios y controladores dependen de abstracciones inyectadas en constructores.

## Estructura del Proyecto

```
src/
├── Config/          # Singleton (DB + AppConfig)
├── Models/          # Entidades puras
├── Repositories/    # Acceso a datos
├── Factories/       # Planes y notificaciones
├── Services/        # Lógica de negocio
├── Observers/       # Reacciones post-pago
├── Controllers/     # Coordinación MVC
├── Views/           # Interfaz consola
├── container.ts     # IoC / inyección de dependencias
└── main.ts          # Punto de entrada + demo
```

## Requisitos

- Node.js 18+
- npm

## Instalación y Ejecución

```bash
npm install
npm run demo
```

O en modo desarrollo:

```bash
npm run dev -- --demo
```

## Docker

```bash
docker compose up --build
```

## Flujo de la Demo

1. **Registro** — Se crea un usuario vía `UserController` → `UserService` → `UserRepository` → `DatabaseConnection`.
2. **Suscripción** — El usuario elige un plan Premium creado por `PlanFactory`.
3. **Pago** — `PaymentService` procesa la transacción y dispara el patrón **Observer**:
   - `EmailNotificationObserver` — Genera factura y envía notificación (vía `NotificationFactory`).
   - `MetricsServiceObserver` — Actualiza ingresos totales.
   - `AccessControlObserver` — Activa acceso premium del usuario.

## Diagrama UML

Ver [`docs/diagrama-uml.puml`](docs/diagrama-uml.puml). Puedes visualizarlo con [PlantUML](https://plantuml.com/) o extensiones de VS Code/Cursor.

## Extensibilidad (Open/Closed)

Para agregar un nuevo método de pago, implementa `IPaymentProcessor`:

```typescript
// src/Services/CryptoPaymentProcessor.ts (incluido como ejemplo)
class CryptoPaymentProcessor implements IPaymentProcessor { ... }
```

Para un nuevo canal de notificación, implementa `INotifier` y extiende `NotificationFactory`.
