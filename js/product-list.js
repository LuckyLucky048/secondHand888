import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js";
import { getFirestore, collection, getDocs } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";

// 🔥 Firebase config
const firebaseConfig = {
    apiKey: "AIzaSyCbaXv73cFapKP3T8IgUV5L4y-iFi_LHNw",
    authDomain: "my-website-project-dad5a.firebaseapp.com",
    projectId: "my-website-project-dad5a",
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
        <div class="col-lg-4 col-md-6 col-12 mb-4">
        <div class="product-card" onclick="goDetail('${data.id}')">
            <img src="${data.image}" width="100%">
            <h3>${data.name}</h3>
            <p>฿${data.price}</p>
        </div>
        </div>
        `;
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
