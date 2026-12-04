
document.addEventListener("DOMContentLoaded", () => {

    // 1. Sélection des éléments à animer
    const selectors = [
        ".site-header",
        ".isaac",
        ".papson",
        "#section2 .papa",
        "#section2 .profil",
        "#section3 .papa",
        "#section3 .profil",
        ".coco",
        ".bouton",
        ".site-footer"
    ];

    // 2. Ajouter la classe reveal
    selectors.forEach(selector => {
        document.querySelectorAll(selector).forEach(element => {
            element.classList.add("reveal");
        });
    });

    // 3. Configurer l'observation du scroll
    const observer = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("visible");

                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.15
    });

    // 4. Observer les éléments
    document.querySelectorAll(".reveal").forEach(element => {
        observer.observe(element);
    });

    // 5. Décalage progressif des cartes
    document.querySelectorAll(".cachier").forEach(container => {

        const cards = container.querySelectorAll(".profil");

        cards.forEach((card, index) => {
            card.style.transitionDelay = `${index * 180}ms`;
        });

    });

    // 6. Animation des boutons au survol
    const buttons = document.querySelectorAll(
        ".btn1, .btn2, .bouton, .btn-nav"
    );

    buttons.forEach(button => {

        button.addEventListener("mouseenter", () => {
            button.classList.add("hover-effect");
        });

        button.addEventListener("mouseleave", () => {
            button.classList.remove("hover-effect");
        });

    });

});
