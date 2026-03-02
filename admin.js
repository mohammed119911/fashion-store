let products = JSON.parse(localStorage.getItem("products")) || [];
let orders = JSON.parse(localStorage.getItem("orders")) || [];

/* =========================
   إضافة منتج
========================= */
function addProduct() {

    const nameInput = document.getElementById("product-name");
    const priceInput = document.getElementById("product-price");
    const imageInput = document.getElementById("product-image");
    const message = document.getElementById("admin-message");

    const name = nameInput.value.trim();
    const price = priceInput.value.trim();
    const imageFile = imageInput.files[0];

    if (!name || !price || !imageFile) {
        message.textContent = "يرجى ملء جميع الحقول";
        message.style.color = "red";
        return;
    }

    const reader = new FileReader();

    reader.onload = function (e) {

        const newProduct = {
            name: name,
            price: parseFloat(price),
            image: e.target.result
        };

        products.push(newProduct);
        localStorage.setItem("products", JSON.stringify(products));

        nameInput.value = "";
        priceInput.value = "";
        imageInput.value = "";

        message.textContent = "تم إضافة المنتج بنجاح";
        message.style.color = "green";

        displayAdminProducts();
        updateStats();
    };

    reader.readAsDataURL(imageFile);
}

/* =========================
   عرض المنتجات
========================= */
function displayAdminProducts() {

    const container = document.getElementById("admin-products-container");
    container.innerHTML = "";

    products.forEach((product, index) => {

        container.innerHTML += `
            <div class="product">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>${product.price} $</p>
                <button onclick="deleteProduct(${index})">حذف المنتج</button>
            </div>
        `;
    });
}

function deleteProduct(index) {

    if (!confirm("هل أنت متأكد من حذف المنتج؟")) return;

    products.splice(index, 1);
    localStorage.setItem("products", JSON.stringify(products));
    displayAdminProducts();
    updateStats();
}

/* =========================
   عرض الطلبات
========================= */
function displayOrders() {

    const container = document.getElementById("orders-container");
    container.innerHTML = "";

    if (orders.length === 0) {
        container.innerHTML = "<p style='text-align:center;'>لا توجد طلبات بعد.</p>";
        return;
    }

    orders.forEach((order, index) => {

        let itemsHTML = "";

        order.items.forEach(item => {
            itemsHTML += `
                <div style="margin:5px 0;">
                    ${item.name} × ${item.quantity}
                </div>
            `;
        });

        container.innerHTML += `
            <div style="background:white;padding:20px;margin:20px auto;width:85%;border-radius:12px;box-shadow:0 5px 15px rgba(0,0,0,0.05);">
                <p><strong>البريد:</strong> ${order.userEmail}</p>
                <p><strong>الاسم:</strong> ${order.customer.name}</p>
                <p><strong>الهاتف:</strong> ${order.customer.phone}</p>
                <p><strong>العنوان:</strong> ${order.customer.address}</p>
                <p><strong>التاريخ:</strong> ${order.date}</p>
                <hr style="margin:10px 0;">
                ${itemsHTML}
                <button onclick="deleteOrder(${index})" style="margin-top:10px;background:#ff4d4d;">
                    حذف الطلب
                </button>
            </div>
        `;
    });
}

function deleteOrder(index) {

    if (!confirm("هل تريد حذف الطلب؟")) return;

    orders.splice(index, 1);
    localStorage.setItem("orders", JSON.stringify(orders));
    displayOrders();
    updateStats();
}

/* =========================
   الإحصائيات
========================= */
function updateStats() {

    const products = JSON.parse(localStorage.getItem("products")) || [];
    const orders = JSON.parse(localStorage.getItem("orders")) || [];

    document.getElementById("products-count").textContent = products.length;
    document.getElementById("orders-count").textContent = orders.length;

    let total = 0;

    orders.forEach(order => {
        order.items.forEach(item => {
            total += item.price * item.quantity;
        });
    });

    document.getElementById("total-revenue").textContent = total;
}

/* =========================
   تشغيل عند التحميل
========================= */
document.addEventListener("DOMContentLoaded", function () {
    displayAdminProducts();
    displayOrders();
    updateStats();
});