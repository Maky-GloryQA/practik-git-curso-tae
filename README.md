# 🎭 Playwright Tests Practice

Este repositorio contiene mi práctica de automatización de pruebas End-to-End utilizando **Playwright** con **JavaScript**.

El objetivo de este proyecto es fortalecer mis conocimientos en automatización de pruebas, aplicando buenas prácticas y explorando diferentes escenarios de testing sobre una aplicación web de e-commerce.

---

## 🚀 Tecnologías utilizadas

- Playwright
- JavaScript
- Node.js
- Git & GitHub
- Visual Studio Code

---

## 📂 Estructura del proyecto

```
tests/
│
├── e2e-ecommerce.spec.js
├── glory-login-ecomerce.spec.js
│
playwright.config.js
package.json
README.md
```

---

## ✅ Escenarios automatizados

Actualmente el proyecto incluye pruebas para:

- Login exitoso
- Validación de credenciales inválidas
- Logout
- Validaciones de formularios
- Escenarios de productos
- Mocking de respuestas del Backend
- Manejo de errores HTTP
- Validaciones con Assertions
- Uso de Hooks (`beforeEach`)
- Intercepción de peticiones con `page.route()`

---

## 📦 Instalación

Clonar el repositorio

```bash
git clone https://github.com/Maky-GloryQA/playwright-tests-practice.git
```

Entrar al proyecto

```bash
cd playwright-tests-practice
```

Instalar dependencias

```bash
npm install
```

Instalar Playwright

```bash
npx playwright install
```

---

## ▶️ Ejecutar pruebas

Ejecutar todas las pruebas

```bash
npx playwright test
```

Ejecutar una prueba específica

```bash
npx playwright test nombre-del-archivo.spec.js
```

Modo UI

```bash
npx playwright test --ui
```

Modo Headed

```bash
npx playwright test --headed
```

---

## 📊 Reporte HTML

Después de ejecutar las pruebas:

```bash
npx playwright show-report
```

---

## 📚 Conceptos practicados

- Locators
- Assertions
- Hooks
- API Mocking
- Route Interception
- Backend Testing
- HTTP Status Codes
- Buenas prácticas de Playwright

---

## 🎯 Objetivo

Este repositorio forma parte de mi proceso de aprendizaje en QA Automation.

Cada nuevo ejercicio representa un nuevo concepto aprendido y aplicado utilizando Playwright.

---

## 👩‍💻 Autor

**McGlory Tovar**

QA Analyst | QA Automation (Learning Playwright)

GitHub:
https://github.com/Maky-GloryQA
