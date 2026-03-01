module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('users', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER.UNSIGNED,
      },
      firstName: {
        allowNull: false,
        type: Sequelize.STRING(45),
      },
      lastName: {
        allowNull: false,
        type: Sequelize.STRING(60),
      },
      email: {
        allowNull: false,
        type: Sequelize.STRING(65),
        unique: true,
      },
      password: {
        allowNull: false,
        type: Sequelize.STRING(70),
      },
      phone: {
        type: Sequelize.STRING(45),
      },
      address: {
        type: Sequelize.STRING(100),
      },
      roleId: {
        type: Sequelize.INTEGER.UNSIGNED,
        defaultValue: 0,
      },
      province: {
        type: Sequelize.STRING(100),
      },
      city: {
        type: Sequelize.STRING(45),
      },
      avatar: {
        type: Sequelize.STRING(100),
      },
      dni: {
        type: Sequelize.STRING(15),
      },
      postalcode: {
        type: Sequelize.INTEGER,
      },
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('users');
  },
};
