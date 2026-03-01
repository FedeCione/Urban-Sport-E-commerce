module.exports = (sequelize, dataTypes) => {
  const alias = 'Subcategories';
  const cols = {
    id: {
      type: dataTypes.INTEGER(11).UNSIGNED,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    name: {
      type: dataTypes.STRING(45),
      allowNull: false,
    },
    categoryId: {
      type: dataTypes.INTEGER(11).UNSIGNED,
      allowNull: false,
    },
  };
  const config = {
    tableName: 'subcategories',
    timestamps: false,
  };
  const Subcategory = sequelize.define(alias, cols, config);

  Subcategory.associate = (models) => {
    Subcategory.belongsTo(models.Categories, {
      as: 'category',
      foreignKey: 'categoryId',
    });
    Subcategory.hasMany(models.Products, {
      as: 'products',
      foreignKey: 'subcategoryId',
    });
  };
  return Subcategory;
};
