const categoryLabels = {
  grocery: 'Grocery',
  cosmetics: 'Cosmetics',
  vegetables: 'Vegetables',
  fancy: 'Fancy'
};

const categoryItems = {
  grocery: [
    { name: 'Rice', image: 'https://via.placeholder.com/320x180.png/ffab00/ffffff?text=Rice' },
    { name: 'Wheat Flour', image: 'https://via.placeholder.com/320x180.png/ffab00/ffffff?text=Wheat+Flour' },
    { name: 'Sugar', image: 'https://via.placeholder.com/320x180.png/ffab00/ffffff?text=Sugar' },
    { name: 'Salt', image: 'https://via.placeholder.com/320x180/ffab00/ffffff?text=Salt' },
    { name: 'Cooking Oil', image: 'https://via.placeholder.com/320x180/ffab00/ffffff?text=Cooking+Oil' },
    { name: 'Tea', image: 'https://via.placeholder.com/320x180/ffab00/ffffff?text=Tea' },
    { name: 'Coffee', image: 'https://via.placeholder.com/320x180/ffab00/ffffff?text=Coffee' },
    { name: 'Pasta', image: 'https://via.placeholder.com/320x180/ffab00/ffffff?text=Pasta' },
    { name: 'Bread', image: 'https://via.placeholder.com/320x180/ffab00/ffffff?text=Bread' },
    { name: 'Milk', image: 'https://via.placeholder.com/320x180/ffab00/ffffff?text=Milk' },
    { name: 'Eggs', image: 'https://via.placeholder.com/320x180/ffab00/ffffff?text=Eggs' },
    { name: 'Butter', image: 'https://via.placeholder.com/320x180/ffab00/ffffff?text=Butter' },
    { name: 'Canned Beans', image: 'https://via.placeholder.com/320x180/ffab00/ffffff?text=Canned+Beans' },
    { name: 'Tomato Paste', image: 'https://via.placeholder.com/320x180/ffab00/ffffff?text=Tomato+Paste' },
    { name: 'Breakfast Cereal', image: 'https://via.placeholder.com/320x180/ffab00/ffffff?text=Breakfast+Cereal' },
    { name: 'Biscuits', image: 'https://via.placeholder.com/320x180/ffab00/ffffff?text=Biscuits' },
    { name: 'Peanut Butter', image: 'https://via.placeholder.com/320x180/ffab00/ffffff?text=Peanut+Butter' },
    { name: 'Jam', image: 'https://via.placeholder.com/320x180/ffab00/ffffff?text=Jam' },
    { name: 'Honey', image: 'https://via.placeholder.com/320x180/ffab00/ffffff?text=Honey' },
    { name: 'Yogurt', image: 'https://via.placeholder.com/320x180/ffab00/ffffff?text=Yogurt' }
  ],
  cosmetics: [
    { name: 'Shampoo', image: 'https://via.placeholder.com/320x180/d81b60/ffffff?text=Shampoo' },
    { name: 'Face Cream', image: 'https://via.placeholder.com/320x180/d81b60/ffffff?text=Face+Cream' },
    { name: 'Lipstick', image: 'https://via.placeholder.com/320x180/d81b60/ffffff?text=Lipstick' },
    { name: 'Perfume', image: 'https://via.placeholder.com/320x180/d81b60/ffffff?text=Perfume' },
    { name: 'Soap', image: 'https://via.placeholder.com/320x180/d81b60/ffffff?text=Soap' },
    { name: 'Moisturizer', image: 'https://via.placeholder.com/320x180/d81b60/ffffff?text=Moisturizer' },
    { name: 'Deodorant', image: 'https://via.placeholder.com/320x180/d81b60/ffffff?text=Deodorant' },
    { name: 'Nail Polish', image: 'https://via.placeholder.com/320x180/d81b60/ffffff?text=Nail+Polish' },
    { name: 'Eye Shadow', image: 'https://via.placeholder.com/320x180/d81b60/ffffff?text=Eye+Shadow' },
    { name: 'Conditioner', image: 'https://via.placeholder.com/320x180/d81b60/ffffff?text=Conditioner' },
    { name: 'Body Lotion', image: 'https://via.placeholder.com/320x180/d81b60/ffffff?text=Body+Lotion' },
    { name: 'Hand Cream', image: 'https://via.placeholder.com/320x180/d81b60/ffffff?text=Hand+Cream' },
    { name: 'Sunscreen', image: 'https://via.placeholder.com/320x180/d81b60/ffffff?text=Sunscreen' },
    { name: 'Lip Balm', image: 'https://via.placeholder.com/320x180/d81b60/ffffff?text=Lip+Balm' },
    { name: 'Face Wash', image: 'https://via.placeholder.com/320x180/d81b60/ffffff?text=Face+Wash' },
    { name: 'Hair Oil', image: 'https://via.placeholder.com/320x180/d81b60/ffffff?text=Hair+Oil' },
    { name: 'Shaving Cream', image: 'https://via.placeholder.com/320x180/d81b60/ffffff?text=Shaving+Cream' },
    { name: 'Mascara', image: 'https://via.placeholder.com/320x180/d81b60/ffffff?text=Mascara' },
    { name: 'Foundation', image: 'https://via.placeholder.com/320x180/d81b60/ffffff?text=Foundation' },
    { name: 'Toner', image: 'https://via.placeholder.com/320x180/d81b60/ffffff?text=Toner' }
  ],
  vegetables: [
    { name: 'Broccoli', image: 'https://via.placeholder.com/320x180/388e3c/ffffff?text=Broccoli' },
    { name: 'Tomatoes', image: 'https://via.placeholder.com/320x180/388e3c/ffffff?text=Tomatoes' },
    { name: 'Carrots', image: 'https://via.placeholder.com/320x180/388e3c/ffffff?text=Carrots' },
    { name: 'Spinach', image: 'https://via.placeholder.com/320x180/388e3c/ffffff?text=Spinach' },
    { name: 'Cabbage', image: 'https://via.placeholder.com/320x180/388e3c/ffffff?text=Cabbage' },
    { name: 'Potatoes', image: 'https://via.placeholder.com/320x180/388e3c/ffffff?text=Potatoes' },
    { name: 'Onions', image: 'https://via.placeholder.com/320x180/388e3c/ffffff?text=Onions' },
    { name: 'Garlic', image: 'https://via.placeholder.com/320x180/388e3c/ffffff?text=Garlic' },
    { name: 'Bell Peppers', image: 'https://via.placeholder.com/320x180/388e3c/ffffff?text=Bell+Peppers' },
    { name: 'Cucumbers', image: 'https://via.placeholder.com/320x180/388e3c/ffffff?text=Cucumbers' },
    { name: 'Eggplant', image: 'https://via.placeholder.com/320x180/388e3c/ffffff?text=Eggplant' },
    { name: 'Zucchini', image: 'https://via.placeholder.com/320x180/388e3c/ffffff?text=Zucchini' },
    { name: 'Lettuce', image: 'https://via.placeholder.com/320x180/388e3c/ffffff?text=Lettuce' },
    { name: 'Cauliflower', image: 'https://via.placeholder.com/320x180/388e3c/ffffff?text=Cauliflower' },
    { name: 'Green Beans', image: 'https://via.placeholder.com/320x180/388e3c/ffffff?text=Green+Beans' },
    { name: 'Mushrooms', image: 'https://via.placeholder.com/320x180/388e3c/ffffff?text=Mushrooms' },
    { name: 'Celery', image: 'https://via.placeholder.com/320x180/388e3c/ffffff?text=Celery' },
    { name: 'Radish', image: 'https://via.placeholder.com/320x180/388e3c/ffffff?text=Radish' },
    { name: 'Pumpkin', image: 'https://via.placeholder.com/320x180/388e3c/ffffff?text=Pumpkin' },
    { name: 'Sweet Corn', image: 'https://via.placeholder.com/320x180/388e3c/ffffff?text=Sweet+Corn' }
  ],
  fancy: [
    { name: 'Gift Basket', image: 'https://via.placeholder.com/320x180/5e35b1/ffffff?text=Gift+Basket' },
    { name: 'Designer Candle', image: 'https://via.placeholder.com/320x180/5e35b1/ffffff?text=Designer+Candle' },
    { name: 'Luxury Soap Set', image: 'https://via.placeholder.com/320x180/5e35b1/ffffff?text=Luxury+Soap+Set' },
    { name: 'Decorative Vase', image: 'https://via.placeholder.com/320x180/5e35b1/ffffff?text=Decorative+Vase' },
    { name: 'Chocolate Box', image: 'https://via.placeholder.com/320x180/5e35b1/ffffff?text=Chocolate+Box' },
    { name: 'Scented Diffuser', image: 'https://via.placeholder.com/320x180/5e35b1/ffffff?text=Scented+Diffuser' },
    { name: 'Silk Scarf', image: 'https://via.placeholder.com/320x180/5e35b1/ffffff?text=Silk+Scarf' },
    { name: 'Jewelry Box', image: 'https://via.placeholder.com/320x180/5e35b1/ffffff?text=Jewelry+Box' },
    { name: 'Festive Light String', image: 'https://via.placeholder.com/320x180/5e35b1/ffffff?text=Festive+Light+String' },
    { name: 'Luxury Tea Set', image: 'https://via.placeholder.com/320x180/5e35b1/ffffff?text=Luxury+Tea+Set' },
    { name: 'Photo Frame', image: 'https://via.placeholder.com/320x180/5e35b1/ffffff?text=Photo+Frame' },
    { name: 'Ornamental Plate', image: 'https://via.placeholder.com/320x180/5e35b1/ffffff?text=Ornamental+Plate' },
    { name: 'Crystal Glass', image: 'https://via.placeholder.com/320x180/5e35b1/ffffff?text=Crystal+Glass' },
    { name: 'Aromatherapy Set', image: 'https://via.placeholder.com/320x180/5e35b1/ffffff?text=Aromatherapy+Set' },
    { name: 'Premium Wallet', image: 'https://via.placeholder.com/320x180/5e35b1/ffffff?text=Premium+Wallet' },
    { name: 'Handmade Card', image: 'https://via.placeholder.com/320x180/5e35b1/ffffff?text=Handmade+Card' },
    { name: 'Ceramic Mug', image: 'https://via.placeholder.com/320x180/5e35b1/ffffff?text=Ceramic+Mug' },
    { name: 'Plush Toy', image: 'https://via.placeholder.com/320x180/5e35b1/ffffff?text=Plush+Toy' },
    { name: 'Harina', image: 'https://via.placeholder.com/320x180/5e35b1/ffffff?text=Harina' },
    { name: 'Fancy Napkin Set', image: 'https://via.placeholder.com/320x180/5e35b1/ffffff?text=Fancy+Napkin+Set' }
  ]
};

const products = [];
let nextId = 1;

Object.keys(categoryItems).forEach(category => {
  const items = categoryItems[category];
  for (let i = 1; i <= 110; i += 1) {
    const baseItem = items[(i - 1) % items.length];
    const repeatIndex = Math.floor((i - 1) / items.length) + 1;
    const name = repeatIndex === 1 ? baseItem.name : `${baseItem.name} ${repeatIndex}`;
    products.push({
      id: nextId,
      name,
      kind: baseItem.name,
      category,
      price: parseFloat(((category === 'grocery' ? 2.5 : category === 'cosmetics' ? 4.5 : category === 'vegetables' ? 1.8 : 7.5) + (i % 15) * 0.65).toFixed(2)),
      description: `${categoryLabels[category]} item: ${name}.`,
      image: baseItem.image
    });
    nextId += 1;
  }
});

const productsGrid = document.getElementById('productsGrid');
const cartButton = document.getElementById('cartButton');
const cartPanel = document.getElementById('cartPanel');
const closeCart = document.getElementById('closeCart');
const cartItemsElement = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const checkoutButton = document.getElementById('checkoutButton');
const filterButtons = document.querySelectorAll('.filter-button');

let cart = [];
let selectedCategory = 'all';

function formatPrice(value) {
  return `$${value.toFixed(2)}`;
}

const categoryColors = {
  grocery: '#ffab00',
  cosmetics: '#d81b60',
  vegetables: '#388e3c',
  fancy: '#5e35b1'
};

function getFallbackImage(product) {
  const bg = categoryColors[product.category] || '#607d8b';
  const label = product.kind.length > 18 ? `${product.kind.slice(0, 18)}...` : product.kind;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="180"><rect width="100%" height="100%" fill="${bg}" rx="20" ry="20"/><text x="50%" y="50%" text-anchor="middle" dominant-baseline="middle" font-family="Arial, sans-serif" font-size="22" fill="#ffffff">${label}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

function getProductImage(product) {
  // Fetch real product photos based on product kind
  const keyword = encodeURIComponent(product.kind.toLowerCase().replace(/\s+/g, ','));
  return `https://loremflickr.com/320/220/${keyword}`;
}

function renderProducts() {
  productsGrid.innerHTML = '';
  const visibleProducts = products.filter(product => selectedCategory === 'all' || product.category === selectedCategory);
  visibleProducts.forEach(product => {
    const card = document.createElement('article');
    card.className = 'product-card';

    const img = document.createElement('img');
    img.src = getProductImage(product);
    img.alt = product.name;
    img.onerror = function() {
      this.onerror = null;
      this.src = product.image || getFallbackImage(product);
    };
    card.appendChild(img);

    const title = document.createElement('h3');
    title.textContent = product.name;
    card.appendChild(title);

    const meta = document.createElement('div');
    meta.className = 'product-meta';
    meta.innerHTML = `<span>${categoryLabels[product.category]} · ${product.kind}</span><strong>${formatPrice(product.price)}</strong>`;
    card.appendChild(meta);

    const description = document.createElement('p');
    description.textContent = product.description;
    card.appendChild(description);

    const button = document.createElement('button');
    button.dataset.id = product.id;
    button.textContent = 'Add to Cart';
    button.addEventListener('click', () => addToCart(product.id));
    card.appendChild(button);

    productsGrid.appendChild(card);
  });
}

function updateCartDisplay() {
  cartItemsElement.innerHTML = '';
  if (cart.length === 0) {
    cartItemsElement.innerHTML = '<p>Your cart is empty. Add a few items to start shopping.</p>';
  }

  cart.forEach(item => {
    const row = document.createElement('div');
    row.className = 'cart-item';
    row.innerHTML = `
      <div>
        <h4>${item.name}</h4>
        <span>${item.quantity} × ${formatPrice(item.price)}</span>
      </div>
      <button data-id="${item.id}">Remove</button>
    `;
    row.querySelector('button').addEventListener('click', () => removeFromCart(item.id));
    cartItemsElement.appendChild(row);
  });

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  cartTotal.textContent = formatPrice(total);
  cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
}

function addToCart(productId) {
  const item = products.find(product => product.id === productId);
  if (!item) return;
  const existing = cart.find(entry => entry.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...item, quantity: 1 });
  }
  updateCartDisplay();
  openCart();
}

function removeFromCart(productId) {
  cart = cart.filter(entry => entry.id !== productId);
  updateCartDisplay();
}

function openCart() {
  cartPanel.classList.add('open');
}

function closeCartPanel() {
  cartPanel.classList.remove('open');
}

cartButton.addEventListener('click', () => {
  openCart();
});

closeCart.addEventListener('click', closeCartPanel);
checkoutButton.addEventListener('click', () => {
  if (cart.length === 0) {
    alert('Please add at least one item to your cart before checking out.');
    return;
  }
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2);
  alert(`Thank you for shopping at THAI SUPPER MARKET! Your order total is $${total}.`);
  cart = [];
  updateCartDisplay();
  closeCartPanel();
});

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    selectedCategory = button.dataset.category;
    renderProducts();
  });
});

renderProducts();
updateCartDisplay();
