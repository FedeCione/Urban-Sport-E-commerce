module.exports = (sequelize, dataTypes) => {
  const alias = 'Colours';
  const cols = {
    id: {
      type: dataTypes.INTEGER(11).UNSIGNED,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    name: {
      type: dataTypes.STRING(100),
      allowNull: false,
    },
  };
  const config = {
    tableName: 'colours',
    timestamps: false,
  };
  const Colour = sequelize.define(alias, cols, config);

  Colour.associate = (models) => {
    Colour.belongsToMany(models.Products, {
      as: 'products',
      through: 'colour_product',
      foreignKey: 'colourId',
      otherKey: 'productId',
      timestamps: false,
    });
  };
  return Colour;
};
