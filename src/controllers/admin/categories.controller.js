const { validationResult } = require('express-validator');
const { Op } = require('sequelize');
const db = require('../../database/models');
const { deleteFile } = require('../../utils/localFiles');

module.exports = {
  categoriesList: async (req, res) => {
    try {
      const categories = await db.Categories.findAll();
      res.render('admin/categories/categoriesList', {
        categories,
        session: req.session,
      });
    } catch (error) {
      res.render('error', { error });
    }
  },
  formCategoryAdd: (req, res) => {
    try {
      res.render('admin/categories/addCategory', {
        session: req.session,
      });
    } catch (error) {
      res.render('error', { error });
    }
  },
  categoryAdd: async (req, res) => {
    const errors = validationResult(req);
    if (errors.isEmpty()) {
      try {
        await db.Categories.create({
          name: req.body.name,
        });
        res.redirect('/admin/categories');
      } catch (error) {
        res.render('error', { error });
      }
    } else {
      try {
        res.render('admin/categories/addCategory', {
          errors: errors.mapped(),
          old: req.body,
          session: req.session,
        });
      } catch (error) {
        res.render('error', { error });
      }
    }
  },
  formCategoryEdit: async (req, res) => {
    try {
      const category = await db.Categories.findByPk(req.params.id)
      res.render('admin/categories/editCategory', {
        category,
        session: req.session,
      });
    } catch (error) {
      res.render('error', { error });
    }
  },
  categoryEdit: async (req, res) => {
    const errors = validationResult(req);
    if (errors.isEmpty()) {
      try {
        await db.Categories.update(
          {
            name: req.body.name,
          },
          {
            where: {
              id: req.params.id,
            },
          },
        );
        res.redirect('/admin/categories');
      } catch (error) {
        res.render('error', { error });
      }
    } else {
      try {
        const category = await db.Categories.findByPk(req.params.id)
        res.render('admin/categories/editCategory', {
          category,
          errors: errors.mapped(),
          old: req.body,
          session: req.session,
        });
      } catch (error) {
        res.render('error', { error });
      }
    }
  },
  categoryDelete: async (req, res) => {
    try {
      const subcategories = await db.Subcategories.findAll({
        where: { categoryId: req.params.id },
      });
      for(const subcategory of subcategories) {
        const products = await db.Products.findAll({
          where: {
            subcategoryId: subcategory.id,
          }
        });
        if (products.length > 0) {
          for(const product of products) {
            const images = await db.Images.findAll({
              where: {
                productId: product.id,
              }
            });
            images.forEach((image) => {
              deleteFile(image.name);
            });
            await db.Images.destroy({ where: { productId: product.id }});
            await db.Colour_products.destroy({
              where: {
                productId: product.id,
              }
            });
            await db.Size_products.destroy({
              where: {
                productId: product.id,
              }
            });
          }
        }
        await db.Products.destroy({
          where: {
            subcategoryId: subcategory.id,
          },
        });
      }
      await db.Subcategories.destroy({
        where: {
          categoryId: req.params.id,
        },
      });
      await db.Categories.destroy({
        where: {
          id: req.params.id,
        },
      });
      res.redirect('/admin/categories');
    } catch (error) {
      res.render('error', { error });
    }
  },
  searchCategory: async (req, res) => {
    try {
      const search = req.query.name;
      const categories = await db.Categories.findAll({
        where: {
          name: {
            [Op.substring]: search,
          },
        },
      });
      res.render('admin/categories/searchCategory', {
        categories,
        search,
        session: req.session,
      });
    } catch (error) {
      res.render('error', { error });
    }
  },
};
