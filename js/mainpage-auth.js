import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";
import { getFirestore, doc, getDoc } 
from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";

// 🔥 Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyCbaXv73cFapKP3T8IgUV5L4y-iFi_LHNw",
  authDomain: "my-website-project-dad5a.firebaseapp.com",
  projectId: "my-website-project-dad5a",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// DOM
const usernameDisplay = document.getElementById("usernameDisplay");
const loginPopup = document.getElementById("loginPopup");
const orderBtn = document.getElementById("orderHistoryBtn");
const adminBtn = document.getElementById("adminBtn");

let currentUser = null;

// 🔐 ตรวจสอบสถานะ login + role
onAuthStateChanged(auth, async (user) => {
  if (user) {
    currentUser = user;
    usernameDisplay.textContent = `ผู้ใช้: ${user.email}`;

    // แสดงปุ่มประวัติการสั่งซื้อ
    if (orderBtn) orderBtn.classList.remove("hidden");

    // 🔍 ตรวจ role admin
    const userSnap = await getDoc(doc(db, "users", user.uid));
    if (userSnap.exists() && userSnap.data().role === "admin") {
      if (adminBtn) adminBtn.classList.remove("hidden");
    } else {
      if (adminBtn) adminBtn.classList.add("hidden");
    }

  } else {
    currentUser = null;
    usernameDisplay.textContent = "ผู้ใช้: Guest";

    if (orderBtn) orderBtn.classList.add("hidden");
    if (adminBtn) adminBtn.classList.add("hidden");
  }
});

// 🚫 ป้องกันหน้า protected
function protectedLink(e) {
  if (!currentUser) {
    e.preventDefault();
    loginPopup.classList.remove("hidden");
  }
}

// ผูกลิงก์ที่ต้อง login
document.querySelectorAll('.nav-left a').forEach(link => {
  const href = link.getAttribute('href');
  if (href === 'mainState.html' || href === 'CommentPage.html') {
    link.addEventListener('click', protectedLink);
  }
});

// popup
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById('btnGoAuth')?.addEventListener('click', () => {
    window.location.href = "authentication.html";
  });

  document.getElementById('btnClosePopup')?.addEventListener('click', () => {
    loginPopup.classList.add("hidden");
  });
});
