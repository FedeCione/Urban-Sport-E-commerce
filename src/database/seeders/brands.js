module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert(
      'brands',
      [
        {
          name: 'Nike',
        },
        {
          name: 'Reebok',
        },
        {
          name: 'Fila',
        },
        {
          name: 'Hush Puppies',
        },
        {
          name: 'Adidas',
        },
        {
          name: 'Lacoste',
        },
        {
          name: 'Puma',
        },
        {
          name: 'Vans',
        },
        {
          name: 'Jordan',
        },
        {
          name: 'DC',
        },
        {
          name: 'GDO',
        },
        {
          name: 'Sox',
        },
      ],
      {},
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('brands', null, {});
  },
};
