import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";
import { getFirestore, collection, query, where, getDocs } 
from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCbaXv73cFapKP3T8IgUV5L4y-iFi_LHNw",
  authDomain: "my-website-project-dad5a.firebaseapp.com",
  projectId: "my-website-project-dad5a",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const table = document.getElementById("orderTable");

onAuthStateChanged(auth, async (user) => {
  if (!user) {
    alert("กรุณาเข้าสู่ระบบก่อนดูประวัติการสั่งซื้อ");
    window.location.href = "authentication.html";
    return;
  }

  const q = query(
    collection(db, "orders"),
    where("userId", "==", user.uid)
  );

  const snapshot = await getDocs(q);

  if (snapshot.empty) {
    table.innerHTML = `
      <tr>
        <td colspan="4">ยังไม่มีประวัติการสั่งซื้อ</td>
      </tr>
    `;
    return;
  }

  snapshot.forEach(doc => {
    const data = doc.data();
    const statusText = data.status === "paid" ? "รอจัดส่ง" : "จัดส่งแล้ว";
    const statusClass = data.status === "paid" ? "pending" : "shipped";

    table.innerHTML += `
      <tr>
        <td>${doc.id}</td>
        <td>${data.createdAt?.toDate().toLocaleDateString()}</td>
        <td><span class="status ${statusClass}">${statusText}</span></td>
        <td>
          <a class="btn-detail" href="order-detail.html?id=${doc.id}">
            ดูรายละเอียด
          </a>
        </td>
      </tr>
    `;
  });
});
