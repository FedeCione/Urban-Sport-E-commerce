document.addEventListener('DOMContentLoaded', () => {
  const tbody = document.getElementById('cart-tbody');
  const finalPrice = document.getElementById('final-price');
  const emptyMsg = document.getElementById('empty-cart-msg');
  const cartTable = document.getElementById('cart-table');
  const totalSection = document.getElementById('cart-total-section');
  const btnCheckout = document.getElementById('btn-checkout');

  function getCart() {
    return JSON.parse(localStorage.getItem('productsInCart')) || {};
  }

  function saveCart(cart) {
    localStorage.setItem('productsInCart', JSON.stringify(cart));
    // Recalculate totals
    let total = 0;
    let count = 0;
    Object.values(cart).forEach(item => {
      total += parseFloat(item.price) * parseInt(item.quantity);
      count += parseInt(item.quantity);
    });
    localStorage.setItem('totalCost', total.toFixed(2));
    localStorage.setItem('cartNumbers', count);
    const badge = document.querySelector('.add-cart-icon');
    if (badge) badge.textContent = count;
  }

  function renderCart() {
    const cart = getCart();
    const items = Object.values(cart);

    if (items.length === 0) {
      if (emptyMsg) emptyMsg.style.display = 'flex';
      if (cartTable) cartTable.style.display = 'none';
      if (totalSection) totalSection.style.display = 'none';
      if (btnCheckout) btnCheckout.style.display = 'none';
      return;
    }

    if (emptyMsg) emptyMsg.style.display = 'none';
    if (cartTable) cartTable.style.display = 'table';
    if (totalSection) totalSection.style.display = 'block';
    if (btnCheckout) btnCheckout.style.display = 'block';

    let total = 0;
    tbody.innerHTML = '';

    items.forEach(item => {
      const subtotal = parseFloat(item.price) * parseInt(item.quantity);
      total += subtotal;
      const tr = document.createElement('tr');
      tr.dataset.id = item.id;

      // Product cell
      const tdProduct = document.createElement('td');
      tdProduct.className = 'cart-product-cell';
      const img = document.createElement('img');
      img.src = item.image;
      img.alt = item.name;
      img.className = 'cart-thumb';
      const nameSpan = document.createElement('span');
      nameSpan.textContent = item.name;
      tdProduct.appendChild(img);
      tdProduct.appendChild(nameSpan);

      // Price cell
      const tdPrice = document.createElement('td');
      tdPrice.textContent = `$${parseFloat(item.price).toFixed(2)}`;

      // Qty controls cell
      const tdQty = document.createElement('td');
      const qtyDiv = document.createElement('div');
      qtyDiv.className = 'qty-controls';
      const btnMinus = document.createElement('button');
      btnMinus.className = 'qty-btn minus';
      btnMinus.dataset.id = item.id;
      btnMinus.setAttribute('aria-label', 'Disminuir cantidad');
      btnMinus.textContent = '−';
      const qtySpan = document.createElement('span');
      qtySpan.className = 'qty-value';
      qtySpan.textContent = item.quantity;
      const btnPlus = document.createElement('button');
      btnPlus.className = 'qty-btn plus';
      btnPlus.dataset.id = item.id;
      btnPlus.setAttribute('aria-label', 'Aumentar cantidad');
      btnPlus.textContent = '+';
      qtyDiv.appendChild(btnMinus);
      qtyDiv.appendChild(qtySpan);
      qtyDiv.appendChild(btnPlus);
      tdQty.appendChild(qtyDiv);

      // Subtotal cell
      const tdSubtotal = document.createElement('td');
      tdSubtotal.textContent = `$${subtotal.toFixed(2)}`;

      // Delete cell
      const tdDelete = document.createElement('td');
      const btnDelete = document.createElement('button');
      btnDelete.className = 'btn-delete-cart';
      btnDelete.dataset.id = item.id;
      btnDelete.title = 'Eliminar';
      btnDelete.setAttribute('aria-label', 'Eliminar del carrito');
      const icon = document.createElement('i');
      icon.className = 'fas fa-times-circle';
      btnDelete.appendChild(icon);
      tdDelete.appendChild(btnDelete);

      tr.appendChild(tdProduct);
      tr.appendChild(tdPrice);
      tr.appendChild(tdQty);
      tr.appendChild(tdSubtotal);
      tr.appendChild(tdDelete);
      tbody.appendChild(tr);
    });

    if (finalPrice) finalPrice.textContent = `$${total.toFixed(2)}`;
  }

  // Handle quantity change and delete
  if (tbody) {
    tbody.addEventListener('click', (e) => {
      const cart = getCart();
      const btn = e.target.closest('button');
      if (!btn) return;
      const id = btn.dataset.id;

      if (btn.classList.contains('btn-delete-cart') || btn.closest('.btn-delete-cart')) {
        delete cart[id];
        saveCart(cart);
        renderCart();
        return;
      }
      if (btn.classList.contains('plus')) {
        cart[id].quantity += 1;
        saveCart(cart);
        renderCart();
        return;
      }
      if (btn.classList.contains('minus')) {
        if (cart[id].quantity > 1) {
          cart[id].quantity -= 1;
        } else {
          delete cart[id];
        }
        saveCart(cart);
        renderCart();
        return;
      }
    });
  }

  // Checkout button
  if (btnCheckout) {
    btnCheckout.addEventListener('click', () => {
      window.location.href = '/products/checkout';
    });
  }

  renderCart();

  // Update cart badge on load
  const count = localStorage.getItem('cartNumbers');
  if (count) {
    const badge = document.querySelector('.add-cart-icon');
    if (badge) badge.textContent = count;
  }
});
