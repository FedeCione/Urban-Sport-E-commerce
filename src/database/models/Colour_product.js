module.exports = (sequelize, dataTypes) => {
  const alias = 'Colour_products';
  const cols = {
    id: {
      type: dataTypes.INTEGER(11).UNSIGNED,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    colourId: {
      type: dataTypes.INTEGER(11).UNSIGNED,
      allowNull: false,
    },
    productId: {
      type: dataTypes.INTEGER(11).UNSIGNED,
      allowNull: false,
    },
  };
  const config = {
    tableName: 'colour_product',
    timestamps: false,
  };
  const Colour_product = sequelize.define(alias, cols, config);

  Colour_product.associate = (models) => {
    Colour_product.belongsTo(models.Products, {
      as: 'pivot_products',
      foreignKey: 'productId',
      otherKey: 'colourId',
      timestamps: false,
    });
    Colour_product.belongsTo(models.Colours, {
      as: 'pivot_colours',
      foreignKey: 'colourId',
      otherKey: 'productId',
      timestamps: false,
    });
  };
  return Colour_product;
};
