# Urban-Sport

E-commerce de indumentaria y calzado deportivo. Proyecto de portfolio desarrollado con Node.js, Express y MySQL.

---
## Capturas

### Inicio — Banner y catálogo
![Home](public/images/screenshots/Screenshot_1.png)

### Grilla de productos
![Productos](public/images/screenshots/Screenshot_2.png)

### Detalle de producto
![Detalle](public/images/screenshots/Screenshot_3.png)

### Carrito de compras
![Carrito](public/images/screenshots/Screenshot_7.png)

### Checkout
![Checkout](public/images/screenshots/Screenshot_8.png)

### Iniciar sesión
![Login](public/images/screenshots/Screenshot_4.png)

### Crear cuenta
![Registro](public/images/screenshots/Screenshot_5.png)

### Panel de administración
![Admin](public/images/screenshots/Screenshot_6.png)
---

## Características

- Catálogo de productos con filtros por categoría, marca y precio
- Buscador de productos
- Página de detalle de producto con galería de imágenes, selector de talle y color
- Carrito de compras persistente (localStorage)
- Flujo de checkout con validación de formulario
- Registro e inicio de sesión de usuarios con hashing de contraseña (bcryptjs)
- Perfil de usuario con foto de perfil
- Panel de administración completo: productos, marcas, categorías, subcategorías, talles, colores y usuarios
- Tema claro / oscuro con persistencia en localStorage
- Diseño responsive (mobile-first)

---

## Stack tecnológico

| Capa | Tecnología |
|---|---|
| Backend | Node.js + Express |
| Plantillas | EJS |
| Base de datos | MySQL 8 + Sequelize ORM |
| Autenticación | express-session + bcryptjs |
| Uploads | Multer (imágenes locales) |
| Validaciones | express-validator |
| Frontend | CSS custom properties, Vanilla JS |
| Tipografía | Barlow Condensed + Roboto (Google Fonts) |
| Íconos | Font Awesome 5 |
| Carousel | Glider.js |
| Alertas | SweetAlert |
| Contenedor DB | Docker + MySQL 8 |

---

## Requisitos previos

- [Node.js](https://nodejs.org/) v16 o superior
- [Docker](https://www.docker.com/) (para levantar MySQL fácilmente) **o** MySQL 8 instalado localmente
- npm

---

## Instalación y puesta en marcha

### 1. Clonar el repositorio

```bash
git clone https://github.com/FedeCione/Urban-Sport-Project.git
cd Urban-Sport-Project
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Copiá el archivo de ejemplo y completá los valores:

```bash
cp .example.env .env
```

```env
DB_NAME=urban_sport
DB_USER=root
DB_PASSWORD=secret
DB_HOST=localhost
DB_PORT=3306
SESSION_SECRET=una_clave_secreta_larga
ADMIN_EMAIL=admin@urbansport.com
ADMIN_PASSWORD=admin123
```

### 4. Levantar la base de datos con Docker

```bash
docker-compose up -d
```

> Si preferís usar tu MySQL local, omitir este paso y asegurarte de que el servidor esté corriendo.

### 5. Ejecutar migraciones y seeders

```bash
npm run migrate
npm run seed
```

Esto crea todas las tablas y carga los datos de prueba (productos, marcas, categorías, usuarios de ejemplo).

### 6. Iniciar el servidor

```bash
# Producción
npm start

# Desarrollo (con hot-reload)
npm run dev
```

Abrí [http://localhost:3020](http://localhost:3020) en tu navegador.

---

## Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm start` | Inicia el servidor en modo producción |
| `npm run dev` | Inicia el servidor con nodemon (hot-reload) |
| `npm run migrate` | Ejecuta todas las migraciones |
| `npm run migrate:undo` | Revierte todas las migraciones |
| `npm run seed` | Carga todos los seeders |
| `npm run seed:undo` | Revierte todos los seeders |

---

## Estructura del proyecto

```
Urban-Sport-Project/
├── public/
│   ├── images/          # Imágenes estáticas y uploads de productos
│   ├── javascripts/     # JS del cliente (store, carrito, validaciones, etc.)
│   └── stylesheets/     # CSS por página + variables de diseño
├── src/
│   ├── app.js           # Entry point de Express
│   ├── bin/www          # Servidor HTTP
│   ├── controllers/     # Lógica de cada ruta
│   ├── database/
│   │   ├── config/      # Configuración de Sequelize
│   │   ├── migrations/  # Esquema de base de datos
│   │   ├── models/      # Modelos Sequelize
│   │   └── seeders/     # Datos de prueba
│   ├── middlewares/     # Sesión, admin check, etc.
│   ├── routes/          # Definición de rutas (home, products, users, admin, api)
│   ├── utils/           # Multer, manejo de archivos locales
│   ├── validations/     # Reglas express-validator
│   └── views/           # Plantillas EJS
│       ├── admin/       # Vistas del panel de administración
│       └── partials/    # Header, footer, modal, etc.
├── testsprite_tests/    # Plan de tests y resultados
├── .example.env         # Plantilla de variables de entorno
├── docker-compose.yml   # Configuración de MySQL en Docker
└── .sequelizerc         # Configuración de rutas para Sequelize CLI
```

---

## Roles de usuario

| Rol | Acceso |
|---|---|
| Visitante | Catálogo, búsqueda, detalle de producto |
| Usuario registrado | Todo lo anterior + carrito, checkout, perfil |
| Administrador | Todo lo anterior + panel de administración (`/admin`) |

El usuario administrador se configura mediante las variables `ADMIN_EMAIL` y `ADMIN_PASSWORD` en el `.env` y se crea automáticamente al correr los seeders.

---

## Licencia

Este proyecto es de uso educativo y de portfolio. No está destinado a uso comercial.
