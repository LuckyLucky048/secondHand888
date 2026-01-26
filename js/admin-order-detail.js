import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";
import { getFirestore, doc, getDoc, updateDoc, deleteDoc } 
from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCbaXv73cFapKP3T8IgUV5L4y-iFi_LHNw",
  authDomain: "my-website-project-dad5a.firebaseapp.com",
  projectId: "my-website-project-dad5a",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const orderId = new URLSearchParams(window.location.search).get("id");
const orderBox = document.getElementById("orderDetail");
const deleteBtn = document.getElementById("deleteOrderBtn");

onAuthStateChanged(auth, async (user) => {
  if (!user) return location.href = "index.html";

  // 🔐 ตรวจสอบ admin
  const userSnap = await getDoc(doc(db, "users", user.uid));
  if (!userSnap.exists() || userSnap.data().role !== "admin") {
    alert("คุณไม่มีสิทธิ์เข้าหน้านี้");
    return location.href = "index.html";
  }

  loadOrder();
});

async function loadOrder() {
  const snap = await getDoc(doc(db, "orders", orderId));
  const data = snap.data();

  const date = data.createdAt.toDate().toLocaleString("th-TH");

  orderBox.innerHTML = `
    <p><b>Order ID:</b> ${orderId}</p>
    <p><b>ผู้สั่ง:</b> ${data.customer.name}</p>
    <p><b>อีเมล:</b> ${data.customer.email}</p>
    <p><b>ที่อยู่:</b> ${data.customer.address}</p>
    <p><b>วันที่:</b> ${date}</p>
    <p><b>สถานะ:</b> ${data.status}</p>
    <p><b>เลขพัสดุ:</b> ${data.tracking || "-"}</p>
  `;

  document.getElementById("trackingInput").value = data.tracking || "";
  document.getElementById("statusSelect").value = data.status;
}

document.getElementById("saveBtn").addEventListener("click", async () => {
  await updateDoc(doc(db, "orders", orderId), {
    tracking: trackingInput.value,
    status: statusSelect.value
  });

  alert("อัปเดตเรียบร้อย");
  loadOrder();
});

deleteBtn.addEventListener("click", async () => {
  const ok = confirm("❗ คุณแน่ใจหรือไม่ว่าต้องการลบคำสั่งซื้อนี้?");
  if (!ok) return;

  try {
    await deleteDoc(doc(db, "orders", orderId));
    alert("ลบคำสั่งซื้อเรียบร้อยแล้ว");
    window.location.href = "admin-orders.html";
  } catch (err) {
    console.error(err);
    alert("เกิดข้อผิดพลาดในการลบ");
  }
});