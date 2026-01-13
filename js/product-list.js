import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js";
import { getFirestore, collection, getDocs } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";

// 🔥 Firebase config
const firebaseConfig = {
    apiKey: "AIzaSyAWcW063OUrOy2i-y3vs1AU35zo22vGmFI",
    authDomain: "mywebsiteproject-c2588.firebaseapp.com",
    projectId: "mywebsiteproject-c2588",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const productList = document.getElementById("productList");

// เก็บสินค้าทั้งหมด
let allProducts = [];

// 🔥 ดึงสินค้า
async function loadProducts() {
    const querySnapshot = await getDocs(collection(db, "products"));
    allProducts = querySnapshot.docs.map(doc => {
        const data = doc.data();
        return {
            id: doc.id,
            name: data.name,
            name_lower: data.name.toLowerCase(), // สร้าง key สำหรับค้นหา
            price: data.price,
            image: data.image,
        };
    });

    displayProducts(allProducts);
}

// แสดงสินค้า
function displayProducts(products) {
    productList.innerHTML = '';

    if (products.length === 0) {
        productList.innerHTML = "<p>ไม่พบสินค้า</p>";
        return;
    }

    products.forEach(data => {
        productList.innerHTML += `
        <div class="product-card" onclick="goDetail('${data.id}')">
            <img src="${data.image}" width="100%">
            <h3>${data.name}</h3>
            <p>฿${data.price}</p>
        </div>`;
    });
}

// ค้นหาสินค้า
window.searchProduct = function() {
    const keyword = document.getElementById("searchInput").value.toLowerCase();
    const filtered = allProducts.filter(p => p.name_lower.includes(keyword));
    displayProducts(filtered);
}

// 👉 ไปหน้ารายละเอียด
window.goDetail = function(id) {
    window.location.href = `product-detail.html?id=${id}`;
}

// โหลดสินค้าทันที
loadProducts();
