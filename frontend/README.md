# KashLy — Frontend

Interfaz web de **KashLy**, una aplicación de gestión financiera personal orientada a la organización de presupuestos por categorías, control de gastos y visualización de métricas en un panel administrativo.

Construida con **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Heroicons** y **Zod**, conectada a un backend REST construido con **Express**, **Sequelize** y **PostgreSQL**.

---

## ✨ Características principales

* **Página de inicio modular:** secciones dedicadas a la propuesta de valor (`HeroSection`), flujo de uso (`HowItWorksSection`) y llamado a la acción (`CtaSection`) con identidad visual en tonos esmeralda (`#47A329` / `#15803D`) y tipografía de alto contraste (`#141B2D`).
* **Panel administrativo (`AdminDashboardPage`):** resumen de presupuestos con KPIs generales (`DashboardMetrics`), distribución y peso porcentual de cada categoría (`BudgetsByCategory`) y atajos frecuentes (`QuickActions`).
* **Resolución amigable de categorías:** mapeo de identificadores y claves de categoría desde `@/src/data/categories` para mostrar nombres legibles en lugar de IDs o valores crudos.
* **Gestión de perfil y autenticación:** formularios de acceso/registro y ajustes de perfil (`ProfileForm`) restringiendo la edición del canal activo (`email` o `phone`) según el registro del usuario.
* **Validación tipada:** esquemas de datos con **Zod** y servicios de consumo conectados al API del backend.

---

## 🎥 Demo y evidencias para revisión

* **Aplicación desplegada:** `[Agregar URL de Netlify / Vercel]`
* **Video recorrido (1–2 min):** `[Agregar enlace a video mostrando login, dashboard y presupuestos]`
* **Capturas recomendadas:** `Home`, `Admin Dashboard`, `Presupuestos por categoría` y `Ajustes de perfil`.

> **Nota sobre entornos gratuitos:** si el backend o la base de datos en planes gratuitos estuvo inactiva o alcanzó su límite/vencimiento, la primera petición puede demorar en despertar o requerir reactivación/nueva instancia. En esos casos, el video recorrido y la ejecución local permiten revisar el proyecto sin interrupciones.

---

## 🛠️ Stack tecnológico

* **Framework:** [Next.js](https://nextjs.org) (App Router) con optimización de fuentes vía `next/font`
* **Lenguaje:** TypeScript
* **Estilos e íconos:** Tailwind CSS y [Heroicons](https://heroicons.com)
* **Validación de esquemas:** Zod
* **Backend asociado:** Node.js / Express + Sequelize + PostgreSQL

---

## 🚀 Cómo ejecutar el frontend en local

1. **Instala las dependencias:**

   ```bash
   npm install
   # o
   yarn install
   # o
   pnpm install
   # o
   bun install
   ```

2. **Configura las variables de entorno:**

   Crea un archivo `.env.local` en la raíz del proyecto frontend con las variables necesarias para apuntar a tu backend y configuración de sesión/API (por ejemplo, la URL base del servidor Express).

3. **Inicia el servidor de desarrollo:**

   ```bash
   npm run dev
   # o
   yarn dev
   # o
   pnpm dev
   # o
   bun dev
   ```

4. **Abre la aplicación:**

   Visita <http://localhost:3000> en tu navegador. Los cambios en `app/` y en los componentes se reflejan automáticamente.

---

## 📁 Organización general

* `app/` — Rutas, layouts y páginas del App Router (`page.tsx`, vistas de autenticación y panel `/admin`).
* `components/` — Componentes modulares de interfaz (`HeroSection`, `HowItWorksSection`, `CtaSection`, `DashboardMetrics`, `BudgetsByCategory`, `QuickActions`, `ProfileForm`).
* `src/data/categories` — Catálogo de categorías y utilidades de resolución de nombres/íconos.
* `src/schemas` — Esquemas de validación con Zod y tipos compartidos.
* `src/services` y `src/utils` — Peticiones al backend y formateadores (como moneda y porcentajes).

---

## 📚 Recursos y despliegue

* **Documentación de Next.js:** [nextjs.org/docs](https://nextjs.org/docs)
* **Guía interactiva de Next.js:** [nextjs.org/learn](https://nextjs.org/learn)
* **Despliegue:** compatible con **Netlify** o **Vercel**; asegúrate de configurar las variables de entorno del frontend antes de construir (`npm run build`).
