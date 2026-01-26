import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js";
import { getFirestore, doc, getDoc } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";

// 1. ตั้งค่า Firebase
const firebaseConfig = {
    apiKey: "AIzaSyCbaXv73cFapKP3T8IgUV5L4y-iFi_LHNw",
    authDomain: "my-website-project-dad5a.firebaseapp.com",
    projectId: "my-website-project-dad5a",
    storageBucket: "my-website-project-dad5a.firebasestorage.app",
    messagingSenderId: "754722372910",
    appId: "1:754722372910:web:3b95c6447a311563388ebf",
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
