const express = require('express');

const router = express.Router();
const userSession = require('../../middlewares/userSession');
const adminCheck = require('../../middlewares/userAdminCheck');
const { adminHome } = require('../../controllers/admin/products.controller');

router.get('/', userSession, adminCheck, adminHome);
router.use('/products',      userSession, adminCheck, require('./products'));
router.use('/categories',    userSession, adminCheck, require('./categories'));
router.use('/subcategories', userSession, adminCheck, require('./subcategories'));
router.use('/brands',        userSession, adminCheck, require('./brands'));
router.use('/colours',       userSession, adminCheck, require('./colours'));
router.use('/sizes',         userSession, adminCheck, require('./sizes'));
router.use('/users',         userSession, adminCheck, require('./users'));

module.exports = router;
