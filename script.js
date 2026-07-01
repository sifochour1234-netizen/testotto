/* ============================================
   OTTO GAMER STORE — JavaScript V6 (Merged & Bulletproof)
   ============================================ */

const LAPTOPS = [
    {
        id: 1, name: "ASUS ROG STRIX G17", image: "laptops/laptop1.webp", price: "12.500", currency: "DH", stock: 3,
        chips: ["RTX 4060", "RYZEN 9-7945HX", "240HZ"],
        sub_specs_fr: "16GB DDR5 • 1TB SSD • 17\" QHD", sub_specs_ar: "16GB DDR5 • 1TB SSD • 17\" QHD",
        specs: {
            fr: { cpu: "AMD Ryzen 9 7945HX (16 Cores / 32 Threads, up to 5.4GHz, 64MB L3 Cache)", gpu: "NVIDIA RTX 4060 8GB (3,072 CUDA Cores, 24 RT Cores, 96 Tensor Cores, DLSS 3)", ram: "16GB DDR5-4800MHz (Dual Channel)", storage: "1TB PCIe 4.0 NVMe M.2 SSD", display: "17\" QHD (2560x1440) 240Hz IPS, 100% DCI-P3, 300 nits", material: "Aluminum Alloy Top Cover, Polycarbonate Bottom", cooling: "Tri-Fan Cooling System with Liquid Metal on CPU" },
            ar: { cpu: "AMD Ryzen 9 7945HX (16 نواة / 32 مسار، حتى 5.4 جيجاهرتز، 64 ميجابايت L3)", gpu: "NVIDIA RTX 4060 8GB (3,072 نواة CUDA، 24 نواة RT، 96 نواة Tensor، DLSS 3)", ram: "16GB DDR5-4800MHz (ثنائي القناة)", storage: "1TB PCIe 4.0 NVMe M.2 SSD", display: "17\" QHD (2560x1440) 240Hz IPS، 100% DCI-P3، 300 شمعة", material: "غلاف علوي من سبائك الألمنيوم، قاعدة بولي كربونات", cooling: "نظام تبريد بـ 3 مراوح مع معدن سائل على المعالج" }
        }
    },
    {
        id: 2, name: "ACER PREDATOR HELIOS 300", image: "laptops/laptop2.webp", price: "10.700", currency: "DH", stock: 2,
        chips: ["RTX 3070Ti", "i7-12700H", "165HZ"],
        sub_specs_fr: "16GB DDR5 • 1TB SSD • 17\"", sub_specs_ar: "16GB DDR5 • 1TB SSD • 17\"",
        specs: {
            fr: { cpu: "Intel Core i7-12700H (14 Cores / 20 Threads, up to 4.7GHz, 24MB L3 Cache)", gpu: "NVIDIA RTX 3070 Ti 8GB (5,888 CUDA Cores, 46 RT Cores, 184 Tensor Cores, DLSS 2.0)", ram: "16GB DDR5-4800MHz", storage: "1TB PCIe 4.0 NVMe SSD", display: "17.3\" FHD (1920x1080) 165Hz IPS, 300 nits", material: "Aluminum Top Cover, Plastic Bottom", cooling: "5th Gen AeroBlade 3D Metal Fans" },
            ar: { cpu: "Intel Core i7-12700H (14 نواة / 20 مسار، حتى 4.7 جيجاهرتز، 24 ميجابايت L3)", gpu: "NVIDIA RTX 3070 Ti 8GB (5,888 نواة CUDA، 46 نواة RT، 184 نواة Tensor، DLSS 2.0)", ram: "16GB DDR5-4800MHz", storage: "1TB PCIe 4.0 NVMe SSD", display: "17.3\" FHD (1920x1080) 165Hz IPS، 300 شمعة", material: "غلاف علوي من الألمنيوم، قاعدة بلاستيكية", cooling: "مراوح معدنية ثلاثية الأبعاد AeroBlade الجيل الخامس" }
        }
    },
    {
        id: 3, name: "ASUS ROG STRIX G17", image: "laptops/laptop3.webp", price: "9.650", currency: "DH", stock: 1,
        chips: ["RTX 3070", "RYZEN 9-5900HX", "165HZ QHD"],
        sub_specs_fr: "16GB DDR4 • 1TB SSD • 17\"", sub_specs_ar: "16GB DDR4 • 1TB SSD • 17\"",
        specs: {
            fr: { cpu: "AMD Ryzen 9 5900HX (8 Cores / 16 Threads, up to 4.6GHz, 16MB L3 Cache)", gpu: "NVIDIA RTX 3070 8GB (5,120 CUDA Cores, 40 RT Cores, 160 Tensor Cores, DLSS 2.0)", ram: "16GB DDR4-3200MHz", storage: "1TB PCIe 3.0 NVMe SSD", display: "17.3\" QHD (2560x1440) 165Hz IPS, 100% DCI-P3", material: "Magnesium-Aluminum Alloy", cooling: "Liquid Metal Thermal Compound, Dual Fans" },
            ar: { cpu: "AMD Ryzen 9 5900HX (8 نواة / 16 مسار، حتى 4.6 جيجاهرتز، 16 ميجابايت L3)", gpu: "NVIDIA RTX 3070 8GB (5,120 نواة CUDA، 40 نواة RT، 160 نواة Tensor، DLSS 2.0)", ram: "16GB DDR4-3200MHz", storage: "1TB PCIe 3.0 NVMe SSD", display: "17.3\" QHD (2560x1440) 165Hz IPS، 100% DCI-P3", material: "سبيكة المغنيسيوم والألمنيوم", cooling: "مركب حراري معدني سائل، مراوح مزدوجة" }
        }
    },
    {
        id: 4, name: "ASUS TUF DASH F15", image: "laptops/laptop4.webp", price: "8.200", currency: "DH", stock: 2,
        chips: ["RTX 3070", "i7-11370H", "144HZ FHD"],
        sub_specs_fr: "16GB DDR4 • 512GB PCIe SSD • 15.6\"", sub_specs_ar: "16GB DDR4 • 512GB PCIe SSD • 15.6\"",
        specs: {
            fr: { cpu: "Intel Core i7-11370H (4 Cores / 8 Threads, up to 4.8GHz, 12MB L3 Cache)", gpu: "NVIDIA RTX 3070 8GB (5,120 CUDA Cores, 40 RT Cores, 160 Tensor Cores, DLSS 2.0)", ram: "16GB DDR4-3200MHz", storage: "512GB PCIe 3.0 NVMe SSD", display: "15.6\" FHD (1920x1080) 144Hz IPS, 100% sRGB, 250 nits", material: "Mil-STD-810H Military Grade Magnesium-Aluminum", cooling: "Dual Fans with Self-Cleaning Arc Flow" },
            ar: { cpu: "Intel Core i7-11370H (4 نواة / 8 مسارات، حتى 4.8 جيجاهرتز، 12 ميجابايت L3)", gpu: "NVIDIA RTX 3070 8GB (5,120 نواة CUDA، 40 نواة RT، 160 نواة Tensor، DLSS 2.0)", ram: "16GB DDR4-3200MHz", storage: "512GB PCIe 3.0 NVMe SSD", display: "15.6\" FHD (1920x1080) 144Hz IPS، 100% sRGB، 250 شمعة", material: "مغنيسيوم-ألمنيوم بمعيار عسكري Mil-STD-810H", cooling: "مراوح مزدوجة مع تقنية التنظيف الذاتي Arc Flow" }
        }
    },
    {
        id: 5, name: "ASUS TUF FX505DT", image: "laptops/laptop5.webp", price: "4.500", currency: "DH", stock: 1,
        chips: ["GTX 1650", "RYZEN 5-3550H", "144HZ"],
        sub_specs_fr: "8GB DDR4 • 512GB SSD • 15\" FHD", sub_specs_ar: "8GB DDR4 • 512GB SSD • 15\" FHD",
        specs: {
            fr: { cpu: "AMD Ryzen 5 3550H (4 Cores / 8 Threads, up to 3.7GHz, 4MB L3 Cache)", gpu: "NVIDIA GTX 1650 4GB (1,024 CUDA Cores, Turing Architecture)", ram: "8GB DDR4-2400MHz", storage: "512GB PCIe 3.0 SSD", display: "15.6\" FHD (1920x1080) 144Hz IPS, 45% NTSC", material: "Mil-STD-810H Polycarbonate & Aluminum", cooling: "HyperCool Technology with Dual Fans" },
            ar: { cpu: "AMD Ryzen 5 3550H (4 نواة / 8 مسارات، حتى 3.7 جيجاهرتز، 4 ميجابايت L3)", gpu: "NVIDIA GTX 1650 4GB (1,024 نواة CUDA، معمارية تورينج)", ram: "8GB DDR4-2400MHz", storage: "512GB PCIe 3.0 SSD", display: "15.6\" FHD (1920x1080) 144Hz IPS، 45% NTSC", material: "بولي كربونات وألمنيوم بمعيار Mil-STD-810H", cooling: "تقنية HyperCool مع مراوح مزدوجة" }
        }
    },
    {
        id: 6, name: "ASUS ROG STRIX G15", image: "laptops/laptop6.webp", price: "8.950", currency: "DH", stock: 1,
        chips: ["RTX 3070", "RYZEN 7-5800H", "300HZ"],
        sub_specs_fr: "16GB DDR4 • 1TB SSD • 15\" FHD", sub_specs_ar: "16GB DDR4 • 1TB SSD • 15\" FHD",
        specs: {
            fr: { cpu: "AMD Ryzen 7 5800H (8 Cores / 16 Threads, up to 4.4GHz, 16MB L3 Cache)", gpu: "NVIDIA RTX 3070 8GB (5,120 CUDA Cores, 40 RT Cores, 160 Tensor Cores, DLSS 2.0)", ram: "16GB DDR4-3200MHz", storage: "1TB PCIe 3.0 NVMe SSD", display: "15.6\" FHD (1920x1080) 300Hz IPS, 100% sRGB, 300 nits", material: "Polycarbonate & Aluminum Alloy", cooling: "Liquid Metal Thermal Compound, Smart Amp" },
            ar: { cpu: "AMD Ryzen 7 5800H (8 نواة / 16 مسار، حتى 4.4 جيجاهرتز، 16 ميجابايت L3)", gpu: "NVIDIA RTX 3070 8GB (5,120 نواة CUDA، 40 نواة RT، 160 نواة Tensor، DLSS 2.0)", ram: "16GB DDR4-3200MHz", storage: "1TB PCIe 3.0 NVMe SSD", display: "15.6\" FHD (1920x1080) 300Hz IPS، 100% sRGB، 300 شمعة", material: "بولي كربونات وسبيكة الألمنيوم", cooling: "مركب حراري معدني سائل، Smart Amp" }
        }
    },
    {
        id: 7, name: "ASUS TUF DASH F15", image: "laptops/laptop7.webp", price: "7.300", currency: "DH", stock: 1,
        chips: ["RTX 3060", "i5-11300H", "144HZ"],
        sub_specs_fr: "16GB DDR4 • 512GB SSD • 15\" FHD", sub_specs_ar: "16GB DDR4 • 512GB SSD • 15\" FHD",
        specs: {
            fr: { cpu: "Intel Core i5-11300H (4 Cores / 8 Threads, up to 4.4GHz, 8MB L3 Cache)", gpu: "NVIDIA RTX 3060 6GB (3,840 CUDA Cores, 30 RT Cores, 120 Tensor Cores, DLSS 2.0)", ram: "16GB DDR4-3200MHz", storage: "512GB PCIe 3.0 NVMe SSD", display: "15.6\" FHD (1920x1080) 144Hz IPS, 62.5% sRGB, 250 nits", material: "Mil-STD-810H Military Grade Magnesium", cooling: "Dual Fans with Self-Cleaning Arc Flow" },
            ar: { cpu: "Intel Core i5-11300H (4 نواة / 8 مسارات، حتى 4.4 جيجاهرتز، 8 ميجابايت L3)", gpu: "NVIDIA RTX 3060 6GB (3,840 نواة CUDA، 30 نواة RT، 120 نواة Tensor، DLSS 2.0)", ram: "16GB DDR4-3200MHz", storage: "512GB PCIe 3.0 NVMe SSD", display: "15.6\" FHD (1920x1080) 144Hz IPS، 62.5% sRGB، 250 شمعة", material: "مغنيسيوم بمعيار عسكري Mil-STD-810H", cooling: "مراوح مزدوجة مع تقنية التنظيف الذاتي Arc Flow" }
        }
    },
    {
        id: 8, name: "ASUS ROG STRIX G17", image: "laptops/laptop8.webp", price: "10.700", currency: "DH", stock: 1,
        chips: ["RTX 3070Ti", "RYZEN 7-6800H", "360HZ"],
        sub_specs_fr: "16GB DDR5 • 1TB SSD • 17\" FHD", sub_specs_ar: "16GB DDR5 • 1TB SSD • 17\" FHD",
        specs: {
            fr: { cpu: "AMD Ryzen 7 6800H (8 Cores / 16 Threads, up to 4.7GHz, 16MB L3 Cache)", gpu: "NVIDIA RTX 3070 Ti 8GB (5,888 CUDA Cores, 46 RT Cores, 184 Tensor Cores, DLSS 2.0)", ram: "16GB DDR5-4800MHz", storage: "1TB PCIe 4.0 NVMe SSD", display: "17.3\" FHD (1920x1080) 360Hz IPS, 100% sRGB, 300 nits", material: "Aluminum & Plastic Hybrid Chassis", cooling: "Liquid Metal on CPU, Tri-Fan System" },
            ar: { cpu: "AMD Ryzen 7 6800H (8 نواة / 16 مسار، حتى 4.7 جيجاهرتز، 16 ميجابايت L3)", gpu: "NVIDIA RTX 3070 Ti 8GB (5,888 نواة CUDA، 46 نواة RT، 184 نواة Tensor، DLSS 2.0)", ram: "16GB DDR5-4800MHz", storage: "1TB PCIe 4.0 NVMe SSD", display: "17.3\" FHD (1920x1080) 360Hz IPS، 100% sRGB، 300 شمعة", material: "هيكل هجين من الألمنيوم والبلاستيك", cooling: "معدن سائل على المعالج، نظام بـ 3 مراوح" }
        }
    },
    {
        id: 9, name: "HP PAVILION 15", image: "laptops/laptop9.webp", price: "6.300", currency: "DH", stock: 1,
        chips: ["RTX 3050Ti", "RYZEN 5-5600H", "FHD"],
        sub_specs_fr: "16GB DDR4 • 512GB SSD • 15\" FHD", sub_specs_ar: "16GB DDR4 • 512GB SSD • 15\" FHD",
        specs: {
            fr: { cpu: "AMD Ryzen 5 5600H (6 Cores / 12 Threads, up to 4.2GHz, 16MB L3 Cache)", gpu: "NVIDIA RTX 3050 Ti 4GB (2,560 CUDA Cores, 20 RT Cores, 80 Tensor Cores, DLSS 2.0)", ram: "16GB DDR4-3200MHz", storage: "512GB PCIe 3.0 NVMe SSD", display: "15.6\" FHD (1920x1080) 60Hz IPS, 45% NTSC, 250 nits", material: "Standard Polycarbonate Chassis", cooling: "Dual Fans HP Pavilion Cooling System" },
            ar: { cpu: "AMD Ryzen 5 5600H (6 نواة / 12 مسار، حتى 4.2 جيجاهرتز، 16 ميجابايت L3)", gpu: "NVIDIA RTX 3050 Ti 4GB (2,560 نواة CUDA، 20 نواة RT، 80 نواة Tensor، DLSS 2.0)", ram: "16GB DDR4-3200MHz", storage: "512GB PCIe 3.0 NVMe SSD", display: "15.6\" FHD (1920x1080) 60Hz IPS، 45% NTSC، 250 شمعة", material: "هيكل قياسي من البولي كربونات", cooling: "نظام تبريد HP Pavilion بمراوح مزدوجة" }
        }
    },
    {
        id: 10, name: "ASUS ROG STRIX G17", image: "laptops/laptop10.webp", price: "6.700", currency: "DH", stock: 1,
        chips: ["RTX 3050", "RYZEN 7-4800H", "144HZ"],
        sub_specs_fr: "16GB DDR4 • 512GB SSD • 17\" FHD", sub_specs_ar: "16GB DDR4 • 512GB SSD • 17\" FHD",
        specs: {
            fr: { cpu: "AMD Ryzen 7 4800H (8 Cores / 16 Threads, up to 4.2GHz, 8MB L3 Cache)", gpu: "NVIDIA RTX 3050 4GB (2,560 CUDA Cores, 20 RT Cores, 80 Tensor Cores, DLSS 2.0)", ram: "16GB DDR4-3200MHz", storage: "512GB PCIe 3.0 NVMe SSD", display: "17.3\" FHD (1920x1080) 144Hz IPS, 45% NTSC, 250 nits", material: "Plastic Polycarbonate Chassis", cooling: "ROG Intelligent Cooling Dual Fans" },
            ar: { cpu: "AMD Ryzen 7 4800H (8 نواة / 16 مسار، حتى 4.2 جيجاهرتز، 8 ميجابايت L3)", gpu: "NVIDIA RTX 3050 4GB (2,560 نواة CUDA، 20 نواة RT، 80 نواة Tensor، DLSS 2.0)", ram: "16GB DDR4-3200MHz", storage: "512GB PCIe 3.0 NVMe SSD", display: "17.3\" FHD (1920x1080) 144Hz IPS، 45% NTSC، 250 شمعة", material: "هيكل من البلاستيك والبولي كربونات", cooling: "مراوح مزدوجة ROG Intelligent Cooling" }
        }
    }
];

(function () {
    'use strict';

    const REVIEWS_API_URL = "https://script.google.com/macros/s/AKfycbzbl8ukObksehtjaZgLHndEt6EU9ViFRbMC0jZ0aDshvG7k6sgogzUKt2UkQZ-fVQeccw/exec";

    const TRANSLATIONS = {
        fr: {
            nav_home: "Accueil", nav_laptops: "Laptops", nav_promos: "Promotions", nav_reviews: "Avis", nav_contact: "Contact",
            whatsapp: "WhatsApp", hero_title1: "PERFORMANCE EXTRÊME.", hero_title2: "PRIX IMBATTABLES.",
            hero_sub: "Les meilleurs laptops gaming au Maroc. Livraison partout, paiement à la livraison.",
            hero_cta1: "Voir les laptops", hero_cta2: "Commander sur WhatsApp",
            products_tag: "🔥 STOCK DISPONIBLE", products_title1: "Laptops Gaming", products_title2: "Disponibles",
            badge_condition: "Comme neuf", badge_available: "Disponible", currency: "DH", in_stock: "en stock",
            btn_order: "Commander sur WhatsApp", btn_info: "Plus D'information",
            promo_tag: "🔥 OFFRE LIMITÉE", promo_title: "GAMING", promo_badge: "PROMO", promo_cta: "Profiter de l'offre",
            reviews_tag: "⭐ TÉMOIGNAGES", reviews_title1: "Avis des", reviews_title2: "clients",
            reviews_sub: "Partagez votre expérience avec OTTO GAMER STORE.",
            form_title: "Laisser un avis", form_name: "Nom", form_name_ph: "Votre nom", form_rating: "Note",
            form_comment: "Votre expérience", form_comment_ph: "Décrivez votre expérience avec OTTO GAMER STORE...",
            form_submit: "Envoyer l'avis", form_submitting: "Envoi en cours...",
            msg_success: "Merci ! Votre avis a été publié.", msg_error: "Impossible d'envoyer l'avis pour le moment.",
            err_name: "Veuillez entrer votre nom.", err_rating: "Veuillez sélectionner une note.",
            err_comment: "Veuillez décrire votre expérience.", err_long: "Votre commentaire ne doit pas dépasser 300 caractères.",
            reviews_based: "Basé sur", reviews_avis: "avis", reviews_empty: "Aucun avis publié pour le moment.",
            reviews_unavailable: "Avis indisponibles pour le moment.", why_tag: "✅ CONFIANCE", why_title1: "Pourquoi choisir",
            why_1_title: "Chaque laptop est testé", why_1_desc: "Nous testons chaque machine rigoureusement avant de la mettre en vente.",
            why_2_title: "Photos réelles du produit", why_2_desc: "Ce que tu vois sur les photos est exactement ce que tu reçois.",
            why_3_title: "Livraison partout au Maroc", why_3_desc: "Casablanca, Rabat, Marrakech, Tanger, Fès… partout.",
            why_4_title: "Paiement à la livraison", why_4_desc: "Tu ne paies qu'à la réception. Zéro risque pour toi.",
            why_5_title: "Réponse rapide sur WhatsApp", why_5_desc: "Questions, conseils, commandes — on répond vite sur WhatsApp.",
            contact_tag: "📱 CONTACT", contact_title: "Contact",
            contact_text: "Pour commander ou demander plus d'informations, contactez OTTO GAMER STORE sur WhatsApp ou par e-mail.",
            contact_whatsapp: "WhatsApp", contact_email: "E-mail",
            footer_desc: "Laptops gaming performants au Maroc. Livraison partout, paiement à la livraison.",
            footer_nav: "Navigation", footer_info: "Informations", footer_delivery: "Livraison partout au Maroc",
            footer_payment: "Paiement à la livraison", footer_gaming: "Ordinateurs Gaming", footer_verified: "Produits vérifiés",
            footer_contact: "Contact", footer_whatsapp: "WhatsApp", footer_email: "E-mail",
            footer_copy: "© 2026 OTTO GAMER STORE. Tous droits réservés.", lang_btn: "عربي"
        },
        ar: {
            nav_home: "الرئيسية", nav_laptops: "لابتوبات", nav_promos: "عروض", nav_reviews: "آراء", nav_contact: "تواصل",
            whatsapp: "واتساب", hero_title1: "أداء خارق.", hero_title2: "أسعار لا تُقهر.",
            hero_sub: "أفضل لابتوبات جيمينغ في المغرب. توصيل لجميع المدن، الدفع عند الاستلام.",
            hero_cta1: "عرض اللابتوبات", hero_cta2: "اطلب عبر واتساب",
            products_tag: "🔥 متوفر في المخزون", products_title1: "لابتوبات جيمينغ", products_title2: "متوفرة",
            badge_condition: "كالجديد", badge_available: "متوفر", currency: "درهم", in_stock: "في المخزون",
            btn_order: "اطلب عبر واتساب", btn_info: "المزيد من المعلومات",
            promo_tag: "🔥 عرض محدود", promo_title: "جيمينغ", promo_badge: "عرض", promo_cta: "استفد من العرض",
            reviews_tag: "⭐ آراء العملاء", reviews_title1: "آراء", reviews_title2: "العملاء",
            reviews_sub: "شارك تجربتك مع أوتو جيمر ستور.",
            form_title: "اترك تقييم", form_name: "الاسم", form_name_ph: "اسمك", form_rating: "التقييم",
            form_comment: "تجربتك", form_comment_ph: "صف تجربتك مع أوتو جيمر ستور...",
            form_submit: "إرسال التقييم", form_submitting: "جارٍ الإرسال...",
            msg_success: "شكراً! تم نشر تقييمك.", msg_error: "تعذر إرسال التقييم حالياً.",
            err_name: "يرجى إدخال اسمك.", err_rating: "يرجى اختيار تقييم.",
            err_comment: "يرجى وصف تجربتك.", err_long: "يجب ألا يتجاوز تعليقك 300 حرف.",
            reviews_based: "بناءً على", reviews_avis: "تقييم", reviews_empty: "لا توجد تقييمات منشورة حالياً.",
            reviews_unavailable: "التقييمات غير متوفرة حالياً.", why_tag: "✅ ثقة", why_title1: "لماذا تختار",
            why_1_title: "كل لابتوب يتم اختباره", why_1_desc: "نختبر كل جهاز بدقة قبل وضعه للبيع.",
            why_2_title: "صور حقيقية للمنتج", why_2_desc: "ما تراه على الصور هو بالضبط ما تستلمه.",
            why_3_title: "توصيل لجميع أنحاء المغرب", why_3_desc: "الدار البيضاء، الرباط، مراكش، طنجة، فاس... كل المدن.",
            why_4_title: "الدفع عند الاستلام", why_4_desc: "أنت تدفع فقط عند الاستلام. صفر مخاطرة.",
            why_5_title: "رد سريع على واتساب", why_5_desc: "أسئلة، نصائح، طلبات — نرد بسرعة على واتساب.",
            contact_tag: "📱 تواصل", contact_title: "تواصل",
            contact_text: "للطلب أو لمعرفة المزيد، تواصل مع أوتو جيمر ستور عبر واتساب أو البريد الإلكتروني.",
            contact_whatsapp: "واتساب", contact_email: "بريد إلكتروني",
            footer_desc: "لابتوبات جيمينغ عالية الأداء في المغرب. توصيل لجميع المدن، الدفع عند الاستلام.",
            footer_nav: "التنقل", footer_info: "معلومات", footer_delivery: "توصيل لجميع أنحاء المغرب",
            footer_payment: "الدفع عند الاستلام", footer_gaming: "حواسيب جيمينغ", footer_verified: "منتجات مُتحقق منها",
            footer_contact: "تواصل", footer_whatsapp: "واتساب", footer_email: "بريد إلكتروني",
            footer_copy: "© 2026 أوتو جيمر ستور. جميع الحقوق محفوظة.", lang_btn: "FR"
        }
    };

    const SPEC_LABELS = {
        fr: { cpu: "Processeur (CPU)", gpu: "Carte Graphique (GPU)", ram: "Mémoire (RAM)", storage: "Stockage", display: "Écran", material: "Châssis & Matériaux", cooling: "Refroidissement" },
        ar: { cpu: "المعالج (CPU)", gpu: "كارت الشاشة (GPU)", ram: "الذاكرة (RAM)", storage: "التخزين", display: "الشاشة", material: "الخامات والهيكل", cooling: "نظام التبريد" }
    };

    var currentLang = localStorage.getItem('otto_lang') || 'fr';

    // DOM References
    const header = document.getElementById('header');
    const nav = document.getElementById('nav');
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.querySelectorAll('.nav-link');
    const productsGrid = document.getElementById('productsGrid');
    const laptopModal = document.getElementById('laptopModal');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const modalImage = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    const modalSpecs = document.getElementById('modalSpecs');
    const modalOrderLink = document.getElementById('modalOrderLink');
    const langSwitcher = document.getElementById('langSwitcher');
    const langBtns = document.querySelectorAll('.lang-btn');

    // Language Switcher
    function applyLanguage(lang) {
        currentLang = lang;
        localStorage.setItem('otto_lang', lang);
        document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
        document.documentElement.setAttribute('lang', lang);
        document.body.classList.toggle('lang-ar', lang === 'ar');
        
        var t = TRANSLATIONS[currentLang] || TRANSLATIONS['fr'];
        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            var key = el.getAttribute('data-i18n');
            if (t[key]) el.textContent = t[key];
        });
        document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
            var key = el.getAttribute('data-i18n-placeholder');
            if (t[key]) el.setAttribute('placeholder', t[key]);
        });
        if (langSwitcher) langSwitcher.className = 'lang-switcher ' + lang;
        if (langBtns.length) langBtns.forEach(b => b.classList.toggle('active', b.getAttribute('data-lang') === lang));
        
        renderProducts();
        if (typeof fetchReviews === 'function') fetchReviews();
    }

    if (langSwitcher) {
        langSwitcher.addEventListener('click', function (e) {
            var btn = e.target.closest('.lang-btn');
            if (btn) {
                var next = btn.getAttribute('data-lang');
                if (next !== currentLang) applyLanguage(next);
            }
        });
    }

    // Dynamic Laptops & Modal
    function renderProducts() {
        if (!productsGrid) return;
        let html = '';
        var t = TRANSLATIONS[currentLang] || TRANSLATIONS['fr'];
        
        LAPTOPS.forEach(function(laptop, index) {
            var chipsHtml = laptop.chips.map(function(chip, idx) {
                var chipClass = idx === 0 ? 'spec-chip--red' : (idx % 2 === 0 ? 'spec-chip--purple' : 'spec-chip--cyan');
                return '<span class="spec-chip ' + chipClass + '">' + chip + '</span>';
            }).join('');

            var subSpecs = currentLang === 'ar' ? laptop.sub_specs_ar : laptop.sub_specs_fr;

            html +=
                '<div class="product-card reveal" data-delay="' + (index * 100) + '">' +
                    '<div class="product-card-glow"></div><div class="product-card-accent"></div>' +
                    '<div class="product-img-wrap">' +
                        '<img src="' + laptop.image + '" alt="' + laptop.name + '" loading="lazy">' +
                        '<div class="product-badge-condition">' + t.badge_condition + '</div>' +
                        '<div class="product-badge-status"><span class="status-dot"></span> ' + t.badge_available + '</div>' +
                    '</div>' +
                    '<div class="product-body">' +
                        '<h3 class="product-name">' + laptop.name + '</h3>' +
                        '<div class="spec-chips">' + chipsHtml + '</div>' +
                        '<div class="product-sub-specs">' + subSpecs + '</div>' +
                        '<div class="product-footer">' +
                            '<div class="product-price"><span class="price-amount">' + laptop.price + '</span> <span class="price-currency">' + t.currency + '</span></div>' +
                            '<div class="product-stock">' + laptop.stock + ' ' + t.in_stock + '</div>' +
                        '</div>' +
                        '<button class="btn btn-card btn-card-full" data-laptop-id="' + laptop.id + '"><span>' + t.btn_info + '</span></button>' +
                    '</div>' +
                '</div>';
        });
        
        productsGrid.innerHTML = html;
        if (typeof revealObserver !== 'undefined') {
            document.querySelectorAll('.product-card.reveal').forEach(el => revealObserver.observe(el));
        } else {
            // Failsafe if observer is missing
            document.querySelectorAll('.product-card.reveal').forEach(el => el.classList.add('visible'));
        }

        document.querySelectorAll('[data-laptop-id]').forEach(function(btn) {
            btn.addEventListener('click', function() {
                openLaptopModal(parseInt(this.getAttribute('data-laptop-id')));
            });
        });
    }

    function openLaptopModal(id) {
        if (!laptopModal) return;
        var laptop = LAPTOPS.find(l => l.id === id);
        if (!laptop) return;

        var labels = SPEC_LABELS[currentLang] || SPEC_LABELS['fr'];
        var t = TRANSLATIONS[currentLang] || TRANSLATIONS['fr'];
        var specs = laptop.specs[currentLang] || laptop.specs['fr'];
        
        if (modalImage) { modalImage.src = laptop.image; modalImage.alt = laptop.name; }
        if (modalTitle) modalTitle.textContent = laptop.name;

        var specsHtml = '';
        for (var key in specs) {
            if (specs.hasOwnProperty(key) && labels[key]) {
                var isHighlight = (key === 'cpu' || key === 'gpu') ? ' highlight' : '';
                specsHtml += '<div class="spec-row"><span class="spec-label">' + labels[key] + '</span><span class="spec-value' + isHighlight + '">' + specs[key] + '</span></div>';
            }
        }
        if (modalSpecs) modalSpecs.innerHTML = specsHtml;

        var waMsg = currentLang === 'ar' 
            ? 'مرحباً، أريد طلب: ' + laptop.name + ' بسعر ' + laptop.price + ' ' + t.currency
            : 'Bonjour, je souhaite commander: ' + laptop.name + ' à ' + laptop.price + ' ' + t.currency;
        if (modalOrderLink) modalOrderLink.href = 'https://wa.me/212616662613?text=' + encodeURIComponent(waMsg);

        laptopModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLaptopModal() {
        if (laptopModal) laptopModal.classList.remove('active');
        document.body.style.overflow = '';
    }

    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeLaptopModal);
    if (laptopModal) laptopModal.addEventListener('click', e => { if (e.target === laptopModal) closeLaptopModal(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && laptopModal && laptopModal.classList.contains('active')) closeLaptopModal(); });

    // Mobile Menu
    var overlay = document.createElement('div');
    overlay.className = 'nav-overlay';
    document.body.appendChild(overlay);
    overlay.addEventListener('click', closeMenu);

    function openMenu() { if(menuToggle && nav) { menuToggle.classList.add('open'); nav.classList.add('open'); overlay.classList.add('visible'); document.body.style.overflow = 'hidden'; } }
    function closeMenu() { if(menuToggle && nav) { menuToggle.classList.remove('open'); nav.classList.remove('open'); overlay.classList.remove('visible'); document.body.style.overflow = ''; } }
    if (menuToggle) menuToggle.addEventListener('click', () => nav.classList.contains('open') ? closeMenu() : openMenu());
    navLinks.forEach(link => link.addEventListener('click', closeMenu));

    // Scroll & Reveal
    function onScroll() { if(header) header.classList.toggle('scrolled', (window.scrollY || window.pageYOffset) > 50); }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    var sections = document.querySelectorAll('section[id]');
    function updateActiveNav() {
        var scrollY = window.scrollY || window.pageYOffset;
        sections.forEach(sec => {
            if (scrollY >= sec.offsetTop - 150 && scrollY < sec.offsetTop + sec.offsetHeight) {
                navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === '#' + sec.id));
            }
        });
    }
    window.addEventListener('scroll', updateActiveNav, { passive: true });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            var targetId = this.getAttribute('href');
            if (targetId === '#') return;
            var target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                window.scrollTo({ top: target.offsetTop - (header ? header.offsetHeight : 0), behavior: 'smooth' });
            }
        });
    });

    // Scroll Reveal Failsafe
    const revealElements = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        window.revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    var delay = parseInt(entry.target.getAttribute('data-delay')) || 0;
                    setTimeout(() => entry.target.classList.add('visible'), delay);
                    observer.unobserve(entry.target);
                }
            });
        }, { rootMargin: '0px 0px -40px 0px', threshold: 0.1 });
        revealElements.forEach(el => window.revealObserver.observe(el));
    } else {
        revealElements.forEach(el => el.classList.add('visible')); // Fallback for old browsers
    }

    // Hero Particles
    var heroParticlesContainer = document.getElementById('heroParticles');
    if (heroParticlesContainer) {
        var colors = ['#7b2cff', '#ff173d', '#18f0ff'];
        for (var i = 0; i < 30; i++) {
            var p = document.createElement('div');
            p.className = 'hero-particle';
            var size = Math.random() * 3 + 1;
            var color = colors[Math.floor(Math.random() * colors.length)];
            p.style.cssText = `width:${size}px;height:${size}px;left:${Math.random()*100}%;background:${color};box-shadow:0 0 ${size*3}px ${color}`;
            p.style.animationDuration = (Math.random() * 8 + 6) + 's';
            p.style.animationDelay = (Math.random() * 10) + 's';
            heroParticlesContainer.appendChild(p);
        }
    }

    // ============================================
    // REVIEWS SYSTEM (Crash-Proof)
    // ============================================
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
    const starElements = starRating ? starRating.querySelectorAll('.star') : [];

    window.formStartTime = Date.now();
    var selectedRating = 0;

    function updateStarDisplay(rating, isHover) {
        starElements.forEach(star => {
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

    starElements.forEach(star => {
        star.addEventListener('mouseenter', () => updateStarDisplay(parseInt(star.getAttribute('data-value')), true));
        star.addEventListener('click', () => {
            selectedRating = parseInt(star.getAttribute('data-value'));
            if(reviewRating) reviewRating.value = selectedRating;
            updateStarDisplay(selectedRating, false);
        });
    });

    if (starRating) starRating.addEventListener('mouseleave', () => updateStarDisplay(selectedRating, false));
    if (reviewComment) {
        reviewComment.addEventListener('input', function() {
            var len = this.value.length;
            if (charCount) { charCount.textContent = len + '/300'; charCount.style.color = len > 280 ? 'var(--red)' : ''; }
        });
    }

    function showFormMessage(text, type) { if(formMessage) { formMessage.textContent = text; formMessage.className = 'form-message visible ' + type; } }
    function hideFormMessage() { if(formMessage) { formMessage.className = 'form-message'; formMessage.textContent = ''; } }

    function renderStars(rating) {
        var html = '';
        var full = Math.floor(rating);
        var hasHalf = (rating - full) >= 0.25;
        for (var i = 1; i <= 5; i++) {
            if (i <= full) html += '<span>&#9733;</span>';
            else if (i === full + 1 && hasHalf) html += '<span style="opacity:0.5;">&#9733;</span>';
            else html += '<span class="star-empty">&#9733;</span>';
        }
        return html;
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
        if (!reviewsSummary) return;
        var t = TRANSLATIONS[currentLang] || TRANSLATIONS['fr'];
        if (!reviews) { reviewsSummary.innerHTML = '<div class="reviews-summary-error">' + t.reviews_unavailable + '</div>'; return; }
        if (reviews.length === 0) { reviewsSummary.innerHTML = '<div class="reviews-summary-empty">' + t.reviews_empty + '</div>'; return; }
        var total = reviews.reduce((sum, r) => sum + Number(r.rating), 0);
        var avg = total / reviews.length;
        reviewsSummary.innerHTML = '<div class="reviews-summary-number">' + avg.toFixed(1) + '</div><div class="reviews-summary-stars">' + renderStars(avg) + '</div><div class="reviews-summary-count">' + t.reviews_based + ' ' + reviews.length + ' ' + t.reviews_avis + '</div>';
    }

    function escapeHtml(str) { var div = document.createElement('div'); div.appendChild(document.createTextNode(str)); return div.innerHTML; }

    function renderReviews(reviews) {
        if (!reviewsList) return;
        var t = TRANSLATIONS[currentLang] || TRANSLATIONS['fr'];
        if (!reviews) { reviewsList.innerHTML = '<div class="reviews-error">' + t.reviews_unavailable + '</div>'; return; }
        if (reviews.length === 0) { reviewsList.innerHTML = '<div class="reviews-empty">' + t.reviews_empty + '</div>'; return; }
        var html = '';
        reviews.slice().reverse().forEach(review => {
            html += '<div class="review-card"><div class="review-card-header"><span class="review-card-name">' + escapeHtml(review.name || 'Anonyme') + '</span><span class="review-card-date">' + formatDate(review.date) + '</span></div><div class="review-card-stars">' + renderStars(Number(review.rating)) + '</div><div class="review-card-comment">' + escapeHtml(review.comment || '') + '</div></div>';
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
            method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(formData), redirect: 'follow'
        });
        if (!response.ok) throw new Error('HTTP ' + response.status);
        var data = await response.json();
        if (data.error) throw new Error(data.error);
        return data;
    }

    if (reviewForm) {
        reviewForm.addEventListener('submit', async function (e) {
            e.preventDefault();
            hideFormMessage();
            var t = TRANSLATIONS[currentLang] || TRANSLATIONS['fr'];
            if (reviewHoneypot && reviewHoneypot.value) return;
            var name = reviewName.value.trim();
            if (!name) { showFormMessage(t.err_name, 'error'); reviewName.focus(); return; }
            var rating = parseInt(reviewRating.value);
            if (!rating || rating < 1 || rating > 5) { showFormMessage(t.err_rating, 'error'); return; }
            var comment = reviewComment.value.trim();
            if (!comment) { showFormMessage(t.err_comment, 'error'); reviewComment.focus(); return; }
            if (comment.length > 300) { showFormMessage(t.err_long, 'error'); return; }
            
            if (reviewSubmit) { reviewSubmit.disabled = true; var spanEl = reviewSubmit.querySelector('span'); if (spanEl) spanEl.textContent = t.form_submitting; }
            
            try {
                await submitReview({ name: name, rating: rating, comment: comment, website: reviewHoneypot.value, submittedAt: window.formStartTime });
                showFormMessage(t.msg_success, 'success');
                reviewForm.reset();
                selectedRating = 0;
                if(reviewRating) reviewRating.value = '0';
                updateStarDisplay(0, false);
                if (charCount) charCount.textContent = '0/300';
                window.formStartTime = Date.now();
                fetchReviews();
            } catch (err) {
                console.warn('Review submit error:', err);
                showFormMessage(t.msg_error, 'error');
            } finally {
                if (reviewSubmit) { reviewSubmit.disabled = false; var spanEl2 = reviewSubmit.querySelector('span'); if (spanEl2) spanEl2.textContent = t.form_submit; }
            }
        });
    }

    // INIT
    applyLanguage(currentLang);
    fetchReviews();

    window.addEventListener('load', () => {
        setTimeout(() => {
            document.querySelectorAll('.hero .reveal').forEach(el => el.classList.add('visible'));
        }, 200);
    });

})();