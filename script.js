
// Sample Products Data
const products = [
    { id: 1, name: "ស្បែកជើង Sneaker Nike", category: "shoes", price: 45.00, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400" },
    { id: 2, name: "អាវយឺតដៃខ្លី (T-Shirt)", category: "clothes", price: 12.50, image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=400" },
    { id: 3, name: "ស្បែកជើងរត់ Adidas", category: "shoes", price: 55.00, image: "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?w=400" },
    { id: 4, name: "ខោជើងវែង Jeans", category: "clothes", price: 25.00, image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400" },
];

let cart = [];

// Display Products
function renderProducts(items) {
    const grid = document.getElementById('productGrid');
    grid.innerHTML = items.map(p => `
        <div class="product-card">
            <img src="${p.image}" alt="${p.name}">
            <h3>${p.name}</h3>
            <div class="price">$${p.price.toFixed(2)}</div>
            <button class="add-btn" onclick="addToCart(${p.id})">ដាក់ចូលកន្ត្រក</button>
        </div>
    `).join('');
}

// Initial Render
renderProducts(products);

// Filter Products
function filterProducts(category) {
    document.querySelectorAll('.cat-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    if (category === 'all') {
        renderProducts(products);
    } else {
        const filtered = products.filter(p => p.category === category);
        renderProducts(filtered);
    }
}

// Add to Cart
function addToCart(id) {
    const product = products.find(p => p.id === id);
    cart.push(product);
    updateCart();
}

// Update CartUI & Total
function updateCart() {
    document.getElementById('cartCount').textContent = cart.length;
    
    const cartItems = document.getElementById('cartItems');
    cartItems.innerHTML = cart.map((item, index) => `
        <div class="cart-item">
            <div>
                <strong>${item.name}</strong><br>
                <small>$${item.price.toFixed(2)}</small>
            </div>
            <button onclick="removeFromCart(${index})" style="color:red; border:none; background:none; cursor:pointer;">លុប</button>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + item.price, 0);
    document.getElementById('totalPrice').textContent = total.toFixed(2);
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

// Cart Drawer Toggle
function toggleCart() {
    document.getElementById('cartPanel').classList.toggle('open');
}

// Checkout via Telegram
function checkout() {
    if (cart.length === 0) {
        alert("សូមជ្រើសរើសទំនិញយ៉ាងហោចណាស់ ១ ចូលកន្ត្រក!");
        return;
    }
    
    let message = "ជម្រាបសួរ! ខ្ញុំចង់កុម្ម៉ង់ទិញ៖\n";
    cart.forEach((item, i) => {
        message += `${i + 1}. ${item.name} - $${item.price}\n`;
    });
    
    const total = document.getElementById('totalPrice').textContent;
    message += `\nតម្លៃសរុប៖ $${total}`;
    
​​​
// ដាក់ Telegram Username របស់អ្នកនៅទីនេះ (មិនបាច់ដាក់សញ្ញា @ ទេ)
    const telegramUsername = "Rotha1_2"; 
    window.open(`https://t.me/${telegramUsername}?text=${encodeURIComponent(message)}`, '_blank');


    // Cart Drawer Toggle
function toggleCart() {
    document.getElementById('cartPanel').classList.toggle('open');
}

// Checkout via Telegram
function checkout() {
    if (cart.length === 0) {
        alert("សូមជ្រើសរើសទំនិញយ៉ាងហោចណាស់ ១ ចូលកន្ត្រក!");
        return;
    }

    let message = "ជម្រាបសួរ! ខ្ញុំចង់កុម្ម៉ង់ទិញ៖\n";
    cart.forEach((item, i) => {
        message += `${i + 1}. ${item.name} - $${item.price}\n`;
    });

    const total = document.getElementById('totalPrice').textContent;
    message += `\nតម្លៃសរុប៖ $${total}`;

    // Telegram Username របស់អ្នក
    const telegramUsername = "Rotha1_2";
    window.open(`https://t.me/${telegramUsername}?text=${encodeURIComponent(message)}`, '_blank');
}
}
