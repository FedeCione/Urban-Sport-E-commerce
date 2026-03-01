const express = require('express');

const router = express.Router();
const {
  coloursList, formColourAdd, colourAdd,
  formColourEdit, colourEdit, colourDelete, searchColour,
} = require('../../controllers/admin/colours.controller');

router.get('/',            coloursList);
router.get('/add',         formColourAdd);
router.post('/add',        colourAdd);
router.get('/edit/:id',    formColourEdit);
router.put('/edit/:id',    colourEdit);
router.delete('/delete/:id', colourDelete);
router.get('/search',      searchColour);

module.exports = router;
