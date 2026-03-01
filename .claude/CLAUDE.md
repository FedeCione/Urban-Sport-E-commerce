# Urban-Sport Project

E-commerce de ropa deportiva. Proyecto de portfolio — priorizar features visibles y UI limpia.

## Stack
Node.js + Express + EJS + MySQL + Sequelize

## Estructura
```
src/
  app.js                        ← entry point, session, middleware, rutas
  routes/                       ← home.js, products.js, admin.js, users.js, apiRoutes.js
  controllers/
    homeController.js
    productsControllers.js
    adminControllers.js         ← + adminBrands/Categories/Colours/Sizes/Subcategories/Users
    usersControllers.js
  database/models/              ← Product, Brand, Category, Subcategory, Image, Size, Colour,
                                   Size_product, Colour_product, User, index.js
  views/                        ← plantillas EJS en español
    partials/                   ← header, footer, etc.
public/
  stylesheets/
  javascripts/                  ← store.js, cartShopping.js, home.js, etc.
  images/
```

## Asociaciones del modelo Product
- `product_brand` → belongsTo Brand
- `subcategories` → belongsTo Subcategory
- `images` → hasMany Image (campo `name`, ruta pública: `/images/admin/productos/`)
- `sizes` → belongsToMany Size via Size_product
- `colours` → belongsToMany Colour via Colour_product

## Rutas principales
| Ruta | Vista |
|---|---|
| `GET /` | home.ejs — listado con filtros por categoría, marca y orden de precio |
| `GET /search` | results.ejs |
| `GET /products/productDetail/:id` | productDetail.ejs |
| `GET /products/carrito` | carrito.ejs |
| `GET /products/checkout` | checkout.ejs |
| `GET /products/confirmacion` | confirmacion.ejs |

## Carrito
- Basado en localStorage: clave `productsInCart` (objeto keyed por product.id), `totalCost`, `cartNumbers`
- `public/javascripts/store.js` → agrega productos al carrito desde cards y detalle
- `public/javascripts/cartShopping.js` → renderiza tabla del carrito con controles de cantidad y eliminación
- Checkout es mock: limpia localStorage y redirige a confirmación

## Convenciones
- UI y templates en español
- Imágenes de productos en `/images/admin/productos/`
- Variables de entorno en `.env` (nunca commitear)
- Session secret desde `process.env.SESSION_SECRET`
