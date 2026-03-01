module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('products', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER.UNSIGNED,
      },
      name: {
        allowNull: false,
        type: Sequelize.STRING(45),
      },
      description: {
        type: Sequelize.STRING(800),
      },
      price: {
        allowNull: false,
        type: Sequelize.DECIMAL(10, 2),
      },
      discount: {
        allowNull: false,
        type: Sequelize.STRING(45),
      },
      subcategoryId: {
        allowNull: false,
        type: Sequelize.INTEGER.UNSIGNED,
        references: {
          model: 'subcategories',
          key: 'id',
        },
      },
      visible: {
        allowNull: false,
        type: Sequelize.BOOLEAN,
      },
      stock: {
        allowNull: false,
        type: Sequelize.INTEGER,
      },
      brandId: {
        allowNull: false,
        type: Sequelize.INTEGER.UNSIGNED,
        references: {
          model: 'brands',
          key: 'id',
        },
      },
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('products');
  },
};
