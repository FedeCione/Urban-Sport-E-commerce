module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('sizes', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER.UNSIGNED,
      },
      name: {
        type: Sequelize.STRING(45),
      },
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('sizes');
  },
};
