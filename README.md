# SauceDemo E2E — Playwright Test Suite

Proyecto de automatización E2E para [SauceDemo](https://www.saucedemo.com) usando **Playwright + TypeScript** con arquitectura **Page Object Model (POM)**.

## Flujo automatizado

```
Login → Agregar artículo al carrito → Checkout → Confirmar orden → Logout
```

## Estructura del proyecto

```
saucedemo-e2e/
├── fixtures/
│   └── testData.ts          # Credenciales, productos y datos de prueba
├── pages/
│   ├── LoginPage.ts         # POM — Página de login
│   ├── InventoryPage.ts     # POM — Catálogo de productos
│   ├── CartPage.ts          # POM — Carrito de compras
│   └── CheckoutPage.ts      # POM — Flujo de checkout (pasos 1 y 2 + confirmación)
├── tests/
│   └── e2e.purchase.spec.ts # Test principal + casos de borde
├── reports/                 # Reportes HTML y JSON (generados en ejecución)
├── playwright.config.ts     # Configuración de Playwright
├── tsconfig.json
└── package.json
```

## Requisitos

- Node.js >= 18
- npm >= 9

## Instalación

```bash
# 1. Instalar dependencias
npm install

# 2. Instalar navegadores de Playwright
npm run install:browsers
# o bien: npx playwright install
```

## Ejecución

```bash
# Todos los tests (headless, todos los browsers)
npm test

# Solo Chromium
npm run test:chromium

# Con navegador visible
npm run test:headed

# Modo UI interactivo (recomendado para desarrollo)
npm run test:ui

# Modo debug paso a paso
npm run test:debug
```

## Reportes

Después de ejecutar los tests:

```bash
# Abrir reporte HTML interactivo
npm run report
```

Los artefactos (screenshots, videos, traces) se guardan en `reports/` y `test-results/` solo en caso de fallos.

## Credenciales de prueba

| Usuario         | Contraseña     |
|-----------------|----------------|
| standard_user   | secret_sauce   |
| locked_out_user | secret_sauce   |

## Tests incluidos

| Test | Descripción |
|------|-------------|
| Happy path completo | Login → carrito → checkout → logout |
| Credenciales vacías | Valida mensaje de error al hacer login sin datos |
| Contraseña incorrecta | Valida mensaje de error con credenciales inválidas |
| Checkout sin info | Valida que no se pueda continuar sin llenar el formulario |

## Arquitectura

- **Page Object Model (POM)**: cada página tiene su propia clase con locators y métodos de acción
- **test.step()**: pasos nombrados para trazabilidad en reportes
- **Data fixtures**: datos de prueba centralizados, fáciles de mantener
- **Locators `data-test`**: robustos ante cambios de estilos y estructura HTML
- **Multi-browser**: Chromium, Firefox y WebKit configurados
