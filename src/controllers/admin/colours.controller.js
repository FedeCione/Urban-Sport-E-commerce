const { validationResult } = require('express-validator');
const { Op } = require('sequelize');
const db = require('../../database/models');
const { deleteFile } = require('../../utils/localFiles');

module.exports = {
  coloursList: async (req, res) => {
    try {
      const colours = await db.Colours.findAll();
      res.render('admin/colours/coloursList', {
        colours,
        session: req.session,
      });
    } catch (error) {
      res.render('error', { error });
    }
  },
  formColourAdd: (req, res) => {
    try {
      res.render('admin/colours/addColour', {
        session: req.session,
      });
    } catch (error) {
      res.render('error', { error });
    }
  },
  colourAdd: async (req, res) => {
    const errors = validationResult(req);
    if (errors.isEmpty()) {
      try {
        await db.Colours.create({
          name: req.body.name,
        });
        res.redirect('/admin/colours');
      } catch (error) {
        res.render('error', { error });
      }
    } else {
      try {
        res.render('admin/colours/addColour', {
          errors: errors.mapped(),
          old: req.body,
          session: req.session,
        });
      } catch (error) {
        res.render('error', { error });
      }
    }
  },
  formColourEdit: async (req, res) => {
    try {
      const colour = await db.Colours.findByPk(req.params.id);
      res.render('admin/colours/editColour', {
        colour,
        session: req.session,
      });
    } catch (error) {
      res.render('error', { error });
    }
  },
  colourEdit: async (req, res) => {
    const errors = validationResult(req);
    if (errors.isEmpty()) {
      try {
        await db.Colours.update(
          {
            name: req.body.name,
          },
          {
            where: {
              id: req.params.id,
            },
          },
        );
        res.redirect('/admin/colours');
      } catch (error) {
        res.render('error', { error });
      }
    } else {
      try {
        const colour = await db.Colours.findByPk(req.params.id);
        res.render('admin/colours/editColour', {
          colour,
          errors: errors.mapped(),
          old: req.body,
          session: req.session,
        });
      } catch (error) {
        res.render('error', { error });
      }
    }
  },
  colourDelete: async (req, res) => {
    try {
      const pivotColourProducts = await db.Colour_products.findAll({ where: { colourId: req.params.id } });
      if (pivotColourProducts.length > 0) {
        for (const pivotColourProduct of pivotColourProducts) {
          const images = await db.Images.findAll({
            where: {
              productId: pivotColourProduct.productId,
            }
          });
          images.forEach((image) => {
            deleteFile(image.name);
          });
          await db.Images.destroy({ where: { productId: pivotColourProduct.productId }});
          await db.Size_products.destroy({
            where: {
              productId: pivotColourProduct.productId
            }
          });
          await db.Colour_products.destroy({
            where: {
              colourId: req.params.id,
            }
          });
          await db.Products.destroy({
            where: {
              id: pivotColourProduct.productId,
            },
          });
        };
      }
      await db.Colours.destroy({
        where: {
          id: req.params.id,
        },
      });
      res.redirect('/admin/colours');
    } catch (error) {
      res.render('error', { error });
    }
  },
  searchColour: async (req, res) => {
    try {
      const search = req.query.name;
      const colours = await db.Colours.findAll({
        where: {
          name: {
            [Op.substring]: search,
          },
        },
      });
      res.render('admin/colours/searchColour', {
        colours,
        search,
        session: req.session,
      });
    } catch (error) {
      res.render('error', { error });
    }
  },
};
