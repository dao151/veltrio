
// Attendre le chargement complet du HTML
document.addEventListener("DOMContentLoaded", () => {

    // Sélectionner les éléments à animer
    const elements = [
        ".isaac",
        ".papson",
        "#section2 .papa",
        "#section2 .profil",
        "#section3 .papa",
        "#section3 .profil",
        ".coco",
        ".bouton"
    ];

    // Appliquer les animations initiales
    elements.forEach((selector) => {
        document.querySelectorAll(selector).forEach((element) => {
            element.classList.add("reveal");
        });
    });

    // Observer les éléments pendant le scroll
    const observer = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                // Arrêter l'observation après l'animation
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.15
    });

    // Observer tous les éléments
    document.querySelectorAll(".reveal").forEach((element) => {
        observer.observe(element);
    });


    // Animation décalée des cartes
    document.querySelectorAll(".cachier").forEach((container) => {

        const cards = container.querySelectorAll(".profil");

        cards.forEach((card, index) => {
            card.style.transitionDelay = `${index * 150}ms`;
        });

    });


    // Animation du bouton au survol
    const buttons = document.querySelectorAll(".btn1, .btn2, .bouton, .btn-nav");

    buttons.forEach((button) => {

        button.addEventListener("mouseenter", () => {
            button.style.transform = "translateY(-4px)";
        });

        button.addEventListener("mouseleave", () => {
            button.style.transform = "translateY(0)";
        });

    });

});
