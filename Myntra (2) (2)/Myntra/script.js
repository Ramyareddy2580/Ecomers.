// Cart functionality
let cart = [];
const maxCartItems = 5;

// Initialize cart on page load
document.addEventListener('DOMContentLoaded', function() {
  loadCart();
  updateCartCount();
});

// Load cart from localStorage
function loadCart() {
  const savedCart = localStorage.getItem('cartItems');
  if (savedCart) {
    cart = JSON.parse(savedCart);
  }
}

// Save cart to localStorage
function saveCart() {
  localStorage.setItem('cartItems', JSON.stringify(cart));
}

// Add item to cart
function addToCart(name, price, image) {
  if (cart.length >= maxCartItems) {
    alert(`You can only add up to ${maxCartItems} items to the cart.`);
    return;
  }
  
  // Check if item already exists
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
  
  // Show success message
  showNotification(`${name} added to cart!`);
}

// Update cart count display
function updateCartCount() {
  const cartCountElement = document.getElementById('cart-count');
  if (cartCountElement) {
    cartCountElement.textContent = cart.length;
  }
}

// Show notification
function showNotification(message) {
  const notification = document.createElement('div');
  notification.style.cssText = `
    position: fixed;
    top: 80px;
    right: 20px;
    background: #4CAF50;
    color: white;
    padding: 15px 20px;
    border-radius: 5px;
    z-index: 1000;
    font-weight: 500;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
  `;
  notification.textContent = message;
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.remove();
  }, 3000);
}

// Filter products by search
function filterProducts() {
  const query = document.getElementById('search').value.toLowerCase();
  const products = document.querySelectorAll('.product');
  
  products.forEach(product => {
    const title = product.querySelector('h3').textContent.toLowerCase();
    if (title.includes(query)) {
      product.style.display = 'block';
    } else {
      product.style.display = 'none';
    }
  });
}

// Filter products by category
function filterCategory(category) {
  const products = document.querySelectorAll('.product');
  
  products.forEach(product => {
    if (category === 'all') {
      product.style.display = 'block';
    } else {
      const productCategory = product.getAttribute('data-category');
      if (productCategory === category) {
        product.style.display = 'block';
      } else {
        product.style.display = 'none';
      }
    }
  });
  
  // Clear search input
  const searchInput = document.getElementById('search');
  if (searchInput) {
    searchInput.value = '';
  }
}

// Toggle profile dropdown
function toggleDropdown() {
  const dropdown = document.getElementById('profile-dropdown');
  dropdown.classList.toggle('show');
}

// Close dropdown when clicking outside
document.addEventListener('click', function(event) {
  const profile = document.querySelector('.profile');
  const dropdown = document.getElementById('profile-dropdown');
  
  if (profile && dropdown && !profile.contains(event.target)) {
    dropdown.classList.remove('show');
  }
});