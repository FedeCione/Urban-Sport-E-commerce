const express = require('express');

const router = express.Router();
const {
  sizesList, formSizeAdd, sizeAdd,
  formSizeEdit, sizeEdit, sizeDelete, searchSize,
} = require('../../controllers/admin/sizes.controller');

router.get('/',            sizesList);
router.get('/add',         formSizeAdd);
router.post('/add',        sizeAdd);
router.get('/edit/:id',    formSizeEdit);
router.put('/edit/:id',    sizeEdit);
router.delete('/delete/:id', sizeDelete);
router.get('/search',      searchSize);

module.exports = router;
