import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import { getFirestore, doc, getDoc } 
from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCbaXv73cFapKP3T8IgUV5L4y-iFi_LHNw",
  authDomain: "my-website-project-dad5a.firebaseapp.com",
  projectId: "my-website-project-dad5a",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const statusEl = document.getElementById("status");

// อ่าน orderId จาก URL
const params = new URLSearchParams(window.location.search);
const orderId = params.get("id");

// ดึงข้อมูล order
const orderRef = doc(db, "orders", orderId);
const snap = await getDoc(orderRef);

if (!snap.exists()) {
  alert("ไม่พบคำสั่งซื้อ");
  throw new Error("Order not found");
}

const data = snap.data();

// แสดงข้อมูลผู้รับ
document.getElementById("receiver").innerText = data.customer.name;
document.getElementById("address").innerText = data.customer.address;
document.getElementById("email").innerText = data.customer.email;

// แสดงสถานะ
document.getElementById("status").innerText =
  data.status === "paid" ? "รอจัดส่ง" : "จัดส่งแล้ว";

// แสดงสินค้า (ของคุณมีสินค้าเดียว)
const items = document.getElementById("items");
items.innerHTML = `
  <li>${data.productName} (${data.price} บาท)</li>
`;
