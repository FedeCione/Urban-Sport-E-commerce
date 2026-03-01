// Subcategory IDs (auto-increment, in order seeded):
// Category 1 - Hombres  : Bermudas=1  Buzos=2  Calzas=3  Camperas=4  Chalecos=5  Conjuntos=6  Pantalones=7  Remeras=8  Shorts=9  Zapatillas=10 Botines=11 Canilleras=12 Gorras=13 Medias=14 Guantes=15
// Category 2 - Mujeres  : Bermudas=16 Buzos=17 Calzas=18 Camperas=19 Chalecos=20 Conjuntos=21 Pantalones=22 Remeras=23 Shorts=24 Zapatillas=25 Botines=26 Canilleras=27 Gorras=28 Medias=29 Guantes=30
// Category 3 - Unisex   : Bermudas=31 Buzos=32 Calzas=33 Camperas=34 Chalecos=35 Conjuntos=36 Pantalones=37 Remeras=38 Shorts=39 Zapatillas=40 Botines=41 Canilleras=42 Gorras=43 Medias=44 Guantes=45
// Category 4 - Niños    : Bermudas=46 Buzos=47 Calzas=48 Camperas=49 Chalecos=50 Conjuntos=51 Pantalones=52 Remeras=53 Shorts=54 Zapatillas=55 Botines=56 Canilleras=57 Gorras=58 Medias=59 Guantes=60
// Category 5 - Niñas    : Bermudas=61 Buzos=62 Calzas=63 Camperas=64 Chalecos=65 Conjuntos=66 Pantalones=67 Remeras=68 Shorts=69 Zapatillas=70 Botines=71 Canilleras=72 Gorras=73 Medias=74 Guantes=75
//
// Brand IDs : Nike=1 Reebok=2 Fila=3 Hush Puppies=4 Adidas=5 Lacoste=6 Puma=7 Vans=8 Jordan=9 DC=10 GDO=11 Sox=12
// Size  IDs : XS=1 S=2 M=3 L=4 XL=5 2XL=6
// Colour IDs: Azul=1 Verde=2 Amarillo=3 Rojo=4 Negro=5 Blanco=6 Marron=7 Rosa=8 Violeta=9 Naranja=10 Gris=11

module.exports = {
  async up(queryInterface, Sequelize) {

    // ── Products ────────────────────────────────────────────────────────
    await queryInterface.bulkInsert('products', [
      // ── Hombres (3 productos) ──
      {
        id: 1,
        name: 'Remera Nike Dri-FIT Hombre',
        description: 'Remera deportiva de alto rendimiento con tecnología Dri-FIT que aleja la humedad del cuerpo para mantenerte fresco y seco durante el entrenamiento.',
        price: 4500.00,
        discount: '0%',
        subcategoryId: 8,
        visible: true,
        stock: 50,
        brandId: 1,
      },
      {
        id: 2,
        name: 'Short Adidas Running Hombre',
        description: 'Short liviano y transpirable diseñado para correr. Cintura elástica con cordón ajustable, bolsillos laterales y tecnología Climalite.',
        price: 5200.00,
        discount: '10%',
        subcategoryId: 9,
        visible: true,
        stock: 30,
        brandId: 5,
      },
      {
        id: 3,
        name: 'Campera Puma Windrunner',
        description: 'Campera corta resistente al viento con capucha. Cierre central completo, bolsillos con cierre y tejido repelente al agua.',
        price: 15900.00,
        discount: '15%',
        subcategoryId: 4,
        visible: true,
        stock: 20,
        brandId: 7,
      },

      // ── Mujeres (3 productos) ──
      {
        id: 4,
        name: 'Calza Nike Power Mujer',
        description: 'Calza de compresión con tecnología Nike Power para mayor soporte muscular. Tiro alto, tejido suave y cintura ancha sin costuras.',
        price: 6800.00,
        discount: '0%',
        subcategoryId: 18,
        visible: true,
        stock: 40,
        brandId: 1,
      },
      {
        id: 5,
        name: 'Remera Reebok CrossFit Mujer',
        description: 'Remera técnica de entrenamiento intenso con tejido transpirable Speedwick. Corte holgado y escote redondo para mayor libertad de movimiento.',
        price: 3900.00,
        discount: '5%',
        subcategoryId: 23,
        visible: true,
        stock: 35,
        brandId: 2,
      },
      {
        id: 6,
        name: 'Conjunto Adidas Sport Mujer',
        description: 'Conjunto deportivo de calza y top combinado. Tejido stretch de cuatro vías ideal para yoga, pilates y entrenamiento funcional.',
        price: 12500.00,
        discount: '10%',
        subcategoryId: 21,
        visible: true,
        stock: 25,
        brandId: 5,
      },

      // ── Unisex (3 productos) ──
      {
        id: 7,
        name: 'Zapatillas Nike Air Max',
        description: 'Zapatillas con tecnología Air Max visible en el talón para máxima amortiguación. Upper de malla respirable y suela de goma duradera.',
        price: 35000.00,
        discount: '0%',
        subcategoryId: 40,
        visible: true,
        stock: 15,
        brandId: 1,
      },
      {
        id: 8,
        name: 'Gorra Puma Deportiva',
        description: 'Gorra con visera curva preformada, panel de malla trasero para ventilación y ajuste trasero de talla única. Logo Puma bordado al frente.',
        price: 2800.00,
        discount: '0%',
        subcategoryId: 43,
        visible: true,
        stock: 60,
        brandId: 7,
      },
      {
        id: 9,
        name: 'Buzo Adidas Trefoil',
        description: 'Buzo clásico con capucha forrada, logo Trefoil bordado en el pecho y bolsillo tipo canguro. Tejido de algodón French Terry.',
        price: 9900.00,
        discount: '20%',
        subcategoryId: 32,
        visible: true,
        stock: 28,
        brandId: 5,
      },

      // ── Niños (3 productos) ──
      {
        id: 10,
        name: 'Remera Nike Kids Niño',
        description: 'Remera infantil con diseño gráfico estampado. Tejido suave y duradero con tecnología Dri-FIT para mantener a los chicos frescos durante el juego.',
        price: 3200.00,
        discount: '0%',
        subcategoryId: 53,
        visible: true,
        stock: 45,
        brandId: 1,
      },
      {
        id: 11,
        name: 'Short Adidas Niño',
        description: 'Short infantil con cintura elástica y cordón regulable. Tejido de secado rápido ideal para entrenamientos y actividades al aire libre.',
        price: 2900.00,
        discount: '5%',
        subcategoryId: 54,
        visible: true,
        stock: 38,
        brandId: 5,
      },
      {
        id: 12,
        name: 'Zapatillas Puma Kids Niño',
        description: 'Zapatillas infantiles con suela antideslizante y cierre de velcro para un calzado rápido y seguro. Upper de cuero sintético lavable.',
        price: 18000.00,
        discount: '0%',
        subcategoryId: 55,
        visible: true,
        stock: 22,
        brandId: 7,
      },

      // ── Niñas (3 productos) ──
      {
        id: 13,
        name: 'Calza Fila Girls Niña',
        description: 'Calza deportiva infantil de tiro alto con tejido stretch suave y elástico. Cintura ancha de doble capa y acabado con logo Fila en la pantorrilla.',
        price: 4100.00,
        discount: '0%',
        subcategoryId: 63,
        visible: true,
        stock: 35,
        brandId: 3,
      },
      {
        id: 14,
        name: 'Remera Reebok Girls Niña',
        description: 'Remera deportiva con diseño floral estampado. Tejido suave, transpirable y resistente al lavado frecuente, perfecta para el día a día activo.',
        price: 3400.00,
        discount: '10%',
        subcategoryId: 68,
        visible: true,
        stock: 30,
        brandId: 2,
      },
      {
        id: 15,
        name: 'Conjunto Nike Girls Niña',
        description: 'Conjunto deportivo de remera manga corta y short a juego. Colores vibrantes, tejido cómodo y elástico ideal para deporte y tiempo libre.',
        price: 11200.00,
        discount: '0%',
        subcategoryId: 66,
        visible: true,
        stock: 18,
        brandId: 1,
      },
    ], {});

    // ── Sizes per product ────────────────────────────────────────────────
    await queryInterface.bulkInsert('size_product', [
      // Product 1 – Remera Nike H (XS–XL)
      { sizeId: 1, productId: 1 }, { sizeId: 2, productId: 1 }, { sizeId: 3, productId: 1 }, { sizeId: 4, productId: 1 }, { sizeId: 5, productId: 1 },
      // Product 2 – Short Adidas H (S–XL)
      { sizeId: 2, productId: 2 }, { sizeId: 3, productId: 2 }, { sizeId: 4, productId: 2 }, { sizeId: 5, productId: 2 },
      // Product 3 – Campera Puma H (XS–XL)
      { sizeId: 1, productId: 3 }, { sizeId: 2, productId: 3 }, { sizeId: 3, productId: 3 }, { sizeId: 4, productId: 3 }, { sizeId: 5, productId: 3 },
      // Product 4 – Calza Nike M (XS–XL)
      { sizeId: 1, productId: 4 }, { sizeId: 2, productId: 4 }, { sizeId: 3, productId: 4 }, { sizeId: 4, productId: 4 }, { sizeId: 5, productId: 4 },
      // Product 5 – Remera Reebok M (XS–XL)
      { sizeId: 1, productId: 5 }, { sizeId: 2, productId: 5 }, { sizeId: 3, productId: 5 }, { sizeId: 4, productId: 5 }, { sizeId: 5, productId: 5 },
      // Product 6 – Conjunto Adidas M (S–XL)
      { sizeId: 2, productId: 6 }, { sizeId: 3, productId: 6 }, { sizeId: 4, productId: 6 }, { sizeId: 5, productId: 6 },
      // Product 7 – Zapatillas Nike U (S–XL)
      { sizeId: 2, productId: 7 }, { sizeId: 3, productId: 7 }, { sizeId: 4, productId: 7 }, { sizeId: 5, productId: 7 },
      // Product 8 – Gorra Puma U (M–L)
      { sizeId: 3, productId: 8 }, { sizeId: 4, productId: 8 },
      // Product 9 – Buzo Adidas U (XS–XL)
      { sizeId: 1, productId: 9 }, { sizeId: 2, productId: 9 }, { sizeId: 3, productId: 9 }, { sizeId: 4, productId: 9 }, { sizeId: 5, productId: 9 },
      // Product 10 – Remera Nike Niño (XS–M)
      { sizeId: 1, productId: 10 }, { sizeId: 2, productId: 10 }, { sizeId: 3, productId: 10 },
      // Product 11 – Short Adidas Niño (XS–M)
      { sizeId: 1, productId: 11 }, { sizeId: 2, productId: 11 }, { sizeId: 3, productId: 11 },
      // Product 12 – Zapatillas Puma Niño (XS–M)
      { sizeId: 1, productId: 12 }, { sizeId: 2, productId: 12 }, { sizeId: 3, productId: 12 },
      // Product 13 – Calza Fila Niña (XS–M)
      { sizeId: 1, productId: 13 }, { sizeId: 2, productId: 13 }, { sizeId: 3, productId: 13 },
      // Product 14 – Remera Reebok Niña (XS–M)
      { sizeId: 1, productId: 14 }, { sizeId: 2, productId: 14 }, { sizeId: 3, productId: 14 },
      // Product 15 – Conjunto Nike Niña (XS–M)
      { sizeId: 1, productId: 15 }, { sizeId: 2, productId: 15 }, { sizeId: 3, productId: 15 },
    ], {});

    // ── Images per product (external URLs stored directly in the name field) ──
    await queryInterface.bulkInsert('images', [
      { name: 'p01-remera-nike-hombre.jpg',    productId: 1  },
      { name: 'p02-short-adidas-hombre.jpg',   productId: 2  },
      { name: 'p03-campera-puma-hombre.jpg',   productId: 3  },
      { name: 'p04-calza-nike-mujer.jpg',      productId: 4  },
      { name: 'p05-remera-reebok-mujer.jpg',   productId: 5  },
      { name: 'p06-conjunto-adidas-mujer.jpg', productId: 6  },
      { name: 'p07-zapatillas-nike-unisex.jpg',productId: 7  },
      { name: 'p08-gorra-puma-unisex.jpg',     productId: 8  },
      { name: 'p09-buzo-adidas-unisex.jpg',    productId: 9  },
      { name: 'p10-remera-nike-nino.jpg',      productId: 10 },
      { name: 'p11-short-adidas-nino.jpg',     productId: 11 },
      { name: 'p12-zapatillas-puma-nino.jpg',  productId: 12 },
      { name: 'p13-calza-fila-nina.jpg',       productId: 13 },
      { name: 'p14-remera-reebok-nina.jpg',    productId: 14 },
      { name: 'p15-conjunto-nike-nina.jpg',    productId: 15 },
    ], {});

    // ── Colours per product ──────────────────────────────────────────────
    await queryInterface.bulkInsert('colour_product', [
      // Product 1 – Remera Nike H
      { colourId: 5, productId: 1 }, { colourId: 6, productId: 1 }, { colourId: 1, productId: 1 },
      // Product 2 – Short Adidas H
      { colourId: 5, productId: 2 }, { colourId: 1, productId: 2 }, { colourId: 11, productId: 2 },
      // Product 3 – Campera Puma H
      { colourId: 5, productId: 3 }, { colourId: 1, productId: 3 }, { colourId: 4, productId: 3 },
      // Product 4 – Calza Nike M
      { colourId: 5, productId: 4 }, { colourId: 1, productId: 4 }, { colourId: 11, productId: 4 },
      // Product 5 – Remera Reebok M
      { colourId: 5, productId: 5 }, { colourId: 6, productId: 5 }, { colourId: 8, productId: 5 },
      // Product 6 – Conjunto Adidas M
      { colourId: 5, productId: 6 }, { colourId: 8, productId: 6 }, { colourId: 9, productId: 6 },
      // Product 7 – Zapatillas Nike U
      { colourId: 5, productId: 7 }, { colourId: 6, productId: 7 },
      // Product 8 – Gorra Puma U
      { colourId: 5, productId: 8 }, { colourId: 1, productId: 8 }, { colourId: 4, productId: 8 },
      // Product 9 – Buzo Adidas U
      { colourId: 5, productId: 9 }, { colourId: 11, productId: 9 }, { colourId: 1, productId: 9 },
      // Product 10 – Remera Nike Niño
      { colourId: 1, productId: 10 }, { colourId: 4, productId: 10 }, { colourId: 6, productId: 10 },
      // Product 11 – Short Adidas Niño
      { colourId: 5, productId: 11 }, { colourId: 1, productId: 11 },
      // Product 12 – Zapatillas Puma Niño
      { colourId: 5, productId: 12 }, { colourId: 6, productId: 12 },
      // Product 13 – Calza Fila Niña
      { colourId: 5, productId: 13 }, { colourId: 8, productId: 13 }, { colourId: 1, productId: 13 },
      // Product 14 – Remera Reebok Niña
      { colourId: 6, productId: 14 }, { colourId: 8, productId: 14 }, { colourId: 3, productId: 14 },
      // Product 15 – Conjunto Nike Niña
      { colourId: 8, productId: 15 }, { colourId: 9, productId: 15 }, { colourId: 6, productId: 15 },
    ], {});
  },

  async down(queryInterface, Sequelize) {
    const range = { [Sequelize.Op.between]: [1, 15] };
    await queryInterface.bulkDelete('colour_product', { productId: range }, {});
    await queryInterface.bulkDelete('size_product',   { productId: range }, {});
    await queryInterface.bulkDelete('images',         { productId: range }, {});
    await queryInterface.bulkDelete('products',       { id: range },        {});
  },
};
