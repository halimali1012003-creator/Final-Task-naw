let cart = [];

// إضافة منتج للسلة
function addToCart(name, price) {
    cart.push({ name, price });
    updateCartUI();
    alert(`تمت إضافة "${name}" إلى سلة المشتريات!`);
}

// تحديث واجهة السلة والعداد
function updateCartUI() {
    document.getElementById('cart-count').innerText = cart.length;
    
    const cartItemsList = document.getElementById('cart-items');
    cartItemsList.innerHTML = '';
    
    let total = 0;
    cart.forEach((item, index) => {
        total += item.price;
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${item.name} - ${item.price} ج.م</span>
            <button onclick="removeItem(${index})" style="color:red; border:none; background:none; cursor:pointer;">حذف</button>
        `;
        cartItemsList.appendChild(li);
    });

    document.getElementById('cart-total').innerText = total;
}

// حذف منتج من السلة
function removeItem(index) {
    cart.splice(index, 1);
    updateCartUI();
}

// فتح وإغلاق نافذة السلة
function toggleCart() {
    const modal = document.getElementById('cart-modal');
    modal.style.display = (modal.style.display === 'flex') ? 'none' : 'flex';
}

// إتمام الطلب
function checkout() {
    if (cart.length === 0) {
        alert('سلة المشتريات فارغة!');
        return;
    }
    alert('شكراً لطلبك من Pink Bloom! 🌸 سيتم التواصل معك لتأكيد التوصيل.');
    cart = [];
    updateCartUI();
    toggleCart();
}

// نموذج تواصل معنا
function sendMessage(event) {
    event.preventDefault();
    alert('تم إرسال رسالتك بنجاح! فريق Pink Bloom سيتواصل معك قريباً 💌');
    event.target.reset();
}let cart = [];

// إضافة منتج للسلة
function addToCart(name, price) {
    cart.push({ name, price });
    updateCartUI();
    alert(`تمت إضافة "${name}" إلى سلة المشتريات!`);
}

// تحديث واجهة السلة والعداد
function updateCartUI() {
    document.getElementById('cart-count').innerText = cart.length;
    
    const cartItemsList = document.getElementById('cart-items');
    cartItemsList.innerHTML = '';
    
    let total = 0;
    cart.forEach((item, index) => {
        total += item.price;
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${item.name} - ${item.price} ج.م</span>
            <button onclick="removeItem(${index})" style="color:red; border:none; background:none; cursor:pointer;">حذف</button>
        `;
        cartItemsList.appendChild(li);
    });

    document.getElementById('cart-total').innerText = total;
}

// حذف منتج من السلة
function removeItem(index) {
    cart.splice(index, 1);
    updateCartUI();
}

// فتح وإغلاق نافذة السلة
function toggleCart() {
    const modal = document.getElementById('cart-modal');
    modal.style.display = (modal.style.display === 'flex') ? 'none' : 'flex';
}

// إتمام الطلب
function checkout() {
    if (cart.length === 0) {
        alert('سلة المشتريات فارغة!');
        return;
    }
    alert('شكراً لطلبك من Pink Bloom! 🌸 سيتم التواصل معك لتأكيد التوصيل.');
    cart = [];
    updateCartUI();
    toggleCart();
}

// نموذج تواصل معنا
function sendMessage(event) {
    event.preventDefault();
    alert('تم إرسال رسالتك بنجاح! فريق Pink Bloom سيتواصل معك قريباً 💌');
    event.target.reset();
}