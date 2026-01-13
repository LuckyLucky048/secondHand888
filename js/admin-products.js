import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import { getFirestore, collection, getDocs, deleteDoc, doc } 
from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";

const app = initializeApp({
  apiKey: "AIzaSy...",
  authDomain: "mywebsiteproject-c2588.firebaseapp.com",
  projectId: "mywebsiteproject-c2588"
});
const db = getFirestore(app);

const table = document.getElementById("productTable");
const snap = await getDocs(collection(db,"products"));

snap.forEach(d=>{
  const p = d.data();
  table.innerHTML += `
    <tr>
      <td>${p.name}</td>
      <td>${p.price}</td>
      <td>${p.stock}</td>
      <td>
        <button onclick="deleteProduct('${d.id}')">ลบ</button>
      </td>
    </tr>`;
});

window.deleteProduct = async (id)=>{
  if(confirm("ลบสินค้านี้?")){
    await deleteDoc(doc(db,"products",id));
    location.reload();
  }
}
