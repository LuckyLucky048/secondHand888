import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import { getFirestore, collection, getDocs } 
from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";

const app = initializeApp({
  apiKey: "AIzaSy...",
  authDomain: "mywebsiteproject-c2588.firebaseapp.com",
  projectId: "mywebsiteproject-c2588"
});
const db = getFirestore(app);

const table = document.getElementById("userTable");
const snap = await getDocs(collection(db,"users"));

snap.forEach(d=>{
  const u = d.data();
  table.innerHTML += `
    <tr>
      <td>${u.email}</td>
      <td>${u.role || "user"}</td>
    </tr>`;
});
