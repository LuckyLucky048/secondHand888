import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import {getAuth,createUserWithEmailAndPassword,onAuthStateChanged,signOut,signInWithEmailAndPassword,} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";
import {getFirestore} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js"
  const firebaseConfig = {
    apiKey: "AIzaSyCbaXv73cFapKP3T8IgUV5L4y-iFi_LHNw",
    authDomain: "my-website-project-dad5a.firebaseapp.com",
    projectId: "my-website-project-dad5a",
    storageBucket: "my-website-project-dad5a.firebasestorage.app",
    messagingSenderId: "754722372910",
    appId: "1:754722372910:web:3b95c6447a311563388ebf",
    measurementId: "G-JJG1N154XF"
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

