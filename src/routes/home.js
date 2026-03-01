const express = require('express');

const router = express.Router();
const { home, search } = require('../controllers/home.controller');
const cookieCheck = require('../middlewares/cookieCheck');
const categoriesHeader = require('../utils/categoriesHeader');
router.use(categoriesHeader);

router.get('/', cookieCheck, home);

router.get('/search', search);

module.exports = router;
