document.addEventListener("DOMContentLoaded", function () {

    /* ========================= */
    /* MENU MOBILE */
    /* ========================= */

    const mobileMenu = document.getElementById("mobile-menu");
    const navLinks = document.querySelector(".nav-links");

    mobileMenu.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });

    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
        });
    });

    /* ========================= */
    /* HEADER SCROLL EFFECT */
    /* ========================= */

    window.addEventListener("scroll", () => {
        const header = document.querySelector("header");

        if (window.scrollY > 80) {
            header.style.background = "rgba(15,23,32,0.95)";
            header.style.boxShadow = "0 5px 20px rgba(0,0,0,0.3)";
        } else {
            header.style.background = "rgba(15,23,32,0.85)";
            header.style.boxShadow = "none";
        }
    });

    /* ========================= */
    /* COMPTEURS ANIMÉS */
    /* ========================= */

    const counters = document.querySelectorAll(".counter");

    const startCounter = (counter) => {
        const target = +counter.getAttribute("data-target");
        let count = 0;
        const increment = target / 200;

        const updateCounter = () => {
            if (count < target) {
                count += increment;
                counter.innerText = Math.ceil(count);
                requestAnimationFrame(updateCounter);
            } else {
                counter.innerText = target;
            }
        };

        updateCounter();
    };

    const observerCounter = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                startCounter(entry.target);
                observerCounter.unobserve(entry.target);
            }
        });
    }, { threshold: 0.6 });

    counters.forEach(counter => {
        observerCounter.observe(counter);
    });

    /* ========================= */
    /* ANIMATION AU SCROLL */
    /* ========================= */

    const revealElements = document.querySelectorAll("section");

    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, { threshold: 0.15 });

    revealElements.forEach(el => {
        el.style.opacity = 0;
        el.style.transform = "translateY(60px)";
        el.style.transition = "all 0.8s ease";
        revealObserver.observe(el);
    });

    /* ========================= */
    /* CARTE LEAFLET */
    /* ========================= */

    const map = L.map('map').setView([34.020882, -6.841650], 13); 
    // 👉 Coordonnées Rabat (tu peux modifier)

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    const customIcon = L.icon({
        iconUrl: 'images/logo.png',
        iconSize: [40, 40]
    });

    L.marker([34.020882, -6.841650], { icon: customIcon })
        .addTo(map)
        .bindPopup("<b>Faouzi Survey</b><br>Bureau d'Ingénierie Topographique")
        .openPopup();

});
