const perfumes = [
    {
        id: 1,
        name: "Nocturne Oud",
        category: "woody",
        notes: "Agarwood • Smoked Amber • Black Pepper",
        price: 145,
        label: "N° 01"
    },
    {
        id: 2,
        name: "Velvet Rose",
        category: "floral",
        notes: "Damask Rose • Peony • White Musk",
        price: 120,
        label: "N° 02"
    },
    {
        id: 3,
        name: "Soleil d'Amalfi",
        category: "fresh",
        notes: "Calabrian Bergamot • Neroli • Sea Salt",
        price: 110,
        label: "N° 03"
    },
    {
        id: 4,
        name: "Santal Mystique",
        category: "woody",
        notes: "Mysore Sandalwood • Cardamom • Cedar",
        price: 135,
        label: "N° 04"
    }
];

let cart = [];

const productGrid = document.getElementById('product-grid');
const filterBtns = document.querySelectorAll('.filter-btn');
const cartSidebar = document.getElementById('cart-sidebar');
const overlay = document.getElementById('overlay');
const cartItemsContainer = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartTotal = document.getElementById('cart-total');

// Render Products
function renderProducts(filter = 'all') {
    productGrid.innerHTML = '';
    const filtered = filter === 'all' 
        ? perfumes 
        : perfumes.filter(p => p.category === filter);

    filtered.forEach(perfume => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div>
                <div class="bottle-art">${perfume.label}</div>
                <h3>${perfume.name}</h3>
                <p class="notes">${perfume.notes}</p>
            </div>
            <div>
                <div class="price">$${perfume.price}.00</div>
                <button class="add-btn" onclick="addToCart(${perfume.id})">Add to Bag</button>
            </div>
        `;
        productGrid.appendChild(card);
    });
}

// Filter Logic
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelector('.filter-btn.active').classList.remove('active');
        btn.classList.add('active');
        renderProducts(btn.dataset.filter);
    });
});

// Cart Logic
function addToCart(id) {
    const item = perfumes.find(p => p.id === id);
    const existing = cart.find(c => c.id === id);

    if (existing) {
        existing.qty++;
    } else {
        cart.push({ ...item, qty: 1 });
    }
    updateCart();
    openCart();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

function updateCart() {
    cartCount.textContent = cart.reduce((sum, item) => sum + item.qty, 0);
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-msg">Your bag is currently empty.</p>';
        cartTotal.textContent = '0.00';
        return;
    }

    let total = 0;
    cartItemsContainer.innerHTML = cart.map(item => {
        total += item.price * item.qty;
        return `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong> (x${item.qty})<br>
                    <small>$${item.price * item.qty}.00</small>
                </div>
                <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        `;
    }).join('');

    cartTotal.textContent = total.toFixed(2);
}

// Sidebar Toggle
function openCart() {
    cartSidebar.classList.add('open');
    overlay.classList.add('active');
}

function closeCart() {
    cartSidebar.classList.remove('open');
    overlay.classList.remove('active');
}

document.getElementById('cart-btn').addEventListener('click', openCart);
document.getElementById('close-cart').addEventListener('click', closeCart);
overlay.addEventListener('click', closeCart);

document.getElementById('checkout-btn').addEventListener('click', () => {
    if (cart.length === 0) return alert('Your bag is empty!');
    alert('Thank you for your order! (Connect Stripe, PayPal, or WhatsApp checkout here)');
    cart = [];
    updateCart();
    closeCart();
});

// Initial Load
renderProducts();
