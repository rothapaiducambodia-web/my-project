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
