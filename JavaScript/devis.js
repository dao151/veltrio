// js/devis.js
document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('form.form');
    const btn = form.querySelector('button[type="submit"]');
    const tel = document.getElementById('telephone');

    // 1. Présélection du service via l'URL (ex : devis.html?service=reseaux)
    const service = new URLSearchParams(window.location.search).get('service');
    if (service) {
        const radio = form.querySelector(`input[name="service"][value="${CSS.escape(service)}"]`);
        if (radio) radio.checked = true;
    }

    // 2. Téléphone : chiffres, espaces et "+" uniquement + validation de la longueur
    tel.addEventListener('input', () => {
        tel.value = tel.value.replace(/[^\d+\s]/g, '');
        const chiffres = tel.value.replace(/\D/g, '');
        const valide = tel.value.trim() === '' || (chiffres.length >= 8 && chiffres.length <= 15);
        tel.setCustomValidity(valide ? '' : 'Entrez un numéro de téléphone valide.');
    });

    // 3. Message de retour (succès / erreur) affiché au-dessus du bouton
    function afficherMessage(type, texte) {
        form.querySelector('.form-message')?.remove();

        const msg = document.createElement('div');
        msg.className = 'form-message';
        msg.setAttribute('role', 'status');
        msg.textContent = texte;
        Object.assign(msg.style, {
            padding: '14px 18px',
            borderRadius: '10px',
            fontWeight: '600',
            fontSize: '15px',
            background: type === 'success' ? '#DCFCE7' : '#FEE2E2',
            color: type === 'success' ? '#166534' : '#991B1B',
            border: `1px solid ${type === 'success' ? '#86EFAC' : '#FCA5A5'}`
        });

        btn.before(msg);
        msg.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(() => msg.remove(), 8000);
    }

    // 4. Envoi du formulaire
    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const contenuBouton = btn.innerHTML;
        btn.disabled = true;
        btn.textContent = 'Envoi en cours...';

        try {
            const donnees = new FormData(form);

            // TODO : remplace par l'adresse de ton serveur / service d'envoi
            // const reponse = await fetch('https://ton-serveur/devis', { method: 'POST', body: donnees });
            // if (!reponse.ok) throw new Error('Erreur serveur');
            console.log(Object.fromEntries(donnees));

            afficherMessage('success', 'Merci ! Votre demande a bien été envoyée. Nous vous répondons sous 24 heures.');
            form.reset();
        } catch (erreur) {
            afficherMessage('error', "Une erreur est survenue. Veuillez réessayer ou nous contacter par WhatsApp.");
        } finally {
            btn.disabled = false;
            btn.innerHTML = contenuBouton;
        }
    });
});