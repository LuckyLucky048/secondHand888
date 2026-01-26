import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import { getFirestore, collection, getDocs, query, orderBy } 
from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCbaXv73cFapKP3T8IgUV5L4y-iFi_LHNw",
  authDomain: "my-website-project-dad5a.firebaseapp.com",
  projectId: "my-website-project-dad5a",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const tableBody = document.getElementById("orderTable");

// ดึง order ทั้งหมด (เรียงล่าสุดก่อน)
const q = query(collection(db, "orders"), orderBy("createdAt", "desc"));

const snapshot = await getDocs(q);

snapshot.forEach((docSnap) => {
  const data = docSnap.data();

  // แปลงเวลา Firestore
  const date = data.createdAt.toDate();
  const dateTime = date.toLocaleString("th-TH");

  tableBody.innerHTML += `
    <tr>
      <td>${docSnap.id}</td>
      <td>${data.customer.name}</td>
      <td>${data.customer.email}</td>
      <td>${dateTime}</td>
      <td>
        <a class="btn-view" href="admin-order-detail.html?id=${docSnap.id}">
          👁 ดูรายละเอียด
        </a>
      </td>
    </tr>
  `;
});
