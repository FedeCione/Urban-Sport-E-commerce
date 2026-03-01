const { validationResult } = require('express-validator');
const { Op } = require('sequelize');
const db = require('../../database/models');
const { deleteFile } = require('../../utils/localFiles');

module.exports = {
  brandsList: async (req, res) => {
    try {
      const brands = await db.Brands.findAll();
      res.render('admin/brands/brandsList', {
        brands,
        session: req.session,
      });
    } catch (error) {
      res.render('error' ,{ error });
    }
  },
  formBrandAdd: (req, res) => {
    try {
      res.render('admin/brands/addBrand', {
        session: req.session,
      });
    } catch (error) {
      res.render('error' ,{ error });
    }
  },
  brandAdd: async (req, res) => {
    const errors = validationResult(req);
    if (errors.isEmpty()) {
      try {
        await db.Brands.create({
          name: req.body.name,
        })
        res.redirect('/admin/brands');
      } catch (error) {
        res.render('error' ,{ error });
      }
    } else {
      try {
        res.render('admin/brands/addBrand', {
          session: req.session,
          errors: errors.mapped(),
          old: req.body,
        });
      } catch (error) {
        res.render('error' ,{ error });
      }
    }
  },
  formBrandEdit: async (req, res) => {
    try {
      const brand = await db.Brands.findByPk(req.params.id);
      res.render('admin/brands/editBrand', {
        brand,
        session: req.session,
      });
    } catch (error) {
      res.render('error' ,{ error });
    }
  },
  brandEdit: async (req, res) => {
    const errors = validationResult(req);
    if (errors.isEmpty()) {
      try {
        await db.Brands.update(
          {
            name: req.body.name,
          },
          {
            where: {
              id: req.params.id,
            },
          },
        );
        res.redirect('/admin/brands');
      } catch (error) {
        res.render('error' ,{ error });
      }
    } else {
      try {
        const brand = await db.Brands.findByPk(req.params.id);
        res.render('admin/brands/editBrand', {
          brand,
          errors: errors.mapped(),
          old: req.body,
          session: req.session,
        });
      } catch (error) {
        res.render('error' ,{ error });
      }
    }
  },
  brandDelete: async (req, res) => {
    try {
      const products = await db.Products.findAll({
        where: {
          brandId: req.params.id,
        }
      });
      if(products.length > 0) {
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
          brandId: req.params.id,
        },
      });
      await db.Brands.destroy({
        where: {
          id: req.params.id,
        },
      });
      res.redirect('/admin/brands');
    } catch (error) {
      res.render('error' ,{ error });
    }
  },
  searchBrand: async (req, res) => {
    try {
      const search = req.query.name;
      const brands = await db.Brands.findAll({
        where:
            {
              name: {
                [Op.substring]: search,
              },
            },
      });
      res.render('admin/brands/searchBrand', {
        brands,
        search,
        session: req.session,
      });
    } catch (error) {
      res.render('error' ,{ error });
    }
  },
};
