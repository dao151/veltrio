

/* =====================================================
   VelTrio : script.js
   
   ===================================================== */

(() => {
    'use strict';

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------- 1. Menu hamburger (mobile / tablette) ---------- */
    function initMobileMenu() {
        const nav    = document.querySelector('nav.container');
        const navbar = nav && nav.querySelector('.navbar');
        if (!nav || !navbar) return;

        navbar.id = navbar.id || 'navbar';

        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'menu-toggle';
        button.setAttribute('aria-label', 'Ouvrir le menu');
        button.setAttribute('aria-expanded', 'false');
        button.setAttribute('aria-controls', navbar.id);
        button.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
        nav.appendChild(button);

        const icon = button.querySelector('i');

        const setOpen = (open) => {
            nav.classList.toggle('menu-open', open);
            button.setAttribute('aria-expanded', String(open));
            button.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
            icon.className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
        };

        button.addEventListener('click', (e) => {
            e.stopPropagation();
            setOpen(!nav.classList.contains('menu-open'));
        });

        // Fermer au clic sur un lien du menu
        nav.querySelectorAll('.navbar a, .logo-info a').forEach((link) => {
            link.addEventListener('click', () => setOpen(false));
        });

        // Fermer au clic en dehors
        document.addEventListener('click', (e) => {
            if (!nav.contains(e.target)) setOpen(false);
        });

        // Fermer avec Echap (et rendre le focus au bouton)
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && nav.classList.contains('menu-open')) {
                setOpen(false);
                button.focus();
            }
        });

        // Fermer automatiquement si on repasse en affichage large
        window.matchMedia('(min-width: 901px)').addEventListener('change', (e) => {
            if (e.matches) setOpen(false);
        });
    }

    /* ---------- 2. Défilement doux vers les ancres (#id) ---------- */
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach((link) => {
            const id = link.getAttribute('href');
            if (id.length < 2) return;               // ignore les liens "#" vides

            link.addEventListener('click', (e) => {
                const target = document.querySelector(id);
                if (!target) return;
                e.preventDefault();
                target.scrollIntoView({
                    behavior: reduceMotion ? 'auto' : 'smooth',
                    block: 'start',
                });
                history.pushState(null, '', id);
            });
        });
    }

    /* ---------- 3. Apparition des blocs au défilement ---------- */
    function initReveal() {
        if (reduceMotion || !('IntersectionObserver' in window)) return;

        const targets = document.querySelectorAll(
            '.isaac, #section1 .papson, .papa, .profil, #section3'
        );

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.15 });

        targets.forEach((el) => {
            el.classList.add('reveal');

            // le texte arrive de la gauche, l'image de la droite
            if (el.matches('.isaac')) el.classList.add('reveal-left');
            if (el.matches('#section1 .papson')) el.classList.add('reveal-right');

            // petit décalage entre les 3 cartes
            if (el.matches('.profil')) {
                const rank = Array.from(el.parentElement.children).indexOf(el);
                el.style.transitionDelay = `${rank * 120}ms`;
            }
            observer.observe(el);
        });
    }

    /* ---------- 3b. Effets au scroll : header collant + barre de progression ---------- */
    function initScrollEffects() {
        const header = document.querySelector('header');

        const bar = document.createElement('div');
        bar.className = 'scroll-progress';
        bar.setAttribute('aria-hidden', 'true');
        document.body.appendChild(bar);

        let ticking = false;

        const update = () => {
            const y   = window.scrollY;
            const max = document.documentElement.scrollHeight - window.innerHeight;

            if (header) header.classList.toggle('scrolled', y > 20);
            bar.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
            ticking = false;
        };

        window.addEventListener('scroll', () => {
            if (!ticking) {
                ticking = true;
                requestAnimationFrame(update);
            }
        }, { passive: true });

        window.addEventListener('resize', update);
        update();
    }

    /* ---------- 4. Année du copyright automatique ---------- */
    function initYear() {
        const copy = document.querySelector('.footer-copy p');
        if (copy) {
            copy.textContent = `©${new Date().getFullYear()} VelTrio tous droits réservés.`;
        }
    }

    /* ---------- Démarrage ---------- */
    initMobileMenu();
    initSmoothScroll();
    initReveal();
    initScrollEffects();
    initYear();
})();