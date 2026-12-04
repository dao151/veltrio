/* =========================================================
   contact.js : script de la page contact.html
   (déjà relié dans ton HTML : <script src="JavaScript/contact.js">)
   Il ne modifie ni ton HTML ni ton CSS. Il fait 4 choses :
   1. Menu déroulant « Services » (créé automatiquement dans le menu)
   2. Menu burger sur téléphone
   3. Animation d'apparition au défilement
   4. Bouton « Retour en haut »
   ========================================================= */
(function () {
    'use strict';

    /* ---------- Réglages : adapte les noms de fichiers ici ---------- */
    var SERVICES_PAGE = 'services.html';
    var SERVICES = [
        { label: 'Stratégie marketing', href: 'strategie.html' },
        { label: 'Réseaux sociaux',     href: 'reseaux.html' },
        { label: 'Publicité en ligne',  href: 'publicite.html' }
    ];
    var MOBILE_MAX = 768; // largeur (px) en dessous de laquelle le menu burger s'affiche

    /* ---------- Styles ajoutés par le script (ton CSS reste intact) ---------- */
    var css = [
        '.nav-toggle{display:none;align-items:center;justify-content:center;width:44px;height:44px;border:1px solid var(--card-border,#E3ECFB);border-radius:10px;background:#fff;color:var(--navy,#0F1E4A);font-size:20px;cursor:pointer}',
        '.nav-toggle:focus-visible,.back-to-top:focus-visible{outline:3px solid var(--navy,#0F1E4A);outline-offset:3px}',

        '.nav-dropdown{position:relative}',
        '.nav-dropdown-toggle{display:inline-flex;align-items:center;gap:6px;cursor:pointer}',
        '.nav-dropdown-toggle i{font-size:11px;transition:transform .2s}',
        '.nav-dropdown.is-open .nav-dropdown-toggle i{transform:rotate(180deg)}',
        '.nav-dropdown-toggle.is-active{color:var(--primary,#0B5CF0);font-weight:700}',
        '.nav-dropdown .submenu{display:none;flex-direction:column;position:absolute;top:100%;left:-12px;min-width:230px;background:#fff;border:1px solid var(--card-border,#E3ECFB);border-radius:12px;box-shadow:0 10px 30px rgba(15,30,74,.14);padding:8px;z-index:50}',
        '.nav-dropdown.is-open .submenu{display:flex}',
        '.nav-dropdown .submenu a{padding:10px 14px;border-radius:8px;font-weight:500;color:var(--navy,#0F1E4A)}',
        '.nav-dropdown .submenu a:hover,.nav-dropdown .submenu a:focus-visible{background:var(--pale,#EAF1FD);color:var(--primary,#0B5CF0)}',
        '@media (hover:hover) and (min-width:' + (MOBILE_MAX + 1) + 'px){.nav-dropdown:hover .submenu{display:flex}}',

        '.back-to-top{position:fixed;right:24px;bottom:24px;width:48px;height:48px;border:none;border-radius:50%;background:var(--primary,#0B5CF0);color:#fff;font-size:18px;cursor:pointer;box-shadow:0 8px 20px rgba(11,92,240,.35);opacity:0;visibility:hidden;transform:translateY(12px);transition:opacity .3s,visibility .3s,transform .3s,background .2s;z-index:60}',
        '.back-to-top.is-visible{opacity:1;visibility:visible;transform:translateY(0)}',
        '.back-to-top:hover{background:var(--primary-hover,#0848C4)}',

        '@media (max-width:' + MOBILE_MAX + 'px){',
        '.nav-toggle{display:inline-flex}',
        '.site-header .nav{display:none;flex-basis:100%;flex-direction:column;align-items:stretch;gap:4px;padding-top:12px}',
        '.site-header .nav.is-open{display:flex}',
        '.site-header .nav > a,.nav-dropdown-toggle{padding:10px 0}',
        '.site-header .nav .btn-nav{text-align:center;margin-top:8px}',
        '.nav-dropdown .submenu{position:static;box-shadow:none;border:none;padding:0 0 0 16px;min-width:0}',
        '}'
    ].join('\n');

    function addStyles() {
        var style = document.createElement('style');
        style.setAttribute('data-script', 'site');
        style.textContent = css;
        document.head.appendChild(style);
    }

    function isMobile() {
        return window.innerWidth <= MOBILE_MAX;
    }

    /* ---------- 1. Menu déroulant « Services » ---------- */
    function initDropdown(nav) {
        if (!nav || nav.querySelector('.nav-dropdown')) return;

        var wrap = document.createElement('div');
        wrap.className = 'nav-dropdown';

        var toggle = document.createElement('a');
        toggle.className = 'nav-dropdown-toggle';
        toggle.href = SERVICES_PAGE;
        toggle.setAttribute('aria-haspopup', 'true');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.innerHTML = 'Services <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>';

        var submenu = document.createElement('div');
        submenu.className = 'submenu';
        var current = location.pathname.split('/').pop();
        var onServicePage = current === SERVICES_PAGE;

        SERVICES.forEach(function (s) {
            var a = document.createElement('a');
            a.href = s.href;
            a.textContent = s.label;
            if (current === s.href) onServicePage = true;
            submenu.appendChild(a);
        });
        if (onServicePage) toggle.classList.add('is-active');

        wrap.appendChild(toggle);
        wrap.appendChild(submenu);

        // placé juste après « Accueil » (premier lien du menu)
        var first = nav.querySelector('a');
        if (first && first.nextSibling) {
            nav.insertBefore(wrap, first.nextSibling);
        } else {
            nav.appendChild(wrap);
        }

        function setOpen(open) {
            wrap.classList.toggle('is-open', open);
            toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        }

        // Sur ordinateur, le clic va à la page Services ; sur téléphone/tactile, il ouvre le sous-menu
        toggle.addEventListener('click', function (e) {
            var canHover = window.matchMedia('(hover: hover)').matches;
            if (isMobile() || !canHover) {
                e.preventDefault();
                setOpen(!wrap.classList.contains('is-open'));
            }
        });

        document.addEventListener('click', function (e) {
            if (!wrap.contains(e.target)) setOpen(false);
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') setOpen(false);
        });
    }

    /* ---------- 2. Menu burger sur téléphone ---------- */
    function initBurger(header, nav) {
        if (!header || !nav || header.querySelector('.nav-toggle')) return;

        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'nav-toggle';
        btn.setAttribute('aria-label', 'Ouvrir le menu');
        btn.setAttribute('aria-expanded', 'false');
        btn.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
        nav.parentNode.insertBefore(btn, nav);

        function setOpen(open) {
            nav.classList.toggle('is-open', open);
            btn.setAttribute('aria-expanded', open ? 'true' : 'false');
            btn.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
            btn.firstChild.className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
        }

        btn.addEventListener('click', function () {
            setOpen(!nav.classList.contains('is-open'));
        });
        window.addEventListener('resize', function () {
            if (!isMobile()) setOpen(false);
        });
    }

    /* ---------- 3. Animation d'apparition au défilement ---------- */
    function initReveal() {
        var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduce || !('IntersectionObserver' in window) || !Element.prototype.animate) return;

        var targets = document.querySelectorAll(
            '.isaac, .papson, .papa, .profil, .profil-info, .gallery, .intro, .card'
        );
        if (!targets.length) return;

        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                var el = entry.target;
                observer.unobserve(el);

                // léger décalage entre les cartes d'une même rangée
                var siblings = el.parentNode ? Array.prototype.slice.call(el.parentNode.children) : [];
                var delay = Math.min(siblings.indexOf(el), 4) * 90;

                el.animate(
                    [
                        { opacity: 0, translate: '0 24px' },
                        { opacity: 1, translate: '0 0' }
                    ],
                    { duration: 600, delay: delay, easing: 'ease-out', fill: 'backwards' }
                );
                el.style.opacity = '';
            });
        }, { threshold: 0.15 });

        targets.forEach(function (el) {
            el.style.opacity = '0';
            observer.observe(el);
        });
    }

    function choisirContact(event){
        event.preventDefault();

        const choix = confirm(
            "Ok pour appeler normalement.\nAnnuler pour contacter sur WhatsApp . "
        );

        const numero = "2250545532024";
        if(choix){
            window.location.href = "tel:+" + numero;
        }else{
            window.open(
                "https://wa.me/" + numero,
                "_blank"
            );
        }
    }

    /* ---------- 4. Bouton « Retour en haut » ---------- */
    function initBackToTop() {
        if (document.querySelector('.back-to-top')) return;

        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'back-to-top';
        btn.setAttribute('aria-label', 'Retour en haut de la page');
        btn.innerHTML = '<i class="fa-solid fa-arrow-up" aria-hidden="true"></i>';
        document.body.appendChild(btn);

        function update() {
            btn.classList.toggle('is-visible', window.scrollY > 400);
        }
        window.addEventListener('scroll', update, { passive: true });
        update();

        btn.addEventListener('click', function () {
            var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
        });
    }

    /* ---------- Démarrage ---------- */
    function init() {
        addStyles();
        var header = document.querySelector('.site-header');
        var nav = document.querySelector('.site-header .nav');
        initDropdown(nav);
        initBurger(header && header.querySelector('.header-inner'), nav);
        initReveal();
        initBackToTop();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

   
})();