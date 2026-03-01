const express = require('express');

const router = express.Router();
const {
  brandsList, formBrandAdd, brandAdd,
  formBrandEdit, brandEdit, brandDelete, searchBrand,
} = require('../../controllers/admin/brands.controller');

router.get('/',            brandsList);
router.get('/add',         formBrandAdd);
router.post('/add',        brandAdd);
router.get('/edit/:id',    formBrandEdit);
router.put('/edit/:id',    brandEdit);
router.delete('/delete/:id', brandDelete);
router.get('/search',      searchBrand);

module.exports = router;
