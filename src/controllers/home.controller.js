const { bannerCarousel } = require('../data/dataBase');
const db = require('../database/models');
const { Op } = require('sequelize');

const productIncludes = [
  { association: 'images' },
  { association: 'subcategories' },
  { association: 'product_brand' },
];

module.exports = {
  home: async (req, res) => {
    try {
      const { category, brand, sort } = req.query;

      const where = { visible: 1 };
      const brandWhere = brand ? { name: brand } : undefined;
      const subcategoryInclude = { association: 'subcategories', include: [] };
      if (category) {
        subcategoryInclude.include.push({
          association: 'category',
          where: { name: category },
          required: true,
        });
        subcategoryInclude.required = true;
      }

      let order = [['name', 'ASC']];
      if (sort === 'price_asc') order = [['price', 'ASC']];
      else if (sort === 'price_desc') order = [['price', 'DESC']];

      const includes = [
        { association: 'images' },
        subcategoryInclude,
        { association: 'product_brand', ...(brandWhere ? { where: brandWhere, required: true } : {}) },
      ];

      const [products, brands] = await Promise.all([
        db.Products.findAll({ where, include: includes, order }),
        db.Brands.findAll(),
      ]);

      res.render('home', {
        title: 'Nuestros Productos',
        session: req.session,
        carousel: bannerCarousel,
        products,
        brands,
        allCategories: res.locals.categories || [],
        filters: { category: category || '', brand: brand || '', sort: sort || '' },
      });
    } catch (error) {
      res.render('error', { status: 500, message: error.message });
    }
  },

  search: async (req, res) => {
    try {
      const keyword = (req.query.keywords || '').trim();
      const resultSearch = await db.Products.findAll({
        where: {
          visible: 1,
          [Op.or]: [
            { name: { [Op.like]: `%${keyword}%` } },
            { description: { [Op.like]: `%${keyword}%` } },
          ],
        },
        include: productIncludes,
      });
      res.render('results', {
        session: req.session,
        resultSearch,
        search: keyword,
      });
    } catch (error) {
      res.render('error', { status: 500, message: error.message });
    }
  },
};
