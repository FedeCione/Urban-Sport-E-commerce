const express = require('express');

const router = express.Router();
const upload = require('../utils/uploadAvatars');
const {
  register, processRegister, login, processLogin, logout,
  olvidecuenta, profile, editProfile, updateProfile,
} = require('../controllers/users.controller');
const userSession = require('../middlewares/userSession');
const loginValidator = require('../validations/loginValidation');
const registerValidator = require('../validations/registerValidation');
const editProfileValidator = require('../validations/editProfileValidation');
const categoriesHeader = require('../utils/categoriesHeader');

router.use(categoriesHeader);

// Register
router.get('/register', register);
router.post('/register', upload.single('avatar'), registerValidator, processRegister);

// Login
router.get('/login', login);
router.post('/login', loginValidator, processLogin);
router.get('/logout', logout);

// Profile
router.get('/profile', userSession, profile);

// Edit Profile
router.get('/profile/edit', userSession, editProfile);
router.put('/profile/edit', userSession, upload.single('avatar'), editProfileValidator, updateProfile);

router.get('/olvidecuenta', olvidecuenta);

module.exports = router;
