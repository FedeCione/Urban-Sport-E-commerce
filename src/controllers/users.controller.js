const { validationResult } = require('express-validator');
const bcrypt = require('bcryptjs');
const db = require('../database/models');
const { getAvatar, deleteAvatar } = require('../utils/localFiles');

module.exports = {
  /* Register Form */
  register: (req, res) => {
    if (req.session.user) {
      res.redirect('/', {
        session: req.session,
      });
    } else {
      try {
        res.render('register', {
          session: req.session,
        });
      } catch (error) {
        res.render('error', { error });
      }
    }
  },
  processRegister: async (req, res) => {
    const errors = validationResult(req);
    if (req.fileValidatorError) {
      const avatar = {
        param: 'avatar',
        msg: req.fileValidatorError,
      };
      errors.errors.push(avatar);
    }

    if (errors.isEmpty()) {
      try {
        const file = req.file;
        const {
          firstName,
          lastName,
          email,
          password,
        } = req.body;

        await db.Users.create({
          firstName,
          lastName,
          email,
          password: bcrypt.hashSync(password, 10),
          avatar: file ? file.filename : 'default.png',
        });
        res.redirect('/users/login');
      } catch (error) {
        res.render('error', { error });
      }
    } else {
      try {
        res.render('register', {
          session: req.session,
          errors: errors.mapped(),
          old: req.body,
        });
      } catch (error) {
        res.render('error', { error });
      }
    }
  },
  login: (req, res) => {
    try {
      if (req.session.user) {
        res.redirect('/users/profile');
      } else {
        res.render('login', {
          session: req.session,
        });
      }
    } catch (error) {
      res.render('error', { error });
    }
  },
  processLogin: async (req, res) => {
    const errors = validationResult(req);
    if (errors.isEmpty()) {
      try {
        const user = await db.Users.findOne({
          where: {
            email: req.body.email,
          },
        });
        if (!user) {
          return res.render('login', {
            errors: { email: { msg: 'Email o contraseña incorrectos' } },
            session: req.session,
          });
        }
        const signedAvatarUrl = getAvatar(user.avatar);
        req.session.user = {
          id: user.id,
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          avatar: signedAvatarUrl,
          roleId: user.roleId,
        };
        if (req.body.remember) {
          res.cookie('userUrbanSport', req.session.user, { expires: new Date(Date.now() + 604800), httpOnly: true });
        }
        res.locals.user = req.session.user;
        res.redirect('/');
      } catch (error) {
        res.render('error', { error });
      }
    } else {
      try {
        res.render('login', {
          errors: errors.mapped(),
          session: req.session,
        });
      } catch (error) {
        res.render('error', { error });
      }
    }
  },
  logout: (req, res) => {
    try {
      req.session.destroy();
      if (req.cookies.userUrbanSport) {
        res.cookie('userUrbanSport', '', { maxAge: -1 });
      }
      res.redirect('/users/login');
    } catch (error) {
      res.render('error', { error });
    }
  },
  profile: async (req, res) => {
    try {
      const user = await db.Users.findByPk(req.session.user.id);
      res.render('profile', {
        session: req.session,
        user,
      });
    } catch (error) {
      res.render('error', { error });
    }
  },
  editProfile: async (req, res) => {
    try {
      const user = await db.Users.findByPk(req.session.user.id);
      res.render('editProfile', {
        session: req.session,
        user,
      });
    } catch (error) {
      res.render('error', { error });
    }
  },
  updateProfile: async (req, res) => {
    const errors = validationResult(req);
    if (req.fileValidatorError) {
      const image = {
        param: 'image',
        msg: req.fileValidatorError,
      };
      errors.errors.push(image);
    }

    if (errors.isEmpty()) {
      try {
        const file = req.file;
        const {
          firstName,
          lastName,
          phone,
          dni,
          address,
          postalcode,
          province,
          city,
        } = req.body;

        if (file) {
          const currentUser = await db.Users.findByPk(req.session.user.id);
          if (currentUser.avatar !== 'default.png') {
            deleteAvatar(currentUser.avatar);
          }
        }

        await db.Users.update(
          {
            firstName,
            lastName,
            phone,
            dni,
            address,
            postalcode,
            province,
            city,
            avatar: req.file ? req.file.filename : undefined,
          },
          {
            where: {
              id: req.session.user.id,
            },
          },
        );
        res.redirect('/users/profile');
      } catch (error) {
        res.render('error', { error });
      }
    } else {
      try {
        res.render('profile', {
          errors: errors.mapped(),
          old: req.body,
          session: req.session,
        });
      } catch (error) {
        res.render('error', { error });
      }
    }
  },
  olvidecuenta: (req, res) => {
    res.render('olvidecuenta', {
      session: req.session,
    });
  },
};
