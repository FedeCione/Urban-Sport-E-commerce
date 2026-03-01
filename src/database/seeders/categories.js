module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert(
      'categories',
      [
        {
          id: 1,
          name: 'Hombres',
        },
        {
          id: 2,
          name: 'Mujeres',
        },
        {
          id: 3,
          name: 'Unisex',
        },
        {
          id: 4,
          name: 'Niños',
        },
        {
          id: 5,
          name: 'Niñas',
        },
      ],
      {},
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('categories', null, {});
  },
};
