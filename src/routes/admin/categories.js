const express = require('express');

const router = express.Router();
const {
  categoriesList, formCategoryAdd, categoryAdd,
  formCategoryEdit, categoryEdit, categoryDelete, searchCategory,
} = require('../../controllers/admin/categories.controller');
const categoriesValidator = require('../../validations/categoriesValidator');

router.get('/',            categoriesList);
router.get('/add',         formCategoryAdd);
router.post('/add',        categoriesValidator, categoryAdd);
router.get('/edit/:id',    formCategoryEdit);
router.put('/edit/:id',    categoriesValidator, categoryEdit);
router.delete('/delete/:id', categoryDelete);
router.get('/search',      searchCategory);

module.exports = router;
