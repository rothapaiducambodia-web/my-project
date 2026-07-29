const products = [
    { id: 1, name: "អាវយឺតដៃខ្លី (T-Shirt)", category: "clothes", price: 12.50, image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=500" },
    { id: 2, name: "ខោខូវប៊យ Jeans", category: "clothes", price: 25.00, image: "https://images.unsplash.com/photo-1542272604-780c36856d62?w=500" },
    { id: 3, name: "ស្បែកជើងកីឡា Sneakers", category: "shoes", price: 45.00, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500" },
    { id: 4, name: "អាវក្រៅ Hoodie", category: "clothes", price: 30.00, image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=500" },
    { id: 5, name: "ស្បែកជើងប៊ូដ (Boots)", category: "shoes", price: 55.00, image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=500" }
];

let cart = [];

// Display Products
function displayProducts(items) {
    const container = document.getElementById('productContainer');
    container.innerHTML = items.map(p => `
        <div class="product-card">
            <img src="${p.image}" alt="${p.name}">
            <h3>${p.name}</h3>
            <div class="price">$${p.price.toFixed(2)}</div>
            <button class="add-btn" onclick="addToCart(${p.id})">ដាក់ចូលកន្ត្រក</button>
        </div>
    `).join('');
}

// Add to Cart
function addToCart(id) {
    const item = products.find(p => p.id === id);
    cart.push(item);
    updateCart();
}

// Update Cart UI
function updateCart() {
    document.getElementById('cartCount').textContent = cart.length;
    
    const cartContainer = document.getElementById('cartItems');
    if (cart.length === 0) {
        cartContainer.innerHTML = `<p style="text-align: center; color: #94a3b8; margin-top: 20px;">មិនទាន់មានទំនិញក្នុងកន្ត្រកទេ</p>`;
    } else {
        cartContainer.innerHTML = cart.map((item, index) => `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong><br>
                    <small style="color:#059669;">$${item.price.toFixed(2)}</small>
                </div>
                <i class="fa-solid fa-trash" style="color:#ef4444; cursor:pointer;" onclick="removeFromCart(${index})"></i>
            </div>
        `).join('');
    }

    const total = cart.reduce((sum, item) => sum + item.price, 0);
    document.getElementById('totalPrice').textContent = total.toFixed(2);
}

// Remove from Cart
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

// Filter Categories
function filterProducts(category) {
    document.querySelectorAll('.cat-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    if (category === 'all') {
        displayProducts(products);
    } else {
        displayProducts(products.filter(p => p.category === category));
    }
}

// Cart Panel Toggle
function toggleCart() {
    document.getElementById('cartPanel').classList.toggle('open');
}

// Checkout via Telegram
function checkout() {
    if (cart.length === 0) {
        alert("សូមជ្រើសរើសទំនិញយ៉ាងហោចណាស់ ១ ចូលកន្ត្រក!");
        return;
    }

    let message = "ជម្រាបសួរ! ខ្ញុំចង់កុម្ម៉ង់ទិញ៖\n\n";
    cart.forEach((item, i) => {
        message += `${i + 1}. ${item.name} - $${item.price.toFixed(2)}\n`;
    });

    const total = document.getElementById('totalPrice').textContent;
    message += `\n--------------------\nតម្លៃសរុប៖ $${total}`;

    const telegramUsername = "Rotha1_2";
    window.open(`https://t.me/${telegramUsername}?text=${encodeURIComponent(message)}`, '_blank');
}

// Initial Load
displayProducts(products);
