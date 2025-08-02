// ✅ Full Final cart.js
let cart = [];
const maxCartItems = 5;

document.addEventListener('DOMContentLoaded', function() {
  loadCart();
  cleanBrokenItems();
  displayCartItems();
  updateCartSummary();
  updateCartCount();
});

function loadCart() {
  const savedCart = localStorage.getItem('cartItems');
  if (savedCart) {
    cart = JSON.parse(savedCart);
  }
}

function saveCart() {
  localStorage.setItem('cartItems', JSON.stringify(cart));
}

function cleanBrokenItems() {
  // Remove items with missing name/price/image
  cart = cart.filter(item => item.name && item.price && item.image);
  saveCart();
}

function displayCartItems() {
  const container = document.getElementById('cart-items');
  const emptyContainer = document.getElementById('cart-empty');
  const summary = document.getElementById('cart-summary');

  if (cart.length === 0) {
    container.style.display = 'none';
    summary.style.display = 'none';
    emptyContainer.style.display = 'block';
    return;
  }

  container.style.display = 'block';
  summary.style.display = 'block';
  emptyContainer.style.display = 'none';
  container.innerHTML = '';

  cart.forEach(item => {
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <img src="${item.image}" alt="${item.name}" />
      <div class="item-details">
        <h4>${item.name}</h4>
        <p>₹${item.price}</p>
      </div>
      <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
    `;
    container.appendChild(div);
  });
}

function removeFromCart(itemId) {
  cart = cart.filter(item => item.id !== itemId);
  saveCart();
  displayCartItems();
  updateCartSummary();
  updateCartCount();
  showNotification('Item removed from cart!');
}

function updateCartSummary() {
  const count = cart.length;
  const total = cart.reduce((sum, item) => sum + (parseFloat(item.price) || 0), 0);

  document.getElementById('item-count').textContent = count;
  document.getElementById('total-price').textContent = total;
}

function updateCartCount() {
  const cartCountElement = document.getElementById('cart-count');
  if (cartCountElement) {
    cartCountElement.textContent = cart.length;
  }
}

function proceedToCheckout() {
  if (cart.length === 0) {
    alert('Your cart is empty!');
    return;
  }
  localStorage.setItem('checkoutItems', JSON.stringify(cart));
  window.location.href = 'payment.html';
}

function showNotification(message) {
  const note = document.createElement('div');
  note.style.cssText = `
    position: fixed;
    top: 80px;
    right: 20px;
    background: #ff4757;
    color: white;
    padding: 12px 18px;
    border-radius: 6px;
    font-weight: 500;
    z-index: 1000;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
  `;
  note.textContent = message;
  document.body.appendChild(note);
  setTimeout(() => note.remove(), 3000);
}

// ✅ Also add to script.js where item is added:
// Convert price to float
function addToCart(name, price, image) {
  if (cart.length >= maxCartItems) {
    alert(`You can only add up to ${maxCartItems} items to the cart.`);
    return;
  }

  const existingItem = cart.find(item => item.name === name);
  if (existingItem) {
    alert('This item is already in your cart!');
    return;
  }

  const item = {
    id: Date.now(),
    name: name,
    price: parseFloat(price),
    image: image
  };

  cart.push(item);
  saveCart();
  updateCartCount();
  showNotification(`${name} added to cart!`);
}
