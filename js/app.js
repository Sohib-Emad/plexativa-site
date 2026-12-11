(function () {
    "use strict";

    const WHATSAPP_USER = "plexativa";
    const EMAIL = "plexativa@gmail.com";
    const d = document;
    const h = d.documentElement;
    const langBtn = d.getElementById("lang");
    const wa = d.getElementById("wa");
    const burger = d.getElementById("burger");
    const menu = d.getElementById("mobile-menu");
    const form = d.getElementById("contact-form");
    const status = d.getElementById("form-status");
    let current = "en";

    const TEAM_TREE = [
        {
            roleEn: "Founder & CEO",
            roleAr: "المؤسس والرئيس التنفيذي",
            members: [
                {
                    nameEn: "Abdulbaqi Nour",
                    nameAr: "عبد الباقي نور",
                    image: "assets/team-abdulbaqi-560.webp",
                    imageSrcSet: "assets/team-abdulbaqi-400.webp 400w, assets/team-abdulbaqi-560.webp 560w"
                },
                {
                    nameEn: "Sohib Emad",
                    nameAr: "صهيب عماد",
                    image: "assets/team-sohib-560.webp",
                    imageSrcSet: "assets/team-sohib-400.webp 400w, assets/team-sohib-560.webp 560w"
                }
            ]
        },
        {
            roleEn: "Head of Web",
            roleAr: "رئيس قسم الويب",
            members: [
                {
                    nameEn: "Ahmad Abdallah",
                    nameAr: "أحمد عبد الله",
                    image: "assets/team-ahmad-560.webp",
                    imageSrcSet: "assets/team-ahmad-400.webp 400w, assets/team-ahmad-560.webp 560w"
                }
            ]
        },
        {
            roleEn: "AI Engineer",
            roleAr: "مهندس ذكاء اصطناعي",
            members: [
                {
                    nameEn: "Dyaa Abdullah",
                    nameAr: "ضياء عبد الله",
                    image: "assets/team-ai-dyaa.webp",
                    imageSrcSet: "assets/team-ai-dyaa.webp 400w, assets/team-ai-dyaa.webp 560w"
                }
            ]
        }
    ];

    const META = {
        en: {
            title: "Plexativa | Software Studio",
            description: "Plexativa is a software studio building websites, mobile apps and custom systems — designed and engineered end to end by one focused team.",
            short: "Websites, mobile apps and custom systems, designed and engineered end to end by one focused team.",
            locale: "en_US",
            greeting: "Hello Plexativa,",
            wa: "Hello Plexativa, I would like to discuss a project.",
            waSent: "Opening WhatsApp…",
            mailSent: "Opening your email app…",
            mailSubject: "Project inquiry — Plexativa",
            labels: { name: "Name", email: "Email", type: "Project type", message: "Project details" },
            types: { website: "Website", mobile: "Mobile app", system: "Custom system", other: "Something else" },
            menuOpen: "Open menu",
            menuClose: "Close menu",
            switchTo: "العربية — switch to Arabic",
            waLabel: "WhatsApp us — chat with Plexativa"
        },
        ar: {
            title: "بليكساتيفا | استوديو برمجيات",
            description: "بليكساتيفا استوديو برمجيات بيبني مواقع وتطبيقات موبايل وأنظمة مخصصة — تصميم وتنفيذ من الأول للآخر على إيد فريق واحد.",
            short: "مواقع وتطبيقات موبايل وأنظمة مخصصة، من التصميم للتنفيذ بالكامل على إيد فريق واحد متخصص.",
            locale: "ar_AR",
            greeting: "أهلا بليكساتيفا،",
            wa: "أهلا بليكساتيفا، عايز أتكلم معاكم بخصوص مشروع.",
            waSent: "بنفتح واتساب…",
            mailSent: "بنفتح تطبيق الإيميل…",
            mailSubject: "استفسار عن مشروع — بليكساتيفا",
            labels: { name: "الاسم", email: "الإيميل", type: "نوع المشروع", message: "تفاصيل المشروع" },
            types: { website: "موقع", mobile: "تطبيق موبايل", system: "نظام مخصص", other: "حاجة تانية" },
            menuOpen: "فتح القائمة",
            menuClose: "إغلاق القائمة",
            switchTo: "English — التبديل إلى الإنجليزية",
            waLabel: "كلمنا واتساب — تواصل مع بليكساتيفا"
        }
    };

    function meta() { return META[current]; }

    function setMeta(selector, value) {
        const el = d.querySelector(selector);
        if (el) el.setAttribute("content", value);
    }

    function renderTeam(lang) {
        const container = d.getElementById("team-container");
        if (!container) return;

        const label = lang === "ar" ? "هيكل الفريق" : "Team structure";

        const renderMember = (member, role) => {
            const name = lang === "ar" ? member.nameAr : member.nameEn;
            return '<article class="member">' +
                '<img src="' + member.image + '" srcset="' + member.imageSrcSet + '" alt="' + name + '" loading="lazy" decoding="async">' +
                '<div class="member-body">' +
                '<h3>' + name + '</h3>' +
                '<p class="member-role">' + role + '</p>' +
                '</div>' +
                '</article>';
        };

        const tiers = TEAM_TREE.map((tier, index) => {
            const role = lang === "ar" ? tier.roleAr : tier.roleEn;
            const branch = tier.members.length > 1;
            const nodes = tier.members.map((member) =>
                '<div class="tree-node">' + renderMember(member, role) + '</div>'
            ).join('');
            const link = index === 0 ? '' :
                '<div class="tree-link' + (TEAM_TREE[index - 1].members.length > 1 ? ' tree-link--branch' : '') + '" aria-hidden="true"></div>';

            return link +
                '<div class="tree-tier">' +
                '<p class="tree-caption"><span>' + role + '</span></p>' +
                '<div class="tree-row ' + (branch ? 'tree-row--branch' : 'tree-row--single') + '">' + nodes + '</div>' +
                '</div>';
        }).join('');

        container.innerHTML =
            '<div class="team-tree" role="group" aria-label="' + label + '">' + tiers + '</div>';
    }

    function syncUrl(lang) {
        try {
            const url = new URL(location.href);
            if (lang === "ar") url.searchParams.set("lang", "ar");
            else url.searchParams.delete("lang");
            history.replaceState(null, "", url.pathname + (url.searchParams.toString() ? "?" + url.searchParams.toString() : "") + url.hash);
        } catch (e) { /* older browsers */ }
    }

    function closeMenu() {
        menu.hidden = true;
        burger.setAttribute("aria-expanded", "false");
        burger.setAttribute("aria-label", meta().menuOpen);
    }

    function apply(lang, opts) {
        opts = opts || {};
        current = lang === "ar" ? "ar" : "en";
        const m = meta();

        h.lang = current;
        h.dir = current === "ar" ? "rtl" : "ltr";

        d.querySelectorAll("[data-en]").forEach(function (el) {
            el.textContent = el.getAttribute("data-" + current);
        });
        d.querySelectorAll("[data-en-placeholder]").forEach(function (el) {
            el.setAttribute("placeholder", el.getAttribute("data-" + current + "-placeholder"));
        });

        renderTeam(current);

        const logoControl = d.querySelector(".logo-wrap");
        if (logoControl) {
            logoControl.setAttribute("aria-label", current === "ar" ? "إعادة تشغيل حركة الشعار" : "Replay logo animation");
        }

        langBtn.textContent = current === "ar" ? "English" : "العربية";
        langBtn.setAttribute("aria-label", m.switchTo);

        d.title = m.title;
        setMeta("#meta-description", m.description);
        setMeta("#og-title", m.title);
        setMeta("#og-description", m.short);
        setMeta("#og-locale", m.locale);
        setMeta("#tw-title", m.title);
        setMeta("#tw-description", m.short);

        wa.href = "https://wa.me/" + WHATSAPP_USER + "?text=" + encodeURIComponent(m.wa);
        wa.setAttribute("aria-label", m.waLabel);

        burger.setAttribute("aria-label", burger.getAttribute("aria-expanded") === "true" ? m.menuClose : m.menuOpen);
        status.textContent = "";

        try { localStorage.setItem("plx-lang", current); } catch (e) { }
        if (opts.updateUrl !== false) syncUrl(current);
    }

    langBtn.addEventListener("click", function () {
        apply(current === "ar" ? "en" : "ar");
    });

    // Mobile menu
    burger.addEventListener("click", function () {
        const open = menu.hidden;
        menu.hidden = !open;
        burger.setAttribute("aria-expanded", open ? "true" : "false");
        burger.setAttribute("aria-label", open ? meta().menuClose : meta().menuOpen);
        if (open) {
            const first = menu.querySelector("a");
            if (first) first.focus();
        }
    });

    menu.addEventListener("click", function (e) {
        if (e.target.closest("a")) closeMenu();
    });

    d.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && !menu.hidden) {
            closeMenu();
            burger.focus();
        }
    });

    d.addEventListener("click", function (e) {
        if (!menu.hidden && !e.target.closest("#nav")) closeMenu();
    });

    const mq = window.matchMedia("(min-width: 861px)");
    const onWide = function (e) { if (e.matches) closeMenu(); };
    if (mq.addEventListener) mq.addEventListener("change", onWide);
    else if (mq.addListener) mq.addListener(onWide);

    // Contact form → WhatsApp or email, no backend needed
    form.addEventListener("submit", function (e) {
        e.preventDefault();
        if (!form.reportValidity()) return;

        const m = meta();
        const name = form.elements.name.value.trim();
        const email = form.elements.email.value.trim();
        const type = m.types[form.elements.type.value] || form.elements.type.value;
        const message = form.elements.message.value.trim();
        const channel = e.submitter ? e.submitter.value : "whatsapp";

        const lines = [
            m.greeting,
            m.labels.name + ": " + name
        ];
        if (email) lines.push(m.labels.email + ": " + email);
        lines.push(m.labels.type + ": " + type);
        lines.push(m.labels.message + ": " + message);

        if (channel === "email") {
            const subject = encodeURIComponent(m.mailSubject + (name ? " — " + name : ""));
            const body = encodeURIComponent(lines.join("\n"));
            status.textContent = m.mailSent;
            location.href = "mailto:" + EMAIL + "?subject=" + subject + "&body=" + body;
        } else {
            const text = encodeURIComponent(lines.join("\n"));
            status.textContent = m.waSent;
            window.open("https://wa.me/" + WHATSAPP_USER + "?text=" + text, "_blank", "noopener");
        }
    });

    // Integrated hero logo motion: pointer-tracked light, hover lift,
    // press feedback, and a full glass intro replay on click or keyboard.
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const heroLogo = d.querySelector(".logo-wrap");

    if (heroLogo) {
        function replayGlow() {
            if (reduceMotion.matches) return;
            d.body.classList.add("no-glow");
            void heroLogo.offsetWidth;
            d.body.classList.remove("no-glow");
        }

        function resetPointer() {
            heroLogo.style.setProperty("--px", "48%");
            heroLogo.style.setProperty("--py", "26%");
            heroLogo.style.setProperty("--tilt-x", "0deg");
            heroLogo.style.setProperty("--tilt-y", "0deg");
        }

        heroLogo.addEventListener("click", replayGlow);
        heroLogo.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " " || event.key === "Spacebar") {
                event.preventDefault();
                replayGlow();
            }
        });

        if (!reduceMotion.matches) {
            heroLogo.addEventListener("pointermove", (event) => {
                if (reduceMotion.matches || event.pointerType === "touch") return;
                const box = heroLogo.getBoundingClientRect();
                const x = Math.min(100, Math.max(0, ((event.clientX - box.left) / box.width) * 100));
                const y = Math.min(100, Math.max(0, ((event.clientY - box.top) / box.height) * 100));
                heroLogo.style.setProperty("--px", x.toFixed(1) + "%");
                heroLogo.style.setProperty("--py", y.toFixed(1) + "%");
                heroLogo.style.setProperty("--tilt-x", ((50 - y) * 0.10).toFixed(2) + "deg");
                heroLogo.style.setProperty("--tilt-y", ((x - 50) * 0.12).toFixed(2) + "deg");
            });
            heroLogo.addEventListener("pointerleave", resetPointer);
            heroLogo.addEventListener("blur", resetPointer);
        }

        // The logo now lives below the fold. Replay the glass intro when it
        // first enters the viewport, instead of burning it on page load.
        if ("IntersectionObserver" in window) {
            const logoObserver = new IntersectionObserver((entries) => {
                if (entries.some((entry) => entry.isIntersecting)) {
                    logoObserver.disconnect();
                    replayGlow();
                }
            }, { threshold: 0.35 });
            logoObserver.observe(heroLogo);
        }
    }

    // Footer year
    const year = d.getElementById("year");
    if (year) year.textContent = String(new Date().getFullYear());

    // Initial language: stored choice → URL → legacy #ar
    let stored = null;
    try { stored = localStorage.getItem("plx-lang"); } catch (e) { }
    const params = new URLSearchParams(location.search);
    const initial = stored === "ar" || stored === "en" ? stored
        : params.get("lang") === "ar" || location.hash === "#ar" ? "ar"
            : "en";

    apply(initial);

    // Remove the legacy #ar hash so it does not break anchor links
    if (location.hash === "#ar") {
        try {
            history.replaceState(null, "", location.pathname + location.search);
        } catch (e) { }
    }
})();
