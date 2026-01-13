import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import {getAuth,createUserWithEmailAndPassword,onAuthStateChanged,signOut,signInWithEmailAndPassword,} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";
import {getFirestore} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js"
  const firebaseConfig = {
    apiKey: "AIzaSyAWcW063OUrOy2i-y3vs1AU35zo22vGmFI",
    authDomain: "mywebsiteproject-c2588.firebaseapp.com",
    projectId: "mywebsiteproject-c2588",
    storageBucket: "mywebsiteproject-c2588.firebasestorage.app",
    messagingSenderId: "300365281114",
    appId: "1:300365281114:web:af9d47f888e5756a51a563",
    measurementId: "G-S0HFFYRJN2"
  };


const app = initializeApp(firebaseConfig);
const auth = getAuth(app)
const firestore = getFirestore(app)

const form = document.getElementById("registerForm")
const formarea = document.getElementById("form-area")
const profile = document.getElementById("profile")
const welcome = document.getElementById("welcome")
const logout=document.getElementById("logout")
const loginForm = document.getElementById("loginForm")
form.addEventListener("submit",(e)=>{
    e.preventDefault()
    const email = form.email.value
    const password= form.password.value
    createUserWithEmailAndPassword(auth,email,password)
    .then((result)=>{
        alert("สร้างบัญชีเรีบยร้อย")
    }).catch((error)=>{
        alert(error.message)
    })
})

onAuthStateChanged(auth,(user)=>{
    if(user){
        profile.style.display="block"
        formarea.style.display="none"
        welcome.innerText=`ยินดีต้อนรับ ${user.email}`
    }else{
        profile.style.display="none"
        formarea.style.display="block"
    }
})

logout.addEventListener("click",(e)=>{
    signOut(auth).then(()=>{
        alert("ออกจากระบบเรียบร้อย")
    }).catch((error)=>{
        alert(error.message)
    })
})

loginForm.addEventListener("submit",(e)=>{
    e.preventDefault()
    const email = loginForm.email.value
    const password = loginForm.password.value
    signInWithEmailAndPassword(auth,email,password)
    .then((resulu)=>{
        alert("ลงชื่อเข้าใช้เรียบร้อย")
    }).catch((error)=>{
        alert(error.message)
    })
})

document.getElementById("goHome").addEventListener("click",()=>{
    window.location.href = "index.html";
})

