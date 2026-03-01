module.exports = (sequelize, dataTypes) => {
  const alias = 'Sizes';
  const cols = {
    id: {
      type: dataTypes.INTEGER(11).UNSIGNED,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    name: {
      type: dataTypes.STRING(45),
    },
  };
  const config = {
    tableName: 'sizes',
    timestamps: false,
  };
  const Size = sequelize.define(alias, cols, config);

  Size.associate = (models) => {
    Size.belongsToMany(models.Products, {
      as: 'products',
      through: 'size_product',
      foreignKey: 'sizeId',
      otherKey: 'productId',
    });
  };
  return Size;
};
