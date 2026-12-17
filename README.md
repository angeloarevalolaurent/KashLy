# KashLy

Aplicación web de gestión financiera personal enfocada en la organización de presupuestos por categorías, control de gastos y visualización de métricas en un panel administrativo.

## ✨ Características principales

* **Panel de control (`AdminDashboardPage`):** resumen general con métricas clave (`DashboardMetrics`), distribución y peso porcentual de cada categoría (`BudgetsByCategory`) y accesos directos (`QuickActions`).
* **Presupuestos por categoría:** organización de rubros mediante un catálogo de categorías (`Ahorro`, `Comida`, `Casa`, `Gastos Varios`, `Ocio`, `Salud`, `Suscripciones`) con resolución de nombres legibles e íconos.
* **Autenticación y perfil de usuario:** flujo de acceso/registro y ajustes de perfil con restricción del canal de contacto (`email` o `phone`) según el registro del usuario.
* **Arquitectura modular:** componentes desacoplados en Next.js App Router, TypeScript, Tailwind CSS y Heroicons, integrados con backend, Sequelize y esquemas validados con Zod.

## 🎥 Demo y evidencia visual

* **Demo en vivo:** `[Agregar enlace de despliegue]`
* **Video recorrido (1–2 min):** `[Agregar enlace a YouTube / Loom / drive]`
* **Capturas clave: **![Login](./frontend//public/login.png) 
* ![Presupuesto de KashLy](./frontend/public/budgets.png) 
* **![Gastos](./frontend//public/expense.png) 

> **Nota sobre entornos gratuitos:** si la instancia o base de datos gratuita estuvo inactiva o venció su periodo de prueba, la demo en vivo puede tardar en despertar o requerir reactivación/nueva base de datos. En ese caso, puedes revisar el video recorrido, las capturas o ejecutar el proyecto en local siguiendo los pasos de abajo.

## 🛠️ Stack tecnológico

* **Frontend:** Next.js (App Router), TypeScript, Tailwind CSS, Heroicons
* **Validación y datos:** Zod, servicios/acciones del lado del servidor
* **Backend, ORM y base de datos:** API REST (Node.js / Express), Sequelize y base de datos relacional (PostgreSQL)

## 🚀 Cómo ejecutarlo en local

1. **Clona el repositorio e instala dependencias:**
   ```bash
   git clone <URL_DEL_REPOSITORIO>
   cd <CARPETA_DEL_PROYECTO>
   npm install

## Configura las variables de entorno:
Crea un archivo .env o .env.local a partir de tu archivo de ejemplo y define las variables requeridas (URL del backend/API, base de datos/Sequelize y secretos de autenticación).

**Levanta el entorno de desarrollo:**
 ```bash
npm run dev