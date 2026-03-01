module.exports = {
    async up(queryInterface, Sequelize) {
      await queryInterface.bulkInsert(
        'sizes',
        [
          {
            name: 'XS',
          },
          {
            name: 'S',
          },
          {
            name: 'M',
          },
          {
            name: 'L',
          },
          {
            name: 'XL',
          },
          {
            name: '2XL',
          },
          {
            name: '3XL',
          },
          {
            name: '4XL',
          },
          {
            name: '5XL',
          },
          {
            name: '6XL',
          },
          {
            name: '7XL',
          },
        ],
        {},
      );
    },
    async down(queryInterface, Sequelize) {
      await queryInterface.bulkDelete('sizes', null, {});
    },
  };
  