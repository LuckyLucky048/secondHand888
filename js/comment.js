import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";

// Firebase config
const firebaseConfig = {
    apiKey: "AIzaSyCbaXv73cFapKP3T8IgUV5L4y-iFi_LHNw",
    authDomain: "my-website-project-dad5a.firebaseapp.com",
    projectId: "my-website-project-dad5a",
};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// เก็บ email ของผู้ใช้
let currentUserEmail = "Guest";
onAuthStateChanged(auth, (user) => {
    if (user) currentUserEmail = user.email;
});

// รอ DOM โหลดก่อนผูก event listener
document.addEventListener("DOMContentLoaded", () => {
    const commentInput = document.getElementById("comment");
    const btnClear = document.getElementById("btnClear");
    const btnSend = document.getElementById("btnSend");

    // เคลียร์ข้อความ
    btnClear.addEventListener("click", () => commentInput.value = "");

    // ส่ง comment
    btnSend.addEventListener("click", async () => {
        const commentText = commentInput.value.trim();
        if (!commentText) {
            alert("⚠️ กรุณาพิมพ์ความคิดเห็นก่อนส่ง");
            return;
        }

        const webhookURL = "https://discord.com/api/webhooks/1450884430305689811/tUGVHQRg_q9jYkkdM6hBezyGegDtcWOO5WBLOWseXGKah0XbP5SqhhvIM6egxaqdbxLo"; // ใส่ URL ของคุณ
        const payload = {
            embeds: [
                {
                    title: "💬 คอมเมนต์ใหม่จากผู้ใช้",
                    description: commentText,
                    color: 0x00ff00,
                    fields: [
                        { name: "ผู้ส่ง", value: currentUserEmail, inline: true },
                        { name: "เวลา", value: new Date().toLocaleString(), inline: true }
                    ],
                    timestamp: new Date().toISOString()
                }
            ]
        };

        try {
            const res = await fetch(webhookURL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            if (res.ok) {
                alert("✅ ส่งความคิดเห็นเรียบร้อยแล้ว");
                commentInput.value = "";
            } else {
                alert("❌ เกิดข้อผิดพลาดในการส่งความคิดเห็น");
                console.error(await res.text());
            }
        } catch (err) {
            alert("❌ เกิดข้อผิดพลาดในการส่งความคิดเห็น");
            console.error(err);
        }
    });
});
