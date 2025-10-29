# Playwright Login Flow Test

Mi proyecto de automatización de pruebas del día - implementando un flujo completo de login con Playwright y TypeScript. Este es parte de mi reto personal de subir un proyecto de testing cada día a GitHub.

## 🎯 Objetivo del Día

Crear una suite de pruebas robusta que valide todos los escenarios posibles del flujo de login en una aplicación web real.

## ✅ Lo que implementé hoy

- Suite completa de pruebas de login con Playwright
- Validación de credenciales correctas e incorrectas
- Flujo completo de logout
- Verificación de elementos UI
- Configuración de reportes HTML
- Tests con diferentes navegadores

## 📋 Prerrequisitos

- Node.js (versión 16 o superior)
- npm o yarn

## 🛠️ Setup rápido

```bash
# Clonar y entrar al proyecto
git clone <tu-repo>
cd playwright-login-flow-test

# Instalar dependencias
npm install

# Instalar navegadores
npm run install:browsers
```

## 🧪 Cómo ejecutar

```bash
# Ejecutar todas las pruebas
npm test

# Ver las pruebas en acción
npm run test:headed

# Modo debug (útil para desarrollo)
npm run test:debug

# Ver reporte HTML
npm run report
```

## 📊 Estructura del Proyecto

```
playwright-login-flow-test/
├── tests/
│   └── login.spec.ts          # Archivo principal de pruebas
├── playwright.config.ts       # Configuración de Playwright
├── package.json              # Dependencias y scripts
└── README.md                 # Este archivo
```

## 🧪 Qué pruebas incluí

**Login exitoso**: Usuario `tomsmith` con contraseña `SuperSecretPassword!`
- Verifica redirección a área segura
- Confirma mensaje de éxito
- Valida que aparece el botón de logout

**Login fallido**: Diferentes escenarios de error
- Credenciales incorrectas
- Campos vacíos (usuario/contraseña)
- Validación de mensajes de error

**Flujo completo de logout**
- Login → Verificación → Logout
- Confirma redirección y mensaje de logout

**Validación de UI**
- Elementos presentes en página de login
- Elementos correctos en área segura

## 📈 Reportes

Se genera automáticamente un reporte HTML con:
- Screenshots de fallos
- Videos de ejecución
- Tiempo de ejecución
- Trazas detalladas

```bash
npm run report
```

## 🔧 Para modificar

**Cambiar credenciales** en `tests/login.spec.ts`:
```typescript
const validCredentials = {
  username: 'tu_usuario',
  password: 'tu_contraseña'
};
```

**Agregar más pruebas**: Crear archivos `.spec.ts` en `tests/`

## 🐛 Si algo falla

```bash
# Navegadores no encontrados
npm run install:browsers

# Timeout issues - aumentar en playwright.config.ts
actionTimeout: 30000
```

---

**Día 1/365** - Reto de automatización de pruebas diarias 🚀
