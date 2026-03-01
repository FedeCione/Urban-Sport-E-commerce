const db = require('../../database/models');

module.exports = {
  allProducts: async (req, res) => {
    try {
      const products = await db.Products.findAll();
      res.status(200).json({
        meta: {
          status: 200,
          total: products.length,
        },
        data: products,
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
  allCategories: async (req, res) => {
    try {
      const categories = await db.Categories.findAll();
      res.status(200).json({
        meta: {
          status: 200,
          total: categories.length,
        },
        data: categories,
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
  oneCategory: async (req, res) => {
    try {
      const category = await db.Categories.findOne({
        where: { id: req.params.id },
        include: [{ association: 'subcategories' }]
      });
      res.status(200).json({
        meta: {
          status: 200,
        },
        data: category,
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
};
