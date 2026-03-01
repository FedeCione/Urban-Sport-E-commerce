const { Op } = require('sequelize');
const fs = require('fs');
const db = require('../../database/models');
const { getAvatar } = require('../../utils/localFiles');

module.exports = {
  usersList: async (req, res) => {
    try {
      const users = await db.Users.findAll();
      const arrayUrlImages = [];
      users.forEach((user) => {
        const result = getAvatar(user.avatar);
        const signedUrl = {
          userImageId: user.id,
          url: result
        }
        arrayUrlImages.push(signedUrl);
      });
      res.render('admin/users/usersList', {
        users,
        arrayUrlImages,
        session: req.session,
      });
    } catch (error) {
      res.render('error', { error });
    }
  },
  formUserRolEdit: async (req, res) => {
    try {
      const user = await db.Users.findByPk(req.params.id);
      res.render('admin/users/editRolUser', {
        user,
        session: req.session,
      });
    } catch (error) {
      res.render('error', { error });
    }
  },
  userRolEdit: async (req, res) => {
    try {
      await db.Users.update(
        {
          roleId: req.body.roleId,
        },
        {
          where: {
            id: req.params.id,
          },
        },
      );
      res.redirect('/admin/users');
    } catch (error) {
      res.render('error', { error });
    }
  },
  userDelete: async (req, res) => {
    try {
      const user = await db.Users.findByPk(req.params.id);
      if (user && fs.existsSync(`./public/images/users/${user.avatar}`)) {
        fs.unlinkSync(`./public/images/users/${user.avatar}`);
      }
      await db.Users.destroy({ where: { id: req.params.id } });
      res.redirect('/admin/users');
    } catch (error) {
      res.render('error', { error });
    }
  },
  searchUser: async (req, res) => {
    try {
      const search = req.query.email;
      const users = await db.Users.findAll({
        where: {
          email: {
            [Op.substring]: search,
          },
        },
      });
      res.render('admin/users/searchUser', {
        users,
        search,
        session: req.session,
      });
    } catch (error) {
      res.render('error', { error });
    }
  },
};
