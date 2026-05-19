// مصفوفة تخزين عناصر السلة
let cart = [];

// دالة فتح وإغلاق سلة المشتريات الجانبية
function toggleCart() {
    const sideCart = document.getElementById('sideCart');
    sideCart.classList.toggle('open');
}

// دالة إضافة المنتجات للسلة وحساب الأعداد والمجموع تلقائياً
function addToCart(productName, price) {
    // إضافة المنتج للمصفوفة
    cart.push({ name: productName, price: price });
    
    // تحديث البادج بالأعلى
    document.getElementById('cartBadge').innerText = cart.length;
    
    // إعادة بناء وتحديث واجهة السلة
    updateCartUI();
}

function updateCartUI() {
    const listContainer = document.getElementById('cartItemsList');
    const totalContainer = document.getElementById('cartTotal');
    
    if (cart.length === 0) {
        listContainer.innerHTML = '<p class="empty-msg">السلة فارغة حالياً.</p>';
        totalContainer.innerText = '$0';
        return;
    }
    
    let itemsHTML = '';
    let total = 0;
    
    cart.forEach((item) => {
        itemsHTML += `
            <div class="cart-item-row">
                <span>${item.name}</span>
                <strong>$${item.price}</strong>
            </div>
        `;
        total += item.price;
    });
    
    listContainer.innerHTML = itemsHTML;
    totalContainer.innerText = `$${total}`;
}