module.exports = (sequelize, dataTypes) => {
  const alias = 'Size_products';
  const cols = {
    id: {
      type: dataTypes.INTEGER(11).UNSIGNED,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    sizeId: {
      type: dataTypes.INTEGER(11).UNSIGNED,
      allowNull: false,
    },
    productId: {
      type: dataTypes.INTEGER(11).UNSIGNED,
      allowNull: false,
    },
  };
  const config = {
    tableName: 'size_product',
    timestamps: false,
  };
  const Size_product = sequelize.define(alias, cols, config);
  Size_product.associate = (models) => {
    Size_product.belongsTo(models.Products, {
      as: 'pivot_products',
      foreignKey: 'productId',
      otherKey: 'sizeId',
    });
    Size_product.belongsTo(models.Sizes, {
      as: 'pivot_sizes',
      foreignKey: 'sizeId',
      otherKey: 'productId',
    });
  };
  return Size_product;
};
