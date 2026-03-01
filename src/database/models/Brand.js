module.exports = (sequelize, dataTypes) => {
  const alias = 'Brands';
  const cols = {
    id: {
      type: dataTypes.INTEGER(11).UNSIGNED,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    name: {
      type: dataTypes.STRING(55),
    },

  };
  const config = {
    tableName: 'brands',
    timestamps: false,
  };
  const Brand = sequelize.define(alias, cols, config);

  Brand.associate = (models) => {
    Brand.hasMany(models.Products, {
      as: 'products',
      foreignKey: 'brandId',
    });
  };
  return Brand;
};
