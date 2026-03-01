const db = require('../database/models');

module.exports = {
  carrito: (req, res) => {
    res.render('carrito', {
      session: req.session,
    });
  },

  productDetail: async (req, res) => {
    try {
      const { id } = req.params;
      const product = await db.Products.findByPk(id, {
        include: [
          { association: 'images' },
          { association: 'subcategories' },
          { association: 'product_brand' },
          { association: 'sizes' },
          { association: 'colours' },
        ],
      });
      if (!product) return res.status(404).render('not-found');
      res.render('productDetail', {
        session: req.session,
        product,
      });
    } catch (error) {
      res.render('error', { status: 500, message: error.message });
    }
  },

  checkout: (req, res) => {
    res.render('checkout', { session: req.session });
  },

  confirmacion: (req, res) => {
    res.render('confirmacion', { session: req.session });
  },
};
