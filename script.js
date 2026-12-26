// ==========================================
// HERVOICEOURVOICE
// Navegação e animações
// ==========================================


// ==========================================
// 1. NAVEGAÇÃO MOBILE
// ==========================================

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

if (menuButton && navigation) {

    menuButton.addEventListener("click", () => {

        const isOpen = navigation.classList.toggle("active");

        menuButton.setAttribute("aria-expanded", String(isOpen));
        menuButton.textContent = isOpen ? "✕" : "☰";

    });

    document.querySelectorAll(".navigation a").forEach(link => {

        link.addEventListener("click", () => {

            navigation.classList.remove("active");
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.textContent = "☰";

        });

    });

}


// ==========================================
// 2. ANIMAÇÕES AO FAZER SCROLL
// ==========================================

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");
                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });

    document.querySelectorAll(".reveal").forEach(element => {
        observer.observe(element);
    });

} else {

    document.querySelectorAll(".reveal").forEach(element => {
        element.classList.add("visible");
    });

}


// ==========================================
// 3. INICIAR O SITE
// ==========================================

function startWebsite() {

    console.log("HerVoiceOurVoice is ready.");

}

if (document.readyState === "loading") {

    document.addEventListener("DOMContentLoaded", startWebsite);

} else {

    startWebsite();

}
