// Wacht tot de volledige HTML is geladen
document.addEventListener("DOMContentLoaded", () => {
    console.log("App geladen. Welkom bij ProductMaker!");

    // 1. Soepel scrollen (smooth scroll) voor navigatielinks
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener("click", function(e) {
            e.preventDefault(); // Voorkom standaard sprong
            
            const targetId = this.getAttribute("href").substring(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70, // 70px compensatie voor de vaste header
                    behavior: "smooth"
                });
            }
        });
    });

    // 2. Actie voor de 'Start Nu Gratis' knop
    const ctaButton = document.querySelector('.cta-btn');
    if (ctaButton) {
        ctaButton.addEventListener("click", function(e) {
            e.preventDefault();
            alert("Bedankt voor je interesse! Het registratieformulier is momenteel in ontwikkeling voor dit prototype.");
        });
    }

    // 3. Simpel animatie-effect: functie-kaarten laten inschuiven als je scrolt
    const featureCards = document.querySelectorAll('.feature-card');
    
    const observerOptions = {
        threshold: 0.2, // Trigger als 20% van het element zichtbaar is
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target); // Stop met observeren na animatie
            }
        });
    }, observerOptions);

    // Zet de startpositie voor de animatie
    featureCards.forEach(card => {
        card.style.opacity = 0;
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease-out';
        observer.observe(card);
    });
});
