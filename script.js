let cart = [];

function addToCart(product, price, qty) {
  qty = parseInt(qty) || 1;
  const found = cart.find(item => item.product === product);
  if (found) {
    found.qty += qty;
  } else {
    cart.push({ product, price, qty });
  }
  updateCart();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCart();
}

function changeQty(index, delta) {
  cart[index].qty += delta;
  if (cart[index].qty < 1) cart[index].qty = 1;
  updateCart();
}

function updateCart() {
  const cartItems = document.getElementById('cart-items');
  cartItems.innerHTML = '';
  let total = 0;
  cart.forEach((item, index) => {
    const itemTotal = item.price * item.qty;
    total += itemTotal;
    cartItems.innerHTML += `
      <div class="cart-item">
        <span>${item.product} (₵${item.price}) <strong>Qty:</strong> ${item.qty} <strong>Total:</strong> ₵${itemTotal}</span>
        <button onclick="changeQty(${index},-1)">-</button>
        <button onclick="changeQty(${index},1)">+</button>
        <button onclick="removeFromCart(${index})" style='background:#eee;color:#333;'>Remove</button>
      </div>
    `;
  });
  document.getElementById('total').textContent = total;
}

// Modal and payment logic
window.onload = function() {
  const proceedBtn = document.getElementById('proceedBtn');
  const paymentModal = document.getElementById('paymentModal');
  const closeBtns = paymentModal.querySelectorAll('button[onclick*="closeModal"]');
  const payBtn = paymentModal.querySelector('button[onclick*="completePayment"]');
  if (proceedBtn) {
    proceedBtn.onclick = function() {
      if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
      }
      paymentModal.style.display = 'flex';
    };
  }
  closeBtns.forEach(btn => {
    btn.onclick = function() {
      paymentModal.style.display = 'none';
    };
  });
  if (payBtn) {
    payBtn.onclick = function() {
      alert('Payment successful! Thank you for your order.');
      paymentModal.style.display = 'none';
      cart = [];
      updateCart();
    };
  }
};
