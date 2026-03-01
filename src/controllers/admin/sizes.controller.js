const { validationResult } = require('express-validator');
const { Op } = require('sequelize');
const db = require('../../database/models');
const { deleteFile } = require('../../utils/localFiles');

module.exports = {
  sizesList: async (req, res) => {
    try {
      const sizes = await db.Sizes.findAll();
      res.render('admin/sizes/sizesList', {
        sizes,
        session: req.session,
      });
    } catch (error) {
      res.render('error', { error });
    }
  },
  formSizeAdd: (req, res) => {
    try {
      res.render('admin/sizes/addSize', {
        session: req.session,
      });
    } catch (error) {
      res.render('error', { error });
    }
  },
  sizeAdd: async (req, res) => {
    const errors = validationResult(req);
    if (errors.isEmpty()) {
      try {
        await db.Sizes.create({
          name: req.body.name,
        });
        res.redirect('/admin/sizes');
      } catch (error) {
        res.render('error', { error });
      }
    } else {
      try {
        res.render('admin/sizes/addSize', {
          old: req.body,
          errors: errors.mapped(),
          session: req.session,
        });
      } catch (error) {
        res.render('error', { error });
      }
    }
  },
  formSizeEdit: async (req, res) => {
    try {
      const size = await db.Sizes.findByPk(req.params.id);
      res.render('admin/sizes/editSize', {
        size,
        session: req.session,
      });
    } catch (error) {
      res.render('error', { error });
    }
  },
  sizeEdit: async (req, res) => {
    const errors = validationResult(req);
    if (errors.isEmpty()) {
      try {
        await db.Sizes.update(
          {
            name: req.body.name,
          },
          {
            where: {
              id: req.params.id,
            },
          },
        );
        res.redirect('/admin/sizes');
      } catch (error) {
        res.render('error', { error });
      }
    } else {
      try {
        const size = await db.Sizes.findByPk(req.params.id);
        res.render('admin/sizes/editSize', {
          size,
          errors: errors.mapped(),
          old: req.body,
          session: req.session,
        });
      } catch (error) {
        res.render('error', { error });
      }
    }
  },
  sizeDelete: async (req, res) => {
    try {
      const pivotSizeProducts = await db.Size_products.findAll({ where: { sizeId: req.params.id } });
      if (pivotSizeProducts.length > 0) {
        for(const pivotSizeProduct of pivotSizeProducts) {
          const images = await db.Images.findAll({
            where: {
              productId: pivotSizeProduct.productId,
            }
          });
          images.forEach((image) => {
            deleteFile(image.name);
          });
          await db.Images.destroy({ where: { productId: pivotSizeProduct.productId }});
          await db.Colour_products.destroy({
            where: {
              productId: pivotSizeProduct.productId,
            }
          });
          await db.Size_products.destroy({
            where: {
              sizeId: req.params.id,
            },
          });
          await db.Products.destroy({
            where: {
              id: pivotSizeProduct.productId,
            }
          });
        }
      }
      await db.Sizes.destroy({
        where: {
          id: req.params.id,
        },
      });
      res.redirect('/admin/sizes');
    } catch (error) {
      res.render('error', { error });
    }
  },
  searchSize: async (req, res) => {
    try {
      const search = req.query.name;
      const sizes = await db.Sizes.findAll({
        where: {
          name: {
            [Op.substring]: search,
          },
        },
      });
      res.render('admin/sizes/searchSize', {
        sizes,
        search,
        session: req.session,
      });
    } catch (error) {
      res.render('error', { error });
    }
  },
};
