const express = require('express');

const router = express.Router();
const {
  productList, formAddProduct, addProduct,
  formEditProduct, editProduct, deleteProduct, searchProducts,
} = require('../../controllers/admin/products.controller');
const productValidator = require('../../validations/productsValidator');
const upload = require('../../utils/uploadFiles');
const { inputFileEmpty, extFile, sizeFile } = require('../../validations/filesValidator');

router.get('/',            productList);
router.get('/add',         formAddProduct);
router.post('/add',        upload.array('image'), inputFileEmpty, extFile, sizeFile, productValidator, addProduct);
router.get('/edit/:id',    formEditProduct);
router.put('/edit/:id',    upload.array('image'), extFile, sizeFile, productValidator, editProduct);
router.delete('/delete/:id', deleteProduct);
router.get('/search',      searchProducts);

module.exports = router;
