const express = require('express');

const router = express.Router();
const {
  subcategoriesList, formSubcategoryAdd, subcategoryAdd,
  formSubcategoryEdit, subcategoryEdit, subcategoryDelete, searchSubcategory,
} = require('../../controllers/admin/subcategories.controller');
const subcategoriesValidator = require('../../validations/subcategoriesValidator');

router.get('/',            subcategoriesList);
router.get('/add',         formSubcategoryAdd);
router.post('/add',        subcategoriesValidator, subcategoryAdd);
router.get('/edit/:id',    formSubcategoryEdit);
router.put('/edit/:id',    subcategoriesValidator, subcategoryEdit);
router.delete('/delete/:id', subcategoryDelete);
router.get('/search',      searchSubcategory);

module.exports = router;
