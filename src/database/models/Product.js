module.exports = (sequelize, dataTypes) => {
  const alias = 'Products';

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
    description: {
      type: dataTypes.STRING(800),
    },
    price: {
      type: dataTypes.FLOAT(10, 2),
      allowNull: false,
    },
    discount: {
      type: dataTypes.STRING(45),
      allowNull: false,
    },
    subcategoryId: {
      type: dataTypes.INTEGER(11).UNSIGNED,
      allowNull: false,
    },
    visible: {
      type: dataTypes.BOOLEAN(4),
      allowNull: false,
    },
    stock: {
      type: dataTypes.INTEGER(11),
      allowNull: false,
    },
    brandId: {
      type: dataTypes.INTEGER(11).UNSIGNED,
      allowNull: false,
    },
  };
  const config = {
    tableName: 'products',
    timestamps: false,
  };

  const Product = sequelize.define(alias, cols, config);
  Product.associate = (models) => {
    Product.belongsTo(models.Subcategories, {
      as: 'subcategories',
      foreignKey: 'subcategoryId',
      timestamps: false,

    });
    Product.belongsToMany(models.Sizes, {
      as: 'sizes',
      through: 'size_product',
      foreignKey: 'productId',
      otherKey: 'sizeId',
      timestamps: false,
    });
    Product.belongsToMany(models.Colours, {
      as: 'colours',
      through: 'colour_product',
      foreignKey: 'productId',
      otherKey: 'colourId',
      timestamps: false,
    });
    Product.hasMany(models.Images, {
      as: 'images',
      foreignKey: 'productId',
    });
    Product.belongsTo(models.Brands, {
      as: 'product_brand',
      foreignKey: 'brandId',
    });
  };
  return Product;
};
