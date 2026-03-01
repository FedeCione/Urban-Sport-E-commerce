const { Op } = require('sequelize');
const { validationResult } = require('express-validator');
const db = require('../../database/models');
const { getFile, deleteFile } = require('../../utils/localFiles');

module.exports = {
  adminHome: (req, res) => {
    try {
      res.status(200).render('admin/adminHome', {
        session: req.session,
      });
    } catch (error) {
      res.render('error', { error });
    }
  },
  productList: async (req, res) => {
    try {
      const products = await db.Products.findAll({
        include: [
          { association: 'product_brand' },
          { association: 'subcategories', include: [{ association: 'category' }] },
          { association: 'colours' },
          { association: 'sizes' },
          { association: 'images' },
        ],
      });

      const arrayUrlImages = [];
      products.forEach((product) => {
        product.images.forEach((image) => {
          const imageName = image.name;
          const result = getFile(imageName);
          const signedUrl = {
            productImageId: product.id,
            url: result
          }
          arrayUrlImages.push(signedUrl);
        });
      });

      res.status(200).render('admin/products/productList', {
        session: req.session,
        products,
        arrayUrlImages
      });
    } catch (error) {
      res.render('error', { error });
    }
  },
  formAddProduct: async (req, res) => {
    try {
      const colours = await db.Colours.findAll();
      const brands = await db.Brands.findAll();
      const categories = await db.Categories.findAll();
      const subcategories = await db.Subcategories.findAll();
      const sizes = await db.Sizes.findAll();
      res.status(200).render('admin/products/addProduct', {
        session: req.session,
        colours,
        brands,
        categories,
        subcategories,
        sizes,
      });
    } catch (error) {
      res.render('error', { error });
    }
  },
  addProduct: async (req, res) => {
    let errors = validationResult(req);
    if (req.fileValidatorError) {
      const image = {
        param: 'image',
        msg: req.fileValidatorError,
      };
      errors.errors.push(image);
    }

    if (errors.isEmpty()) {
      const files = req.files;
      const arrayImages = [];
      if (req.files) {
        req.files.forEach((image) => {
          arrayImages.push(image.filename);
        });
      }

      try {
        const {
          name,
          brandId,
          description,
          subcategoryId,
          colour,
          sizeId,
          price,
          discount,
          visible,
          stock,
        } = req.body;

        const product = await db.Products.create({
          name,
          description,
          subcategoryId,
          price,
          discount,
          visible,
          stock,
          brandId,
        });

        await db.Colour_products.create({
          colourId: colour,
          productId: product.id,
        });

        await db.Size_products.create({
          sizeId,
          productId: product.id,
        });

        if (arrayImages.length > 0) {
          const images = arrayImages.map((image) => ({
            name: image,
            productId: product.id,
          }));
          await db.Images.bulkCreate(images);
          res.redirect('/admin/products');
        } else {
          res.redirect('/admin/products');
        }
      } catch (error) {
        res.render('error', { error });
      }
    } else {
      try {
        const colours = await db.Colours.findAll();
        const brands = await db.Brands.findAll();
        const categories = await db.Categories.findAll();
        const subcategories = await db.Subcategories.findAll();
        const sizes = await db.Sizes.findAll();

        res.render('admin/products/addProduct', {
          colours,
          brands,
          categories,
          subcategories,
          sizes,
          errors: errors.mapped(),
          old: req.body,
          session: req.session,
        });
      } catch (error) {
        res.render('error', { error });
      }
    }
  },
  formEditProduct: async (req, res) => {
    const product = await db.Products.findByPk(req.params.id, {
      include: [
        { association: 'subcategories', include: [{ association: 'category' }] },
        { association: 'colours' },
        { association: 'sizes' },
      ],
    });
    const colours = await db.Colours.findAll();
    const brands = await db.Brands.findAll();
    const categories = await db.Categories.findAll();
    const subcategories = await db.Subcategories.findAll();
    const sizes = await db.Sizes.findAll();

    res.render('admin/products/editProduct', {
      product,
      session: req.session,
      colours,
      brands,
      categories,
      subcategories,
      sizes
    });
  },
  editProduct: async (req, res) => {
    const errors = validationResult(req);
    if (req.fileValidatorError) {
      const image = {
        param: 'image',
        msg: req.fileValidatorError,
      };
      errors.errors.push(image);
    }

    if (errors.isEmpty()) {
      const {
        name, brandId, description, subcategoryId,
        colour, sizeId, price, discount, visible, stock,
      } = req.body;
      const files = req.files;
      const arrayImages = [];
      if (req.files) {
        req.files.forEach((image) => {
          arrayImages.push(image.filename);
        });
      }
      try {
        await db.Products.update(
          {
            name,
            brandId,
            description,
            subcategoryId,
            price,
            discount,
            visible,
            stock,
          },
          {
            where: {
              id: req.params.id,
            },
          },
        );
        if (arrayImages.length > 0) {
          const images = arrayImages.map((image) => ({
            name: image,
            productId: req.params.id,
          }));
          const imagesToDelete = await db.Images.findAll({
            where: {
              productId: req.params.id,
            },
          });
          imagesToDelete.forEach((image) => {
            deleteFile(image.name);
          });
          await db.Images.destroy({
            where: {
              productId: req.params.id,
            },
          });
          await db.Images.bulkCreate(images);
          await db.Colour_products.update(
            {
              colourId: colour,
            },
            {
              where: {
                productId: req.params.id,
              },
            },
          );
          await db.Size_products.update(
            {
              sizeId,
            },
            {
              where: {
                productId: req.params.id,
              },
            },
          );
          res.redirect('/admin/products');
        } else {
          await db.Colour_products.update(
            {
              colourId: colour,
            },
            {
              where: {
                productId: req.params.id,
              },
            },
          );
          await db.Size_products.update(
            {
              sizeId,
            },
            {
              where: {
                productId: req.params.id,
              },
            },
          );
          res.redirect('/admin/products');
        }
      } catch (error) {
        res.render('error', { error });
      }
    } else {
      try {
        const product = await db.Products.findByPk(req.params.id, {
          include: [
            { association: 'subcategories', include: [{ association: 'category' }] },
            { association: 'colours' },
            { association: 'sizes' },
          ],
        });
        const colours = await db.Colours.findAll();
        const brands = await db.Brands.findAll();
        const categories = await db.Categories.findAll();
        const subcategories = await db.Subcategories.findAll();
        const sizes = await db.Sizes.findAll();

        res.render('admin/products/editProduct', {
          product,
          session: req.session,
          errors: errors.mapped(),
          old: req.body,
          colours,
          brands,
          categories,
          subcategories,
          sizes
        });
      } catch (error) {
        res.render('error', { error });
      }
    }
  },
  deleteProduct: async (req, res) => {
    try {
      await db.Colour_products.destroy({ where: { productId: req.params.id }});
      await db.Size_products.destroy({ where: { productId: req.params.id }});
      const images = await db.Images.findAll({
        where: {
          productId: req.params.id,
        }
      });
      images.forEach((image) => {
        deleteFile(image.name);
      });
      await db.Images.destroy({ where: { productId: req.params.id }});
      await db.Products.destroy({ where: { id: req.params.id }});
      res.redirect('/admin/products');
    } catch (error) {
      res.render('error', { error });
    }
  },
  searchProducts: async (req, res) => {
    try {
      const search = req.query.name;
      const products = await db.Products.findAll({
        include: [
          { association: 'product_brand' },
          { association: 'subcategories', include: [{ association: 'category' }] },
          { association: 'colours' },
          { association: 'sizes' },
          { association: 'images' },
        ],
        where:
          {
            name: {
              [Op.substring]: search,
            },
          },
      });

      const arrayUrlImages = [];
      products.forEach((product) => {
        product.images.forEach((image) => {
          const imageName = image.name;
          const result = getFile(imageName);
          const signedUrl = {
            productImageId: product.id,
            url: result
          }
          arrayUrlImages.push(signedUrl);
        });
      });

      res.status(200).render('admin/products/productList', {
        session: req.session,
        products,
        arrayUrlImages
      });
    } catch (error) {
      res.render('error', { error });
    }
  },
};
