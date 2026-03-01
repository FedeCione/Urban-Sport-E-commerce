const { check, body } = require('express-validator');
const bcrypt = require('bcryptjs');
const db = require('../database/models');

module.exports = [
  check('email')
    .isEmail().withMessage('Debes ingresar un email valido'),

  check('password')
    .notEmpty().withMessage('Debes escribir tu contraseña'),

  body('email')
    .custom((value, { req }) => db.Users.findOne({
      where: {
        email: req.body.email,
      },
    })
      .then((user) => {
        if (!bcrypt.compareSync(req.body.password, user.dataValues.password)) {
          return Promise.reject('Email y/o contraseña incorrectos');
        }
      })
      .catch((err) => Promise.reject(err))),
];
