module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('brands', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER.UNSIGNED,
      },
      name: {
        type: Sequelize.STRING(55),
      },
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('brands');
  },
};
