 /* ---------- TRUSTED TYPES POLICY ---------- */
if (window.trustedTypes && !window.trustedTypes.defaultPolicy) {
    window.trustedTypes.createPolicy('default', {
        createHTML: function (input) { return input; }
    });
}

/* ============================================
   GAMER STORE — JavaScript V4
   ============================================ */

(function () {
    'use strict';

    const REVIEWS_API_URL = "https://script.google.com/macros/s/AKfycbzbl8ukObksehtjaZgLHndEt6EU9ViFRbMC0jZ0aDshvG7k6sgogzUKt2UkQZ-fVQeccw/exec";

    /* ---------- TRANSLATIONS ---------- */
      const TRANSLATIONS = {
        fr: {
            nav_home: "Accueil", nav_laptops: "Laptops", nav_promos: "Promotions", nav_reviews: "Avis", nav_contact: "Contact",
            hero_title1: "PERFORMANCE EXTRÊME.", hero_title2: "PRIX IMBATTABLES.",
            hero_sub: "Les meilleurs laptops gaming au Maroc. Livraison partout, paiement à la livraison.",
            hero_cta1: "Voir les laptops", hero_cta2: "Commander sur WhatsApp",
            hero_trust_verified: "Produits vérifiés",
            hero_trust_delivery: "Livraison tout le Maroc",
            hero_trust_payment: "Paiement à la livraison",
            hero_card_tag: "GAMING ULTIME",
            hero_card_text: "Équipez-vous avec les meilleures configurations pour dominer chaque partie.",
            hero_card_btn: "Découvrir",
            products_title1: "Laptops Gaming", products_title2: "Disponibles",
            badge_condition: "Comme neuf", badge_sold: "Vendu", badge_available: "Disponible", currency: "DH", in_stock: "en stock",
            btn_order: "Commander sur WhatsApp",
            promo_title: "HP PAVILION 15", promo_cta: "Profiter de l'offre",
            reviews_title1: "Avis des", reviews_title2: "clients",
            reviews_sub: "Partagez votre expérience avec GAMER STORE.",
            form_title: "Laisser un avis", form_name: "Nom", form_name_ph: "Votre nom", form_rating: "Note",
            form_comment: "Votre expérience", form_comment_ph: "Décrivez votre expérience avec GAMER STORE...",
            form_submit: "Envoyer l'avis", form_submitting: "Envoi en cours...",
            msg_success: "Merci ! Votre avis a été publié.", msg_error: "Impossible d'envoyer l'avis pour le moment.",
            err_name: "Veuillez entrer votre nom.", err_rating: "Veuillez sélectionner une note.",
            err_comment: "Veuillez décrire votre expérience.", err_long: "Votre commentaire ne doit pas dépasser 300 caractères.",
            reviews_based: "Basé sur", reviews_avis: "avis", reviews_empty: "Aucun avis publié pour le moment.",
            reviews_unavailable: "Avis indisponibles pour le moment.",
            why_title1: "Pourquoi choisir",
            why_1_title: "Chaque laptop est testé", why_1_desc: "Nous testons chaque machine rigoureusement avant de la mettre en vente.",
            why_2_title: "Photos réelles du produit", why_2_desc: "Ce que tu vois sur les photos est exactement ce que tu reçois.",
            why_3_title: "Livraison partout au Maroc", why_3_desc: "Casablanca, Rabat, Marrakech, Tanger, Fès… partout.",
            why_4_title: "Paiement à la livraison", why_4_desc: "Tu ne paies qu'à la réception. Zéro risque pour toi.",
            why_5_title: "Réponse rapide sur WhatsApp", why_5_desc: "Questions, conseils, commandes — on répond vite sur WhatsApp.",
            contact_title: "Contact",
            contact_text: "Pour commander ou demander plus d'informations, contactez OTTO GAMER STORE sur WhatsApp ou par e-mail.",
            contact_whatsapp: "WhatsApp", contact_email: "E-mail",
            footer_desc: "Laptops gaming performants au Maroc. Livraison partout, paiement à la livraison.",
            footer_nav: "Navigation", footer_info: "Informations", footer_delivery: "Livraison partout au Maroc",
            footer_payment: "Paiement à la livraison", footer_gaming: "Ordinateurs Gaming", footer_verified: "Produits vérifiés",
            footer_contact: "Contact", footer_whatsapp: "WhatsApp", footer_email: "E-mail",
            footer_copy: "© 2026 OTTO GAMER STORE. Tous droits réservés.", lang_btn: "عربي"
        },
        ar: {
            badge_sold: "\u0645\u0628\u0627\u0639",
            nav_home: "الرئيسية", nav_laptops: "لابتوبات", nav_promos: "عروض", nav_reviews: "آراء", nav_contact: "تواصل",
            hero_title1: "أداء خارق.", hero_title2: "أسعار لا تُقهر.",
            hero_sub: "أفضل لابتوبات جيمينغ في المغرب. توصيل لجميع المدن، الدفع عند الاستلام.",
            hero_cta1: "عرض اللابتوبات", hero_cta2: "اطلب عبر واتساب",
            hero_trust_verified: "منتجات مُتحقق منها",
            hero_trust_delivery: "توصيل لجميع أنحاء المغرب",
            hero_trust_payment: "الدفع عند الاستلام",
            hero_card_tag: "جيمينغ نهائي",
            hero_card_text: "زوّد نفسك بأفضل التجهيزات للسيطرة في كل مباراة.",
            hero_card_btn: "اكتشف",
            products_title1: "لابتوبات جيمينغ", products_title2: "متوفرة",
            badge_condition: "كالجديد", badge_available: "متوفر", currency: "درهم", in_stock: "في المخزون",
            btn_order: "اطلب عبر واتساب",
            promo_title: "HP PAVILION 15", promo_cta: "استفد من العرض",
            reviews_title1: "آراء", reviews_title2: "العملاء",
            reviews_sub: "شارك تجربتك مع جيمر ستور.",
            form_title: "اترك تقييم", form_name: "الاسم", form_name_ph: "اسمك", form_rating: "التقييم",
            form_comment: "تجربتك", form_comment_ph: "صف تجربتك مع جيمر ستور...",
            form_submit: "إرسال التقييم", form_submitting: "جارٍ الإرسال...",
            msg_success: "شكراً! تم نشر تقييمك.", msg_error: "تعذر إرسال التقييم حالياً.",
            err_name: "يرجى إدخال اسمك.", err_rating: "يرجى اختيار تقييم.",
            err_comment: "يرجى وصف تجربتك.", err_long: "يجب ألا يتجاوز تعليقك 300 حرف.",
            reviews_based: "بناءً على", reviews_avis: "تقييم", reviews_empty: "لا توجد تقييمات منشورة حالياً.",
            reviews_unavailable: "التقييمات غير متوفرة حالياً.",
            why_title1: "لماذا تختار",
            why_1_title: "كل لابتوب يتم اختباره", why_1_desc: "نختبر كل جهاز بدقة قبل وضعه للبيع.",
            why_2_title: "صور حقيقية للمنتج", why_2_desc: "ما تراه على الصور هو بالضبط ما تستلمه.",
            why_3_title: "توصيل لجميع أنحاء المغرب", why_3_desc: "الدار البيضاء، الرباط، مراكش، طنجة، فاس... كل المدن.",
            why_4_title: "الدفع عند الاستلام", why_4_desc: "أنت تدفع فقط عند الاستلام. صفر مخاطرة.",
            why_5_title: "رد سريع على واتساب", why_5_desc: "أسئلة، نصائح، طلبات — نرد بسرعة على واتساب.",
            contact_title: "تواصل",
            contact_text: "للطلب أو لمعرفة المزيد، تواصل مع OTTO GAMER STORE عبر واتساب أو البريد الإلكتروني.",
            contact_whatsapp: "واتساب", contact_email: "بريد إلكتروني",
            footer_desc: "لابتوبات جيمينغ عالية الأداء في المغرب. توصيل لجميع المدن، الدفع عند الاستلام.",
            footer_nav: "التنقل", footer_info: "معلومات", footer_delivery: "توصيل لجميع أنحاء المغرب",
            footer_payment: "الدفع عند الاستلام", footer_gaming: "حواسيب جيمينغ", footer_verified: "منتجات مُتحقق منها",
            footer_contact: "تواصل", footer_whatsapp: "واتساب", footer_email: "بريد إلكتروني",
            footer_copy: "© 2026 OTTO GAMER STORE. جميع الحقوق محفوظة.", lang_btn: "FR"
        }
    };

    var currentLang = localStorage.getItem('otto_lang') || 'fr';

    /* ---------- LANGUAGE SWITCHER ---------- */
    var langSwitcher = document.getElementById('langSwitcher');
    var langBtns = document.querySelectorAll('.lang-btn');

    function applyLanguage(lang) {
        currentLang = lang;
        localStorage.setItem('otto_lang', lang);
        var html = document.documentElement;
        var body = document.body;
        if (lang === 'ar') {
            html.setAttribute('dir', 'rtl');
            html.setAttribute('lang', 'ar');
            body.classList.add('lang-ar');
        } else {
            html.setAttribute('dir', 'ltr');
            html.setAttribute('lang', 'fr');
            body.classList.remove('lang-ar');
        }
        var t = TRANSLATIONS[lang];
        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            var key = el.getAttribute('data-i18n');
            if (t[key]) el.textContent = t[key];
        });
        document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
            var key = el.getAttribute('data-i18n-placeholder');
            if (t[key]) el.setAttribute('placeholder', t[key]);
        });
        if (langSwitcher) langSwitcher.className = 'lang-switcher ' + lang;
        if (langBtns.length) {
            langBtns.forEach(function (btn) {
                btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
            });
        }
        if (typeof fetchReviews === 'function') fetchReviews();
    }

    if (langSwitcher) {
        langSwitcher.addEventListener('click', function (e) {
            var btn = e.target.closest('.lang-btn');
            if (!btn) return;
            var next = btn.getAttribute('data-lang');
            if (next !== currentLang) applyLanguage(next);
        });
    }

    applyLanguage(currentLang);

    /* ---------- DOM REFERENCES ---------- */
    const header = document.getElementById('header');
    const nav = document.getElementById('nav');
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.querySelectorAll('.nav-link');
    const revealElements = document.querySelectorAll('.reveal');
    const heroParticlesContainer = document.getElementById('heroParticles');
    const reviewsSummary = document.getElementById('reviewsSummary');
    const reviewsList = document.getElementById('reviewsList');
    const reviewForm = document.getElementById('reviewForm');
    const reviewSubmit = document.getElementById('reviewSubmit');
    const reviewName = document.getElementById('reviewName');
    const reviewRating = document.getElementById('reviewRating');
    const reviewComment = document.getElementById('reviewComment');
    const reviewHoneypot = document.getElementById('reviewHoneypot');
    const charCount = document.getElementById('charCount');
    const formMessage = document.getElementById('formMessage');
    const starRating = document.getElementById('starRating');
    const starElements = starRating.querySelectorAll('.star');

    /* ---------- SECURITY: Form timestamp ---------- */
    window.formStartTime = Date.now();

    /* ---------- MOBILE MENU ---------- */
    var overlay = document.createElement('div');
    overlay.className = 'nav-overlay';
    document.body.appendChild(overlay);
    overlay.addEventListener('click', closeMenu);

    function openMenu() {
        menuToggle.classList.add('open');
        nav.classList.add('open');
        overlay.classList.add('visible');
        document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
        menuToggle.classList.remove('open');
        nav.classList.remove('open');
        overlay.classList.remove('visible');
        document.body.style.overflow = '';
    }

    menuToggle.addEventListener('click', function () {
        nav.classList.contains('open') ? closeMenu() : openMenu();
    });

    navLinks.forEach(function (link) { link.addEventListener('click', closeMenu); });

    /* ---------- HEADER SCROLL ---------- */
    function onScroll() {
        header.classList.toggle('scrolled', (window.scrollY || window.pageYOffset) > 50);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* ---------- ACTIVE NAV ---------- */
    var sections = document.querySelectorAll('section[id]');
    function updateActiveNav() {
        var scrollY = window.scrollY || window.pageYOffset;
        var offset = 150;
        sections.forEach(function (section) {
            var top = section.offsetTop - offset;
            var height = section.offsetHeight;
            var id = section.getAttribute('id');
            if (scrollY >= top && scrollY < top + height) {
                navLinks.forEach(function (link) {
                    link.classList.toggle('active', link.getAttribute('href') === '#' + id);
                });
            }
        });
    }
    window.addEventListener('scroll', updateActiveNav, { passive: true });

    /* ---------- SMOOTH SCROLL ---------- */
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            var targetId = this.getAttribute('href');
            if (targetId === '#') return;
            var target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                window.scrollTo({ top: target.offsetTop - header.offsetHeight, behavior: 'smooth' });
            }
        });
    });

    /* ---------- SCROLL REVEAL ---------- */
    const revealObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                var el = entry.target;
                var delay = parseInt(el.getAttribute('data-delay')) || 0;
                setTimeout(function () { el.classList.add('visible'); }, delay);
                observer.unobserve(el);
            }
        });
    }, { root: null, rootMargin: '0px 0px -40px 0px', threshold: 0.1 });
    revealElements.forEach(function (el) { revealObserver.observe(el); });

    /* ---------- HERO PARTICLES ---------- */
    var colors = ['#7b2cff', '#ff173d', '#18f0ff'];
    for (var i = 0; i < 30; i++) {
        var p = document.createElement('div');
        p.className = 'hero-particle';
        var size = Math.random() * 3 + 1;
        var color = colors[Math.floor(Math.random() * colors.length)];
        p.style.width = size + 'px';
        p.style.height = size + 'px';
        p.style.left = Math.random() * 100 + '%';
        p.style.animationDuration = (Math.random() * 8 + 6) + 's';
        p.style.animationDelay = (Math.random() * 10) + 's';
        p.style.background = color;
        p.style.boxShadow = '0 0 ' + (size * 3) + 'px ' + color;
        heroParticlesContainer.appendChild(p);
    }

    /* ---------- CARD 3D TILT ---------- */
    if (window.innerWidth > 768) {
        document.querySelectorAll('.product-card').forEach(function (card) {
            card.addEventListener('mousemove', function (e) {
                var rect = card.getBoundingClientRect();
                var x = e.clientX - rect.left;
                var y = e.clientY - rect.top;
                var cx = rect.width / 2;
                var cy = rect.height / 2;
                var rx = ((y - cy) / cy) * -2;
                var ry = ((x - cx) / cx) * 2;
                card.style.transform = 'translateY(-6px) perspective(800px) rotateX(' + rx + 'deg) rotateY(' + ry + 'deg)';
            });
            card.addEventListener('mouseleave', function () { card.style.transform = ''; });
        });
    }

    /* ============================================
       REVIEWS SYSTEM
       ============================================ */

    var selectedRating = 0;

    function updateStarDisplay(rating, isHover) {
        starElements.forEach(function (star) {
            var value = parseInt(star.getAttribute('data-value'));
            star.classList.remove('active', 'hover-preview');
            if (isHover) {
                if (value <= rating) star.classList.add('hover-preview');
                if (value <= selectedRating) star.classList.add('active');
            } else {
                if (value <= rating) star.classList.add('active');
            }
        });
    }

    starElements.forEach(function (star) {
        star.addEventListener('mouseenter', function () {
            updateStarDisplay(parseInt(this.getAttribute('data-value')), true);
        });
        star.addEventListener('click', function () {
            selectedRating = parseInt(this.getAttribute('data-value'));
            reviewRating.value = selectedRating;
            updateStarDisplay(selectedRating, false);
        });
    });

    starRating.addEventListener('mouseleave', function () { updateStarDisplay(selectedRating, false); });

    reviewComment.addEventListener('input', function () {
        var len = this.value.length;
        charCount.textContent = len + '/300';
        charCount.style.color = len > 280 ? 'var(--red)' : '';
    });

    function showFormMessage(text, type) {
        formMessage.textContent = text;
        formMessage.className = 'form-message visible ' + type;
    }

    function hideFormMessage() {
        formMessage.className = 'form-message';
        formMessage.textContent = '';
    }

    function renderStars(rating) {
        var html = '';
        var full = Math.floor(rating);
        var hasHalf = (rating - full) >= 0.25;
        for (var i = 1; i <= 5; i++) {
            if (i <= full) { html += '<span>&#9733;</span>'; }
            else if (i === full + 1 && hasHalf) { html += '<span style="opacity:0.5;">&#9733;</span>'; }
            else { html += '<span class="star-empty">&#9733;</span>'; }
        }
        return html;
    }

    function calculateAverageRating(reviews) {
        if (!reviews || reviews.length === 0) return 0;
        var total = 0;
        reviews.forEach(function (r) { total += Number(r.rating); });
        return total / reviews.length;
    }

    function formatDate(dateStr) {
        if (!dateStr) return '';
        dateStr = dateStr.split('T')[0];
        var parts = dateStr.split('-');
        if (parts.length === 3) return parts[2] + '/' + parts[1] + '/' + parts[0];
        var d = new Date(dateStr);
        if (isNaN(d.getTime())) return dateStr;
        return String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0') + '/' + d.getFullYear();
    }

    function renderReviewsSummary(reviews) {
        var t = TRANSLATIONS[currentLang];
        if (!reviews) { reviewsSummary.innerHTML = '<div class="reviews-summary-error">' + t.reviews_unavailable + '</div>'; return; }
        if (reviews.length === 0) { reviewsSummary.innerHTML = '<div class="reviews-summary-empty">' + t.reviews_empty + '</div>'; return; }

        var avg = calculateAverageRating(reviews);

        /* Count how many reviews per star level */
        var counts = [0, 0, 0, 0, 0]; /* index 0 = 1 star … index 4 = 5 stars */
        reviews.forEach(function (r) {
            var s = Math.round(Number(r.rating));
            if (s >= 1 && s <= 5) counts[s - 1]++;
        });

        var total = reviews.length;

        var html =
            '<div class="reviews-summary-number">' + avg.toFixed(1) + '</div>' +
            '<div class="reviews-summary-stars">' + renderStars(avg) + '</div>' +
            '<div class="reviews-summary-count">' + t.reviews_based + ' ' + total + ' ' + t.reviews_avis + '</div>' +
            '<div class="rating-breakdown">';

        for (var i = 5; i >= 1; i--) {
            var count = counts[i - 1];
            var pct = total > 0 ? Math.round((count / total) * 100) : 0;
            
            var starsHtml = '';
            for (var j = 1; j <= 5; j++) {
                if (j <= i) {
                    starsHtml += '★';
                } else {
                    starsHtml += '<span class="star-empty">☆</span>';
                }
            }
            
            html +=
                '<div class="rating-bar-row">' +
                    '<span class="rating-bar-label">' + starsHtml + '</span>' +
                    '<div class="rating-bar-track">' +
                        '<div class="rating-bar-fill" style="width:' + pct + '%;"></div>' +
                    '</div>' +
                    '<span class="rating-bar-pct">' + pct + '%</span>' +
                '</div>';
        }

        html += '</div>';
        reviewsSummary.innerHTML = html;
    }

    function escapeHtml(str) {
        var div = document.createElement('div');
        div.appendChild(document.createTextNode(str));
        return div.innerHTML;
    }

    function renderReviews(reviews) {
        var t = TRANSLATIONS[currentLang];
        if (!reviews) { reviewsList.innerHTML = '<div class="reviews-error">' + t.reviews_unavailable + '</div>'; return; }
        if (reviews.length === 0) { reviewsList.innerHTML = '<div class="reviews-empty">' + t.reviews_empty + '</div>'; return; }
        var html = '';
        var sorted = reviews.slice().reverse();
        sorted.forEach(function (review) {
            html +=
                '<div class="review-card">' +
                    '<div class="review-card-header">' +
                        '<span class="review-card-name">' + escapeHtml(review.name || 'Anonyme') + '</span>' +
                        '<span class="review-card-date">' + formatDate(review.date) + '</span>' +
                    '</div>' +
                    '<div class="review-card-stars">' + renderStars(Number(review.rating)) + '</div>' +
                    '<div class="review-card-comment">' + escapeHtml(review.comment || '') + '</div>' +
                '</div>';
        });
        reviewsList.innerHTML = html;
    }

    async function fetchReviews() {
        if (!REVIEWS_API_URL || REVIEWS_API_URL.indexOf('PASTE_') === 0) { renderReviewsSummary([]); renderReviews([]); return; }
        try {
            var response = await fetch(REVIEWS_API_URL + '?t=' + Date.now(), { method: 'GET', redirect: 'follow' });
            if (!response.ok) throw new Error('HTTP ' + response.status);
            var data = await response.json();
            if (data.error) throw new Error(data.error);
            var reviews = data.reviews || [];
            reviews = reviews.filter(function (r) {
                return r && Number(r.rating) >= 1 && Number(r.rating) <= 5 && r.name && r.name.trim() !== "" && r.comment && r.comment.trim() !== "";
            });
            renderReviewsSummary(reviews);
            renderReviews(reviews);
        } catch (err) {
            console.warn('Failed to load reviews:', err);
            renderReviewsSummary(null);
            renderReviews(null);
        }
    }

    async function submitReview(formData) {
        if (!REVIEWS_API_URL || REVIEWS_API_URL.indexOf('PASTE_') === 0) throw new Error('Service non configuré');
        var response = await fetch(REVIEWS_API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'text/plain' },
            body: JSON.stringify(formData),
            redirect: 'follow'
        });
        if (!response.ok) throw new Error('HTTP ' + response.status);
        var data = await response.json();
        if (data.error) throw new Error(data.error);
        return data;
    }

    /* ---------- FORM SUBMIT ---------- */
    reviewForm.addEventListener('submit', async function (e) {
        e.preventDefault();
        hideFormMessage();
        var t = TRANSLATIONS[currentLang];
        if (reviewHoneypot.value) return;
        var name = reviewName.value.trim();
        if (!name) { showFormMessage(t.err_name, 'error'); reviewName.focus(); return; }
        var rating = parseInt(reviewRating.value);
        if (!rating || rating < 1 || rating > 5) { showFormMessage(t.err_rating, 'error'); return; }
        var comment = reviewComment.value.trim();
        if (!comment) { showFormMessage(t.err_comment, 'error'); reviewComment.focus(); return; }
        if (comment.length > 300) { showFormMessage(t.err_long, 'error'); return; }
        reviewSubmit.disabled = true;
        reviewSubmit.querySelector('span').textContent = t.form_submitting;
        try {
            await submitReview({
                name: name,
                rating: rating,
                comment: comment,
                website: reviewHoneypot.value,
                submittedAt: window.formStartTime
            });
            showFormMessage(t.msg_success, 'success');
            reviewForm.reset();
            selectedRating = 0;
            reviewRating.value = '0';
            updateStarDisplay(0, false);
            charCount.textContent = '0/300';
            charCount.style.color = '';
            window.formStartTime = Date.now();
            fetchReviews();
        } catch (err) {
            console.warn('Review submit error:', err);
            showFormMessage(t.msg_error, 'error');
        } finally {
            reviewSubmit.disabled = false;
            reviewSubmit.querySelector('span').textContent = t.form_submit;
        }
    });

    /* ---------- INIT ---------- */
    fetchReviews();

    window.addEventListener('load', function () {
        setTimeout(function () {
            document.querySelectorAll('.hero .reveal').forEach(function (el) { el.classList.add('visible'); });
        }, 200);
    });

})();
