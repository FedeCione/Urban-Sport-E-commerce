const { validationResult } = require('express-validator');
const { Op } = require('sequelize');
const db = require('../../database/models');
const { deleteFile } = require('../../utils/localFiles');

module.exports = {
  subcategoriesList: async (req, res) => {
    try {
      const subcategories = await db.Subcategories.findAll();
      const categories = await db.Categories.findAll();
      res.render('admin/subcategories/subcategoriesList', {
        subcategories,
        categories,
        session: req.session,
      });
    } catch (error) {
      res.render('error', { error });
    }
  },
  formSubcategoryAdd: async (req, res) => {
    try {
      const categories = await db.Categories.findAll();
      res.render('admin/subcategories/addSubcategory', {
        categories,
        session: req.session,
      });
    } catch (error) {
      res.render('error', { error });
    }

  },
  subcategoryAdd: async (req, res) => {
    const errors = validationResult(req);
    if (errors.isEmpty()) {
      try {
        await db.Subcategories.create({
          name: req.body.name,
          categoryId: req.body.category,
        });
        res.redirect('/admin/subcategories');
      } catch (error) {
        res.render('error', { error });
      }
    } else {
      res.render('admin/subcategories/addSubcategory', {
        errors: errors.mapped(),
        old: req.body,
        session: req.session,
      });
    }
  },
  formSubcategoryEdit: async (req, res) => {
    try {
      const subcategory = await db.Subcategories.findByPk(req.params.id)
      const categories = await db.Categories.findAll();
      res.render('admin/subcategories/editSubcategory', {
        categories,
        subcategory,
        session: req.session,
      });
    } catch (error) {
      res.render('error', { error });
    }
  },
  subcategoryEdit: async (req, res) => {
    const errors = validationResult(req);
    if (errors.isEmpty()) {
      try {
        await db.Subcategories.update(
          {
            name: req.body.name,
            categoryId: req.body.category,
          },
          {
            where: {
              id: req.params.id,
            },
          }
        );
        res.redirect('/admin/subcategories');
      } catch (error) {
        res.render('error', { error });
      }
    } else {
      try {
        const subcategory = await db.Subcategories.findByPk(req.params.id);
        res.render('admin/subcategories/editSubcategory', {
          subcategory,
          errors: errors.mapped(),
          old: req.body,
          session: req.session,
        });
      } catch (error) {
        res.render('error', { error });
      }
    }
  },
  subcategoryDelete: async (req, res) => {
    try {
      const products = await db.Products.findAll({
        where: {
          subcategoryId: req.params.id,
        }
      });
      if (products.length > 0) {
        for(const product of products) {
          const images = await db.Images.findAll({
            where: {
              productId: product.id,
            }
          });
          for(const image of images) {
            deleteFile(image.name);
          };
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
          subcategoryId: req.params.id,
        },
      });
      await db.Subcategories.destroy({
        where: {
          id: req.params.id,
        },
      });
      res.redirect('/admin/subcategories');
    } catch (error) {
      res.render('error', { error });
    }
  },
  searchSubcategory: async (req, res) => {
    try {
      const search = req.query.name;
      const subcategories = await db.Subcategories.findAll({
        where: {
          name: {
            [Op.substring]: search,
          },
        },
      });
      const categories = await db.Categories.findAll();
      res.render('admin/subcategories/searchSubcategory', {
        subcategories,
        categories,
        search,
        session: req.session,
      });
    } catch (error) {
      res.render('error', { error });
    }
  },
};
