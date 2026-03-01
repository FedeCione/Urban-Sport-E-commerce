const express = require('express');

const router = express.Router();
const userSession = require('../middlewares/userSession');
const adminCheckValidator = require('../middlewares/userAdminCheck');
const { allProducts, allCategories, oneCategory } = require('../controllers/api/index.controller');

// Products APIs
router.get('/products', userSession, adminCheckValidator, allProducts);

// Categories APIs
router.get('/categories', userSession, adminCheckValidator, allCategories);
router.get('/categories/:id', userSession, adminCheckValidator, oneCategory);


module.exports = router;
