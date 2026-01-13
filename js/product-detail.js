import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js";
import { getFirestore, doc, getDoc } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";

// 1. ตั้งค่า Firebase
const firebaseConfig = {
    apiKey: "AIzaSyAWcW063OUrOy2i-y3vs1AU35zo22vGmFI",
    authDomain: "mywebsiteproject-c2588.firebaseapp.com",
    projectId: "mywebsiteproject-c2588",
    storageBucket: "mywebsiteproject-c2588.firebasestorage.app",
    messagingSenderId: "300365281114",
    appId: "1:300365281114:web:af9d47f888e5756a51a563"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// 2. ดึง ID สินค้าจาก URL
const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

// 3. ดึงข้อมูลจาก Firestore
async function loadProduct() {
    if (!productId) return;
    const docRef = doc(db, "products", productId);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
        const data = docSnap.data();
        document.getElementById("name").textContent = data.name;
        document.getElementById("price").textContent = `฿${data.price}`;
        document.getElementById("description").textContent = data.description;
        document.getElementById("image").src = data.image; // URL Google Drive
        console.log("Image URL:", data.image);
    } else {
        alert("ไม่พบข้อมูลสินค้า");
    }
}

loadProduct();
