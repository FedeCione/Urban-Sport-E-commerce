let db = require('../database/models');

module.exports = (req, res, next) => {
  db.Categories.findAll()
    .then(categories => {
      res.locals.categories = categories;
      next();
    })
    .catch(error => {
      console.error('[categoriesHeader] DB error:', error.message);
      res.locals.categories = [];
      next();
    });
};
