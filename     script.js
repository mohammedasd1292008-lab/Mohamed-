// شاشة التحميل
window.addEventListener("load", () => {
    const loading = document.querySelector(".loading");
    if (loading) {
        setTimeout(() => {
            loading.style.opacity = "0";
            loading.style.visibility = "hidden";
        }, 800);
    }
});

// =======================
// العداد التنازلي
// =======================

const weddingDate = new Date(2026, 7, 13, 20, 0, 0).getTime();

function updateCountdown() {

    const now = Date.now();

    const distance = weddingDate - now;

    if (distance <= 0) {

        document.getElementById("countdown").innerHTML =
        "<h2>🎉 لقد حان موعد الزفاف 🎉</h2>";

        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (distance % (1000 * 60)) / 1000
    );

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;

}

updateCountdown();

setInterval(updateCountdown,1000);

// =======================
// واتساب
// =======================

function sendWhatsApp(){

    const guest =
    document.getElementById("guestName").value.trim();

    if(guest===""){

        alert("اكتب اسمك أولاً");

        return;
    }

    // ضع رقمك هنا
    const phone="20‭0114 5657892‬";

    const msg=
`السلام عليكم

أؤكد حضوري لحفل زفاف

نعمان & بسنت

الاسم:
${guest}`;

    window.open(
`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`,
"_blank"
    );

}