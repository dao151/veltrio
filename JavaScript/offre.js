// js/offre.js
// Filtre les cartes d'offres selon la puce (chip) sélectionnée.
document.addEventListener('DOMContentLoaded', () => {
    const chips = document.querySelectorAll('.chip input[type="radio"]');
    const cards = document.querySelectorAll('.card');
    const btnInfo = document.querySelector('.btn-info');

    // Affiche uniquement les cartes dont data-category contient la catégorie choisie
    function filtrer(categorie) {
        cards.forEach(card => {
            const categories = (card.dataset.category || '').split(' ');
            const visible = categorie === 'tous' || categories.includes(categorie);
            card.style.display = visible ? '' : 'none';
        });
    }

    // Quand on clique sur une puce
    chips.forEach(chip => {
        chip.addEventListener('change', () => {
            if (chip.checked) filtrer(chip.id);
        });
    });

    // Bouton "Voir tous les produits" : réinitialise le filtre
    if (btnInfo) {
        btnInfo.addEventListener('click', e => {
            e.preventDefault();
            document.getElementById('tous').checked = true;
            filtrer('tous');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // État initial
    const actif = document.querySelector('.chip input:checked');
    filtrer(actif ? actif.id : 'tous');
});