const { check } = require('express-validator');

module.exports = [
  check('firstName')
    .notEmpty().withMessage('El nombre es requerido'),

  check('lastName')
    .notEmpty().withMessage('El apellido es requerido'),
];
