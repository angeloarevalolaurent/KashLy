
# KashLy

Aplicación web full-stack de gestión financiera personal enfocada en la organización de presupuestos por categorías, control de gastos y visualización de métricas en un panel administrativo.

## ✨ Características principales

* **Panel de control (`AdminDashboardPage`):** resumen general con métricas clave (`DashboardMetrics`), distribución y peso porcentual de cada categoría (`BudgetsByCategory`) y accesos directos (`QuickActions`).
* **Presupuestos por categoría:** organización de rubros mediante un catálogo de categorías (`Ahorro`, `Comida`, `Casa`, `Gastos Varios`, `Ocio`, `Salud`, `Suscripciones`) con resolución dinámica de nombres legibles e íconos.
* **Autenticación multicanal y recuperación:** registro e inicio de sesión con correo electrónico o teléfono (selector de país), recuperación de contraseña mediante envío y validación de token, y perfil con restricción del canal de contacto (`email` o `phone`) según el registro.
* **Presupuestos y gastos anidados:** gestión de `budgets` con `expenses` asociados que impactan en tiempo real en el disponible, además de actualización de nombre, correo y contraseña.
* **Arquitectura modular:** componentes desacoplados en Next.js App Router, TypeScript, Tailwind CSS y Heroicons, integrados con API REST en Express, Sequelize y esquemas validados con Zod.

## 🎥 Demo y evidencia visual

* **Demo en vivo:** [https://kash-ly.vercel.app/](https://kash-ly.vercel.app/)
* **Video recorrido:** [https://youtu.be/Jf2_hNMe3PE](https://youtu.be/Jf2_hNMe3PE)
* **Repositorio / GitHub:** [https://github.com/angeloarevalolaurent](https://github.com/angeloarevalolaurent)
* **LinkedIn:** [https://www.linkedin.com/in/angeloarevalolaurente/](https://www.linkedin.com/in/angeloarevalolaurente/)

### Capturas clave

| Login | Presupuestos | Gastos |
| :---: | :---: | :---: |
| ![Login](./frontend/public/login.png) | ![Presupuesto de KashLy](./frontend/public/budgets.png) | ![Gastos](./frontend/public/expense.png) |

> **Nota sobre entornos gratuitos:** si la instancia o base de datos gratuita estuvo inactiva o venció su periodo de prueba, la demo en vivo puede tardar en despertar (*cold start*) o requerir reactivación/nueva base de datos. En ese caso, puedes revisar el video recorrido, las capturas o ejecutar el proyecto en local siguiendo los pasos de abajo.

## 🛠️ Stack tecnológico

* **Frontend:** Next.js (App Router), TypeScript, Tailwind CSS, Heroicons
* **Validación y datos:** Zod, Server Actions / servicios del lado del servidor
* **Backend, ORM y base de datos:** API REST (Node.js / Express), Sequelize y PostgreSQL

## 🚀 Cómo ejecutarlo en local

1. **Clona el repositorio e instala dependencias:**
   ```bash
   git clone [https://github.com/angeloarevalolaurent/KashLy.git](https://github.com/angeloarevalolaurent/KashLy.git)
   cd KashLy
   npm install
   ```

2. **Configura las variables de entorno:**
   Crea un archivo `.env` o `.env.local` a partir de tu archivo de ejemplo y define las variables requeridas (`API_URL`, `NEXT_URL`, credenciales de PostgreSQL/Sequelize y secretos de autenticación).

3. **Levanta el entorno de desarrollo:**
   ```bash
   npm run dev
   ```
```

### Ajustes hechos
* **Enlaces integrados:** se añadieron la demo en Vercel, el video de YouTube, GitHub y LinkedIn. *(Si el repo de KashLy tiene URL propia distinta a `.../KashLy.git`, cámbiala en el `git clone`).*
* **Sintaxis arreglada:** se cerraron los bloques ``` y se corrigieron las rutas `./frontend//public/...` a `./frontend/public/...`, además de ordenar las capturas en una tabla.
