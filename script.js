// ---------- Data ----------
const navLinks = ['Home', 'Smartphones', 'Laptops', 'Accessories', 'Deals'];

const categories = [
  { name: 'Smartphones', img: 'https://picsum.photos/400/300?random=1' },
  { name: 'Laptops', img: 'https://picsum.photos/400/300?random=2' },
  { name: 'Accessories', img: 'https://picsum.photos/400/300?random=3' }
];

const products = [
  { id: 1, name: 'LuxPhone Pro', price: 999, img: 'https://picsum.photos/400/400?random=11' },
  { id: 2, name: 'LuxBook Air', price: 1499, img: 'https://picsum.photos/400/400?random=12' },
  { id: 3, name: 'Luxe Earbuds', price: 199, img: 'https://picsum.photos/400/400?random=13' },
  { id: 4, name: 'Lux Watch', price: 349, img: 'https://picsum.photos/400/400?random=14' },
  { id: 5, name: 'LuxPad Ultra', price: 799, img: 'https://picsum.photos/400/400?random=15' },
  { id: 6, name: 'Lux Charger', price: 49, img: 'https://picsum.photos/400/400?random=16' },
  { id: 7, name: 'LuxBook Max', price: 2199, img: 'https://picsum.photos/400/400?random=17' }
];

const testimonials = [
  { name: 'Aarav S.', text: 'Excellent quality and fast delivery. Highly recommended!' },
  { name: 'Priya M.', text: 'The laptop exceeded my expectations. Beautiful design.' },
  { name: 'Rohan K.', text: 'Great customer support and genuine products.' }
];

const footerLinks1 = ['About Us', 'Shop', 'Deals', 'Blog'];
const footerLinks2 = ['Help Center', 'Shipping', 'Returns', 'Contact'];
const socials = ['facebook-f', 'twitter', 'instagram', 'linkedin-in'];

let cart = [];
let wishlist = [];

// ---------- Helpers ----------
const $ = id => document.getElementById(id);

function productCard(p) {
  return `
    <div class="bg-white rounded-lg overflow-hidden product-card-shadow">
      <img src="${p.img}" alt="${p.name}" class="w-full h-48 object-cover zoom-image">
      <div class="p-4">
        <h4 class="font-semibold mb-1">${p.name}</h4>
        <p class="text-secondary font-bold mb-3">$${p.price.toFixed(2)}</p>
        <div class="flex gap-2">
          <button onclick="addToCart(${p.id})" class="flex-1 bg-primary text-white py-2 rounded hover:bg-secondary hover:text-primary transition-colors">Add to Cart</button>
          <button onclick="toggleWishlist(${p.id})" class="px-3 border rounded hover:text-secondary"><i class="fas fa-heart"></i></button>
        </div>
      </div>
    </div>`;
}

// ---------- Render page sections ----------
function renderPage() {
  const navHTML = navLinks.map(l => `<li><a href="#" class="hover:text-secondary transition-colors">${l}</a></li>`).join('');
  $('nav-desktop').innerHTML = navHTML;
  $('nav-mobile').innerHTML = navHTML;

  $('category-grid').innerHTML = categories.map(c => `
    <div class="relative rounded-lg overflow-hidden cursor-pointer product-card-shadow">
      <img src="${c.img}" alt="${c.name}" class="w-full h-56 object-cover zoom-image">
      <div class="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
        <h4 class="text-white text-2xl font-playfair font-bold">${c.name}</h4>
      </div>
    </div>`).join('');

  $('featured-products').innerHTML = products.slice(0, 4).map(productCard).join('');
  $('trending-products').innerHTML = products.slice(4).map(productCard).join('');

  $('testimonial-grid').innerHTML = testimonials.map(t => `
    <div class="bg-gray-800 p-6 rounded-lg">
      <p class="mb-4 italic">"${t.text}"</p>
      <p class="text-secondary font-semibold">${t.name}</p>
    </div>`).join('');

  $('footer-links-1').innerHTML = footerLinks1.map(l => `<li class="mb-2"><a href="#" class="hover:text-white">${l}</a></li>`).join('');
  $('footer-links-2').innerHTML = footerLinks2.map(l => `<li class="mb-2"><a href="#" class="hover:text-white">${l}</a></li>`).join('');
  $('social-links').innerHTML = socials.map(s => `<a href="#" class="hover:text-white"><i class="fab fa-${s}"></i></a>`).join('');
}

// ---------- Cart ----------
function addToCart(id) {
  const product = products.find(p => p.id === id);
  const item = cart.find(i => i.id === id);
  if (item) item.qty++;
  else cart.push({ ...product, qty: 1 });
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  renderCart();
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(id);
  else renderCart();
}

function renderCart() {
  const count = cart.reduce((s, i) => s + i.qty, 0);
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  $('cart-count').textContent = count;
  $('cart-total').textContent = '$' + total.toFixed(2);

  $('cart-items').innerHTML = cart.length === 0
    ? '<p class="text-gray-500 text-center py-8">Your cart is empty</p>'
    : cart.map(i => `
      <div class="flex items-center gap-3 border-b pb-3">
        <img src="${i.img}" alt="${i.name}" class="w-16 h-16 object-cover rounded">
        <div class="flex-1">
          <p class="font-semibold">${i.name}</p>
          <p class="text-sm text-gray-500">$${i.price.toFixed(2)}</p>
          <div class="flex items-center gap-2 mt-1">
            <button onclick="changeQty(${i.id}, -1)" class="w-6 h-6 border rounded">-</button>
            <span>${i.qty}</span>
            <button onclick="changeQty(${i.id}, 1)" class="w-6 h-6 border rounded">+</button>
          </div>
        </div>
        <button onclick="removeFromCart(${i.id})" class="text-red-500"><i class="fas fa-trash"></i></button>
      </div>`).join('');
}

// ---------- Wishlist ----------
function toggleWishlist(id) {
  wishlist = wishlist.includes(id) ? wishlist.filter(w => w !== id) : [...wishlist, id];
  alert('Wishlist items: ' + wishlist.length);
}

// ---------- Search ----------
function runSearch(query) {
  const q = query.trim().toLowerCase();
  const section = $('search-results-section');

  if (!q) {
    section.classList.add('hidden');
    return;
  }

  const matches = products.filter(p => p.name.toLowerCase().includes(q));
  $('search-results-title').textContent = `Search results for "${query.trim()}" (${matches.length})`;
  $('search-results').innerHTML = matches.length
    ? matches.map(productCard).join('')
    : '<p class="col-span-full text-center text-gray-500 py-8">No products found. Try a different name.</p>';

  section.classList.remove('hidden');
  section.scrollIntoView({ behavior: 'smooth' });
}

function setupSearch() {
  const input = $('search-input');
  const mobileInput = $('mobile-search-input');
  const box = $('search-suggestions');
  const list = $('suggestion-list');

  // Live suggestions while typing
  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    if (!q) {
      box.classList.add('hidden');
      runSearch('');
      return;
    }
    const matches = products.filter(p => p.name.toLowerCase().includes(q)).slice(0, 5);
    list.innerHTML = matches.length
      ? matches.map(p => `<li class="px-4 py-2 hover:bg-gray-700 cursor-pointer" data-name="${p.name}">${p.name}</li>`).join('')
      : '<li class="px-4 py-2 text-gray-400">No results</li>';
    box.classList.remove('hidden');
  });

  // Clicking a suggestion runs the search
  list.addEventListener('click', e => {
    const li = e.target.closest('li[data-name]');
    if (!li) return;
    input.value = li.dataset.name;
    box.classList.add('hidden');
    runSearch(input.value);
  });

  // Enter key (desktop)
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      box.classList.add('hidden');
      runSearch(input.value);
    }
  });

  // Search button
  $('search-btn').addEventListener('click', () => {
    box.classList.add('hidden');
    runSearch(input.value);
  });

  // Mobile search
  mobileInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') runSearch(mobileInput.value);
  });

  // Clear button
  $('clear-search').addEventListener('click', () => {
    input.value = '';
    mobileInput.value = '';
    runSearch('');
  });

  // Close suggestions when clicking elsewhere
  document.addEventListener('click', e => {
    if (!box.contains(e.target) && e.target !== input) box.classList.add('hidden');
  });
}

// ---------- Init ----------
document.addEventListener('DOMContentLoaded', () => {
  renderPage();
  renderCart();
  setupSearch();

  // Cart modal open/close
  $('cart-btn').addEventListener('click', () => $('cart-modal').classList.remove('hidden'));
  $('close-cart').addEventListener('click', () => $('cart-modal').classList.add('hidden'));
  $('cart-modal').addEventListener('click', e => {
    if (e.target === $('cart-modal')) $('cart-modal').classList.add('hidden');
  });

  // Mobile menu
  $('mobile-menu-btn').addEventListener('click', () => $('mobile-menu').classList.toggle('hidden'));

  // Checkout
  $('checkout-btn').addEventListener('click', () => {
    if (cart.length === 0) return alert('Your cart is empty');
    alert('Thank you for your order!');
    cart = [];
    renderCart();
    $('cart-modal').classList.add('hidden');
  });

  // Hide loading screen
  setTimeout(() => {
    $('loading').classList.add('opacity-0');
    setTimeout(() => $('loading').classList.add('hidden'), 500);
  }, 800);
});