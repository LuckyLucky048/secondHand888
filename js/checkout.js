import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js";
import {
    getFirestore,
    collection,
    addDoc,
    serverTimestamp,
    doc,
    getDoc
} from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js";

/* Firebase */
const firebaseConfig = {
    apiKey: "AIzaSyCbaXv73cFapKP3T8IgUV5L4y-iFi_LHNw",
    authDomain: "my-website-project-dad5a.firebaseapp.com",
    projectId: "my-website-project-dad5a",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

/* 💰 กดจ่ายเงิน */
window.payNow = function () {
    const fields = ["name", "phone", "email", "address"];
    for (let f of fields) {
        if (!document.getElementById(f).value) {
            showPopup("ข้อมูลไม่ครบ", "กรุณากรอกข้อมูลให้ครบ", "error");
            return;
        }
    }
    document.getElementById("qrPopup").style.display = "flex";
};

/* ✅ ยืนยันชำระเงิน */
window.confirmPayment = async function () {
    const user = auth.currentUser;
    if (!user) {
        showPopup("ยังไม่ได้เข้าสู่ระบบ", "กรุณาเข้าสู่ระบบก่อนสั่งซื้อ", "error");
        return;
    }

    try {
        const productRef = doc(db, "products", productId);
        const productSnap = await getDoc(productRef);

        if (!productSnap.exists()) {
            showPopup("ไม่พบสินค้า", "สินค้านี้ไม่มีอยู่ในระบบ", "error");
            return;
        }

        const product = productSnap.data();

        const customer = {
            name: document.getElementById("name").value,
            phone: document.getElementById("phone").value,
            email: document.getElementById("email").value,
            address: document.getElementById("address").value
        };

        // 🔄 อ่านรอบการขายปัจจุบัน
const settingSnap = await getDoc(doc(db, "settings", "sales"));
const currentCycle = settingSnap.exists()
  ? settingSnap.data().currentCycle
  : "default";

// ➕ สร้าง order พร้อม cycle
await addDoc(collection(db, "orders"), {
  userId: user.uid,
  productId: productId,
  productName: product.name,
  price: Number(product.price),
  customer: customer,
  status: "paid",
  createdAt: serverTimestamp(),
  cycle: currentCycle
});

        await sendToDiscord(product, customer);

        showPopup("สำเร็จ", "🎉 สั่งซื้อเรียบร้อยแล้ว", "success");

        setTimeout(() => {
            window.location.href = "success.html";
        }, 1500);

    } catch (err) {
        console.error(err);
        showPopup("เกิดข้อผิดพลาด", "ไม่สามารถทำรายการได้", "error");
    }
};

/* 📣 Discord Webhook */
async function sendToDiscord(product, customer) {
    await fetch(
        "https://discord.com/api/webhooks/1451909018963673225/ogK_aSvGbITo6wdPJpu57is64KZgIWVJPXfqZTjqYb8-NKdG3nhljHRy_AowVDKAT22E",
        {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                embeds: [
                    {
                        title: "🛒 มีคำสั่งซื้อใหม่",
                        color: 3066993,
                        fields: [
                            { name: "📦 สินค้า", value: product.name, inline: true },
                            { name: "💰 ราคา", value: `${product.price} บาท`, inline: true },
                            { name: "👤 ชื่อลูกค้า", value: customer.name },
                            { name: "📞 เบอร์โทร", value: customer.phone, inline: true },
                            { name: "📧 อีเมล", value: customer.email, inline: true },
                            { name: "🏠 ที่อยู่", value: customer.address }
                        ],
                        footer: { text: "Firestore Order Notification" },
                        timestamp: new Date().toISOString()
                    }
                ]
            })
        }
    );
}

let focusElement = null;

window.showPopup = function (title, message, type = "info", focusId = null) {
    const popup = document.getElementById("popup");
    const icon = document.getElementById("popup-icon");

    focusElement = focusId ? document.getElementById(focusId) : null;

    if (type === "success") {
        icon.textContent = "✅";
        icon.style.color = "#4CAF50";
    } else if (type === "error") {
        icon.textContent = "❌";
        icon.style.color = "#f44336";
    } else {
        icon.textContent = "ℹ️";
        icon.style.color = "#2196F3";
    }

    document.getElementById("popup-title").textContent = title;
    document.getElementById("popup-message").textContent = message;

    popup.style.display = "flex";
};

window.closePopup = function () {
    const popup = document.getElementById("popup");
    popup.style.display = "none";

    // 🔁 โฟกัสกลับช่องกรอก
    if (focusElement) {
        setTimeout(() => focusElement.focus(), 50);
        focusElement = null;
    }
};