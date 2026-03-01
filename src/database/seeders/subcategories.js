module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert(
      'subcategories',
      [
        {
          name: 'Bermudas',
          categoryId: 1,
        },
        {
          name: 'Buzos',
          categoryId: 1,
        },
        {
          name: 'Calzas',
          categoryId: 1,
        },
        {
          name: 'Camperas',
          categoryId: 1,
        },
        {
          name: 'Chalecos',
          categoryId: 1,
        },
        {
          name: 'Conjuntos',
          categoryId: 1,
        },
        {
          name: 'Pantalones',
          categoryId: 1,
        },
        {
          name: 'Remeras',
          categoryId: 1,
        },
        {
          name: 'Shorts',
          categoryId: 1,
        },
        {
          name: 'Zapatillas',
          categoryId: 1,
        },
        {
          name: 'Botines',
          categoryId: 1,
        },
        {
          name: 'Canilleras',
          categoryId: 1,
        },
        {
          name: 'Gorras',
          categoryId: 1,
        },
        {
          name: 'Medias',
          categoryId: 1,
        },
        {
          name: 'Guantes',
          categoryId: 1,
        },
        {
          name: 'Bermudas',
          categoryId: 2,
        },
        {
          name: 'Buzos',
          categoryId: 2,
        },
        {
          name: 'Calzas',
          categoryId: 2,
        },
        {
          name: 'Camperas',
          categoryId: 2,
        },
        {
          name: 'Chalecos',
          categoryId: 2,
        },
        {
          name: 'Conjuntos',
          categoryId: 2,
        },
        {
          name: 'Pantalones',
          categoryId: 2,
        },
        {
          name: 'Remeras',
          categoryId: 2,
        },
        {
          name: 'Shorts',
          categoryId: 2,
        },
        {
          name: 'Zapatillas',
          categoryId: 2,
        },
        {
          name: 'Botines',
          categoryId: 2,
        },
        {
          name: 'Canilleras',
          categoryId: 2,
        },
        {
          name: 'Gorras',
          categoryId: 2,
        },
        {
          name: 'Medias',
          categoryId: 2,
        },
        {
          name: 'Guantes',
          categoryId: 2,
        },
        {
          name: 'Bermudas',
          categoryId: 3,
        },
        {
          name: 'Buzos',
          categoryId: 3,
        },
        {
          name: 'Calzas',
          categoryId: 3,
        },
        {
          name: 'Camperas',
          categoryId: 3,
        },
        {
          name: 'Chalecos',
          categoryId: 3,
        },
        {
          name: 'Conjuntos',
          categoryId: 3,
        },
        {
          name: 'Pantalones',
          categoryId: 3,
        },
        {
          name: 'Remeras',
          categoryId: 3,
        },
        {
          name: 'Shorts',
          categoryId: 3,
        },
        {
          name: 'Zapatillas',
          categoryId: 3,
        },
        {
          name: 'Botines',
          categoryId: 3,
        },
        {
          name: 'Canilleras',
          categoryId: 3,
        },
        {
          name: 'Gorras',
          categoryId: 3,
        },
        {
          name: 'Medias',
          categoryId: 3,
        },
        {
          name: 'Guantes',
          categoryId: 3,
        },
        {
          name: 'Bermudas',
          categoryId: 4,
        },
        {
          name: 'Buzos',
          categoryId: 4,
        },
        {
          name: 'Calzas',
          categoryId: 4,
        },
        {
          name: 'Camperas',
          categoryId: 4,
        },
        {
          name: 'Chalecos',
          categoryId: 4,
        },
        {
          name: 'Conjuntos',
          categoryId: 4,
        },
        {
          name: 'Pantalones',
          categoryId: 4,
        },
        {
          name: 'Remeras',
          categoryId: 4,
        },
        {
          name: 'Shorts',
          categoryId: 4,
        },
        {
          name: 'Zapatillas',
          categoryId: 4,
        },
        {
          name: 'Botines',
          categoryId: 4,
        },
        {
          name: 'Canilleras',
          categoryId: 4,
        },
        {
          name: 'Gorras',
          categoryId: 4,
        },
        {
          name: 'Medias',
          categoryId: 4,
        },
        {
          name: 'Guantes',
          categoryId: 4,
        },
        {
          name: 'Bermudas',
          categoryId: 5,
        },
        {
          name: 'Buzos',
          categoryId: 5,
        },
        {
          name: 'Calzas',
          categoryId: 5,
        },
        {
          name: 'Camperas',
          categoryId: 5,
        },
        {
          name: 'Chalecos',
          categoryId: 5,
        },
        {
          name: 'Conjuntos',
          categoryId: 5,
        },
        {
          name: 'Pantalones',
          categoryId: 5,
        },
        {
          name: 'Remeras',
          categoryId: 5,
        },
        {
          name: 'Shorts',
          categoryId: 5,
        },
        {
          name: 'Zapatillas',
          categoryId: 5,
        },
        {
          name: 'Botines',
          categoryId: 5,
        },
        {
          name: 'Canilleras',
          categoryId: 5,
        },
        {
          name: 'Gorras',
          categoryId: 5,
        },
        {
          name: 'Medias',
          categoryId: 5,
        },
        {
          name: 'Guantes',
          categoryId: 5,
        },
      ],
      {},
    );
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('subcategories', null, {});
  },
};
