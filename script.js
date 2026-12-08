
// ANIMASI KARTU GACHA
const gachaCard = document.getElementById("gachaCard");

let isFlipped = false;

gachaCard.addEventListener("click", function () {
    isFlipped = !isFlipped;

    gachaCard.style.animation = "none";
    gachaCard.style.transform = isFlipped
        ? "rotateY(180deg)"
        : "rotateY(0deg)";
});

// EFEK GERAK KARTU MENGIKUTI MOUSE
gachaCard.addEventListener("mousemove", function (e) {
    if (isFlipped) return;

    const rect = gachaCard.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = (centerY - y) / 15;
    const rotateY = (x - centerX) / 15;

    gachaCard.style.animation = "none";
    gachaCard.style.transform =
        `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
});

// RESET KARTU
gachaCard.addEventListener("mouseleave", function () {
    if (isFlipped) return;

    gachaCard.style.transform = "";
    gachaCard.style.animation = "";
});

// MENU NAVIGASI MOBILE
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("show");
});

// TUTUP MENU SETELAH DIKLIK
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", function () {
        navLinks.classList.remove("show");
    });
});

// NAVIGASI AKTIF
const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", function () {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 130;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navItems.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});
