// =========================
// تحميل البيانات
// =========================
let products = JSON.parse(localStorage.getItem("products")) || [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// =========================
// عرض المنتجات
// =========================
function displayProducts() {

    const container = document.getElementById("products-container");
    if (!container) return;

    container.innerHTML = "";

    products.forEach((product, index) => {
        container.innerHTML += `
            <div class="product">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>${product.price} $</p>
                <button onclick="addToCart(${index})">أضف إلى السلة</button>
            </div>
        `;
    });
}

// =========================
// السلة
// =========================
function displayCart() {

    const cartContainer = document.getElementById("cart-items");
    if (!cartContainer) return;

    const subtotalElement = document.getElementById("subtotal");
    const taxElement = document.getElementById("tax");
    const finalTotalElement = document.getElementById("final-total");
    const emptyMessage = document.getElementById("empty-cart-message");

    cartContainer.innerHTML = "";

    if (cart.length === 0) {
        emptyMessage.style.display = "block";
        subtotalElement.textContent = "0";
        taxElement.textContent = "0";
        finalTotalElement.textContent = "0";
        return;
    } else {
        emptyMessage.style.display = "none";
    }

    let subtotal = 0;

    cart.forEach((item, index) => {

        subtotal += item.price * item.quantity;

        cartContainer.innerHTML += `
            <div class="cart-item">
                <img src="${item.image}" class="cart-image">

                <div class="cart-info">
                    <h4>${item.name}</h4>
                    <p>${item.price} $</p>
                </div>

                <div class="cart-quantity">
                    <button onclick="decreaseQuantity(${index})">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="increaseQuantity(${index})">+</button>
                </div>

                <div class="cart-total">
                    ${item.price * item.quantity} $
                </div>

                <button class="remove-btn" onclick="removeFromCart(${index})">
                    حذف
                </button>
            </div>
        `;
    });

    let tax = subtotal * 0.15;
    let shipping = 10;
    let finalTotal = subtotal + tax + shipping;

    subtotalElement.textContent = subtotal.toFixed(2);
    taxElement.textContent = tax.toFixed(2);
    finalTotalElement.textContent = finalTotal.toFixed(2);
}

// =========================
// عمليات السلة
// =========================
function addToCart(index) {

    const product = products[index];
    const existing = cart.find(item => item.name === product.name);

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    alert("تمت إضافة المنتج إلى السلة ✅");
}

function increaseQuantity(index) {
    cart[index].quantity += 1;
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
    updateCartCount();
}

function decreaseQuantity(index) {
    cart[index].quantity -= 1;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
    updateCartCount();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
    updateCartCount();
}

function clearCart() {

    if (!confirm("هل تريد مسح جميع المنتجات من السلة؟")) return;

    cart = [];
    localStorage.removeItem("cart");
    displayCart();
    updateCartCount();
}

// =========================
// عداد السلة
// =========================
function updateCartCount() {

    const countElement = document.getElementById("cart-count");
    if (!countElement) return;

    let totalQuantity = 0;

    cart.forEach(item => {
        totalQuantity += item.quantity;
    });

    countElement.textContent = totalQuantity;
}

// =========================
// Navbar
// =========================
function updateNavbar() {

    const userArea = document.getElementById("user-area");
    if (!userArea) return;

    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    if (!currentUser) {
        userArea.innerHTML = `<a href="login.html">تسجيل الدخول</a>`;
    } else if (currentUser.role === "admin") {
        userArea.innerHTML = `
            <a href="admin.html">لوحة التحكم</a>
            <a href="#" onclick="logout()">تسجيل خروج</a>
        `;
    } else {
        userArea.innerHTML = `
            <a href="profile.html">حسابي</a>
            <a href="#" onclick="logout()">تسجيل خروج</a>
        `;
    }
}

function logout() {
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
}

// =========================
// تشغيل عند التحميل
// =========================
document.addEventListener("DOMContentLoaded", function () {

    displayProducts();
    displayCart();
    updateCartCount();
    updateNavbar();

});