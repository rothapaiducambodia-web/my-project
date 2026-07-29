// Data Products (Laptop 20 គ្រឿង + ទំនិញផ្សេងៗ)
const products = [
    // --- Laptops (២០ គ្រឿង) ---
    { id: 101, name: "MSI Modern 15 (i5-1235U / 8GB / 512GB)", category: "laptop", price: 520.00, image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500" },
    { id: 102, name: "HP Pavilion 15 (i5-1335U / 16GB / 512GB)", category: "laptop", price: 599.00, image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=500" },
    { id: 103, name: "Lenovo IdeaPad Slim 3 (Ryzen 5 / 16GB)", category: "laptop", price: 549.00, image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=500" },
    { id: 104, name: "ASUS Vivobook 15 (i5-1240P / 16GB)", category: "laptop", price: 579.00, image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500" },
    { id: 105, name: "MSI GF63 Thin Gaming (i5 / RTX 3050)", category: "laptop", price: 680.00, image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500" },
    { id: 106, name: "HP Victus 15 Gaming (i5-13420H / RTX 2050)", category: "laptop", price: 699.00, image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=500" },
    { id: 107, name: "Lenovo ThinkBook 14 Gen 6 (i5 / 16GB)", category: "laptop", price: 650.00, image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500" },
    { id: 108, name: "ASUS TUF Gaming F15 (i5-12500H / RTX 3050)", category: "laptop", price: 749.00, image: "https://images.unsplash.com/photo-1629429408209-1f912961dbd8?w=500" },
    { id: 109, name: "MSI Cyborg 15 (i7-12650H / RTX 4050)", category: "laptop", price: 899.00, image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500" },
    { id: 110, name: "HP Envy x360 Touch (i7-1355U / 16GB)", category: "laptop", price: 850.00, image: "https://images.unsplash.com/photo-1544731612-de7f96afe55f?w=500" },
    { id: 111, name: "Lenovo LOQ 15 Gaming (i5-13420H / RTX 4050)", category: "laptop", price: 820.00, image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500" },
    { id: 112, name: "ASUS Zenbook 14 OLED (Ryzen 7 / 16GB)", category: "laptop", price: 920.00, image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500" },
    { id: 113, name: "MSI Katana 15 (i7-13620H / RTX 4060)", category: "laptop", price: 1090.00, image: "https://images.unsplash.com/photo-1629429408209-1f912961dbd8?w=500" },
    { id: 114, name: "HP OMEN 16 Gaming (i7 / RTX 4060)", category: "laptop", price: 1250.00, image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=500" },
    { id: 115, name: "Lenovo Legion Slim 5 (Ryzen 7 / RTX 4060)", category: "laptop", price: 1190.00, image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500" },
    { id: 116, name: "ASUS ROG Strix G16 (i7-13650HX / RTX 4050)", category: "laptop", price: 1280.00, image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500" },
    { id: 117, name: "MSI Pulse 15 (i7-13700H / RTX 4070)", category: "laptop", price: 1399.00, image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500" },
    { id: 118, name: "HP Spectre x360 Convertible (i7 / 16GB)", category: "laptop", price: 1350.00, image: "https://images.unsplash.com/photo-1544731612-de7f96afe55f?w=500" },
    { id: 119, name: "Lenovo ThinkPad X1 Carbon Gen 10 (i7)", category: "laptop", price: 1450.00, image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=500" },
    { id: 120, name: "ASUS ROG Zephyrus G14 (Ryzen 9 / RTX 4060)", category: "laptop", price: 1499.00, image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500" },

    // --- ទំនិញដើម ---
    { id: 1, name: "ស្បែកជើង Sneaker Nike", category: "shoes", price: 45.00, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500" },
    { id: 2, name: "អាវយឺតដៃខ្លី (T-Shirt)", category: "clothes", price: 12.50, image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=500" },
    { id: 3, name: "ស្បែកជើងរត់ Adidas", category: "shoes", price: 55.00, image: "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?w=500" },
    { id: 4, name: "ខោជើងវែង Jeans", category: "clothes", price: 25.00, image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500" }
];

let cart = [];

// Bangoah Products Container
function renderProducts(items) {
    const grid = document.getElementById('productContainer') || document.getElementById('productGrid');
    if(!grid) return;
    
    grid.innerHTML = items.map(p => `
        <div class="product-card">
            <img src="${p.image}" alt="${p.name}">
            <h3>${p.name}</h3>
            <div class="price">$${p.price.toFixed(2)}</div>
            <button class="add-btn" onclick="addToCart(${p.id})">ដាក់ចូលកន្ត្រក</button>
        </div>
    `).join('');
}

// Search Filter
document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            const filtered = products.filter(p => p.name.toLowerCase().includes(query));
            renderProducts(filtered);
        });
    }
});

// Category Filter
function filterProducts(category, btnElement) {
    // Active class toggle
    if (btnElement) {
        document.querySelectorAll('.cat-btn').forEach(btn => btn.classList.remove('active'));
        btnElement.classList.add('active');
    }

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
    if (product) {
        cart.push(product);
        updateCart();
    }
}

// Update Cart UI
function updateCart() {
    const cartCount = document.getElementById('cartCount');
    if (cartCount) cartCount.textContent = cart.length;

    const cartContainer = document.getElementById('cartItems');
    if (cartContainer) {
        if (cart.length === 0) {
            cartContainer.innerHTML = `<p style="text-align: center; color: #94a3b8; margin-top: 20px;">មិនទាន់មានទំនិញក្នុងកន្ត្រកទេ</p>`;
        } else {
            cartContainer.innerHTML = cart.map((item, index) => `
                <div class="cart-item">
                    <div>
                        <strong>${item.name}</strong><br>
                        <small style="color:#059669; font-weight:bold;">$${item.price.toFixed(2)}</small>
                    </div>
                    <i class="fa-solid fa-trash" style="color:#ef4444; cursor:pointer;" onclick="removeFromCart(${index})"></i>
                </div>
            `).join('');
        }
    }

    const total = cart.reduce((sum, item) => sum + item.price, 0);
    const totalPriceEl = document.getElementById('totalPrice');
    if (totalPriceEl) totalPriceEl.textContent = total.toFixed(2);
}

// Remove from Cart
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

// Toggle Cart Panel
function toggleCart() {
    const cartPanel = document.getElementById('cartPanel');
    if (cartPanel) {
        cartPanel.classList.toggle('open');
    }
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

    const total = cart.reduce((sum, item) => sum + item.price, 0);
    message += `\n--------------------\nតម្លៃសរុប៖ $${total.toFixed(2)}`;

    const telegramUsername = "Rotha1_2";
    window.open(`https://t.me/${telegramUsername}?text=${encodeURIComponent(message)}`, '_blank');
}

// Initial Load
renderProducts(products);