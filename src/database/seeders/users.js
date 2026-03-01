const bcrypt = require('bcryptjs');

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert(
      'users',
      [
        {
          firstName: 'Admin',
          lastName: 'Admin',
          email: process.env.ADMIN_EMAIL,
          password: bcrypt.hashSync(process.env.ADMIN_PASSWORD, 10),
          roleId: 1,
          phone: '123456789',
          address: 'Admin address',
          province: 'Admin province',
          city: 'Admin city',
          avatar: null,
          dni: '123456789',
          postalcode: '12345',
        },
      ],
      {},
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('users', null, {});
  },
};
