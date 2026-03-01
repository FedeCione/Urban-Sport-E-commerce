const express = require('express');

const router = express.Router();
const {
  usersList, formUserRolEdit, userRolEdit, userDelete, searchUser,
} = require('../../controllers/admin/users.controller');

router.get('/',            usersList);
router.get('/edit/:id',    formUserRolEdit);
router.put('/edit/:id',    userRolEdit);
router.delete('/delete/:id', userDelete);
router.get('/search',      searchUser);

module.exports = router;
