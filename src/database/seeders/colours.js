module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert(
      'colours',
      [
        {
          name: 'Azul',
        },
        {
          name: 'Verde',
        },
        {
          name: 'Amarillo',
        },
        {
          name: 'Rojo',
        },
        {
          name: 'Negro',
        },
        {
          name: 'Blanco',
        },
        {
          name: 'Marron',
        },
        {
          name: 'Rosa',
        },
        {
          name: 'Violeta',
        },
        {
          name: 'Naranja',
        },
        {
          name: 'Gris',
        },
      ],
      {},
    );
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('colours', null, {});
  },
};
