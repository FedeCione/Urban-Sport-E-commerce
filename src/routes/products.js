const express = require('express');

const router = express.Router();
const { carrito, productDetail, checkout, confirmacion } = require('../controllers/products.controller');

const userSession = require('../middlewares/userSession');
const categoriesHeader = require('../utils/categoriesHeader');

router.use(categoriesHeader);

router.get('/carrito', carrito);
router.get('/productDetail/:id', productDetail);
router.get('/checkout', checkout);
router.get('/confirmacion', confirmacion);

module.exports = router;
