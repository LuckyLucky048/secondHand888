import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js";
import { getFirestore, collection, getDocs } 
from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";
import { getAuth, onAuthStateChanged } 
from "https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js";

/* 🔥 Firebase Config (ใช้ของคุณเอง) */
const firebaseConfig = {
  apiKey: "AIzaSyCbaXv73cFapKP3T8IgUV5L4y-iFi_LHNw",
  authDomain: "my-website-project-dad5a.firebaseapp.com",
  projectId: "my-website-project-dad5a",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth();

/* ================= Popup เดิม ================= */
function showLoginPopup() {
  document.getElementById("loginPopup").classList.remove("hidden");
}

/* ================= โหลด + สุ่มสินค้า ================= */
const container = document.getElementById("randomProducts");

async function loadRandomProducts() {
  const snapshot = await getDocs(collection(db, "products"));

  let products = [];
  snapshot.forEach(doc => {
    products.push({ id: doc.id, ...doc.data() });
  });

  products.sort(() => 0.5 - Math.random());
  const random3 = products.slice(0, 3);

  container.innerHTML = "";

  random3.forEach(p => {
    container.innerHTML += `
      <div class="col-md-4 mb-4">
        <div class="card h-100 shadow-sm product-card"
             data-id="${p.id}"
             style="cursor:pointer">
          <img src="${p.image}" class="card-img-top"
               style="height:220px; object-fit:cover;">
          <div class="card-body">
            <h5 class="card-title">${p.name}</h5>
            <p class="text-danger font-weight-bold">฿${p.price}</p>
          </div>
        </div>
      </div>
    `;
  });
}

/* ================= คลิก Card ================= */
document.addEventListener("click", (e) => {
  const card = e.target.closest(".product-card");
  if (!card) return;

  const productId = card.dataset.id;

  onAuthStateChanged(auth, (user) => {
    if (user) {
      window.location.href = `product-detail.html?id=${productId}`;
    } else {
      showLoginPopup();
    }
  });
});

loadRandomProducts();
