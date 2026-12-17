# KashLy — Backend API (Node.js + Express + TypeScript)

Servicio backend de **KashLy** para la gestión de presupuestos por categorías, control de gastos y autenticación/perfil de usuario, construido con **Node.js**, **Express** y **TypeScript**.

## ✨ Características

* **API REST con Express y TypeScript:** tipado estático, compilación a producción y separación limpia entre el punto de entrada y la configuración de la aplicación.
* **Persistencia con PostgreSQL y Sequelize:** modelado relacional, consultas y migraciones/sincronización para presupuestos, gastos y usuarios.
* **Validación de datos:** verificación de entradas y esquemas para mantener la integridad de la información.
* **Desarrollo ágil:** recarga automática en desarrollo con **Nodemon** y scripts definidos en `package.json`.

## 📁 Estructura del proyecto

```text
src/
 ├── index.ts      # Punto de entrada: levanta el servidor HTTP y conecta la base de datos
 ├── server.ts     # Configuración de Express, middlewares, rutas y manejo de errores
 ├── config/       # Variables de entorno, conexión a BD (Sequelize) y configuraciones
 ├── controllers/  # Lógica de controladores por recurso
 ├── middleware/   # Autenticación, validación y middlewares transversales
 ├── models/       # Modelos y asociaciones de Sequelize
 └── routes/       # Definición de endpoints de la API
```

*(Ajusta las subcarpetas de `src/` según la organización exacta de tu repositorio).*

## ⚙️ Instalación y ejecución local

1. **Instala las dependencias:**
   ```bash
   npm install
   ```

2. **Configura las variables de entorno:**
   Crea un archivo `.env` a partir de tu archivo de ejemplo (si aplica) con las credenciales de base de datos, puerto y secretos de autenticación.

3. **Ejecuta en modo desarrollo:**
   ```bash
   npm run dev
   ```

4. **Compila y ejecuta para producción:**
   ```bash
   npm run build
   npm start
   ```

*(Verifica los nombres exactos de tus scripts en `package.json`).*

## 🧩 Uso como template

Si estás reutilizando esta estructura base para un nuevo servicio backend:

1. Haz clic en **"Use this template"** (o clona el repositorio) y crea tu nuevo proyecto.
2. Ajusta variables de entorno, conexión de base de datos y rutas del dominio.
3. Conserva la separación entre `server.ts` y `index.ts` para facilitar pruebas y despliegues.

## 🌐 Notas sobre despliegue y entornos gratuitos

* En planes gratuitos de hosting o bases de datos (por ejemplo, Render o servicios de base de datos gestionados), las instancias pueden suspenderse por inactividad o tener límites de tiempo/uso, lo que puede provocar demoras en el primer arranque o requerir reactivación/actualización de credenciales.
* Para revisión de portafolio o entrevistas, se recomienda documentar las variables de entorno necesarias y acompañar la demo con capturas o un video recorrido si el entorno en vivo no está activo en ese momento.
```

### Mejoras principales aplicadas
* **Sin secciones repetidas:** se unificaron los pasos de `npm install` y `npm run dev` en una sola guía de instalación y ejecución.
* **Coherencia con el stack del proyecto:** se actualizó la referencia de MERN a **Node.js, Express, TypeScript, Sequelize y PostgreSQL**, manteniendo tu base de `index.ts` y `server.ts`.
* **Estructura más clara y escalable:** se ordenó la jerarquía de `src/` y se añadió una nota práctica sobre entornos gratuitos para portafolio.

¿Quieres que agreguemos una tabla con los grupos de endpoints (por ejemplo `/auth`, `/budgets`, `/expenses`) o los comandos exactos de Sequelize que usas en el backend?
