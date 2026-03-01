// Cart utilities used across all pages

function cartNumbers(qty) {
  let productNumber = parseInt(localStorage.getItem('cartNumbers')) || 0;
  productNumber += qty;
  localStorage.setItem('cartNumbers', productNumber);
  const badge = document.querySelector('.add-cart-icon');
  if (badge) badge.textContent = productNumber;
}

function totalCost(price, qty) {
  let cartCost = parseFloat(localStorage.getItem('totalCost')) || 0;
  cartCost += price * qty;
  localStorage.setItem('totalCost', cartCost.toFixed(2));
}

function addToCart(product, qty) {
  qty = qty || 1;
  let cartItems = JSON.parse(localStorage.getItem('productsInCart')) || {};

  if (cartItems[product.id]) {
    cartItems[product.id].quantity += qty;
  } else {
    product.quantity = qty;
    cartItems[product.id] = product;
  }

  localStorage.setItem('productsInCart', JSON.stringify(cartItems));
  cartNumbers(qty);
  totalCost(parseFloat(product.price), qty);
}

// Handle "Add to cart" clicks on product cards
document.addEventListener('DOMContentLoaded', () => {
  const cards = document.getElementById('cards');
  if (cards) {
    cards.addEventListener('click', (e) => {
      const btn = e.target.closest('.add-cart');
      if (!btn) return;
      e.preventDefault();

      const product = {
        id: btn.dataset.id,
        name: btn.dataset.name,
        price: btn.dataset.price,
        image: btn.dataset.image,
        quantity: 0,
      };

      addToCart(product, 1);
      if (typeof swal !== 'undefined') {
        swal('¡Agregado!', `${product.name} fue añadido al carrito`, 'success');
      }
    });
  }

  // Update cart badge on load
  const count = localStorage.getItem('cartNumbers');
  if (count) {
    const badge = document.querySelector('.add-cart-icon');
    if (badge) badge.textContent = count;
  }
});
