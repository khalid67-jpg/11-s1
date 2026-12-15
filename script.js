const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", function () {
        const isOpen = navMenu.classList.toggle("active");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navMenu.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            navMenu.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });

    document.addEventListener("click", function (event) {
        if (!navMenu.contains(event.target) && !menuToggle.contains(event.target)) {
            navMenu.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        }
    });
}

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let lenis = null;

if (!reduceMotion && typeof Lenis !== "undefined") {
    lenis = new Lenis({
        duration: 1.15,
        smoothWheel: true,
        smoothTouch: false,
        wheelMultiplier: 0.9,
        touchMultiplier: 1
    });

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
        link.addEventListener("click", function (event) {
            const href = link.getAttribute("href");
            const target = href === "#" ? null : document.querySelector(href);

            if (!target) return;

            event.preventDefault();
            lenis.scrollTo(target, {
                offset: -72,
                duration: 1.2
            });
        });
    });
}

if (!reduceMotion && typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);

    if (lenis) {
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add(function (time) {
            lenis.raf(time * 1000);
        });
        gsap.ticker.lagSmoothing(0);
    }

    function splitTitleWords(element) {
        if (element.dataset.wordsSplit === "true") return [];

        const originalText = element.textContent.trim();
        const words = originalText.split(/\s+/);
        const animatedWords = [];

        element.dataset.wordsSplit = "true";
        element.setAttribute("aria-label", originalText);
        element.textContent = "";

        words.forEach(function (word, index) {
            const mask = document.createElement("span");
            const inner = document.createElement("span");

            mask.className = "word-mask";
            inner.className = "word-inner";
            inner.textContent = word;

            mask.appendChild(inner);
            element.appendChild(mask);
            animatedWords.push(inner);

            if (index < words.length - 1) {
                element.appendChild(document.createTextNode(" "));
            }
        });

        return animatedWords;
    }

    document.querySelectorAll("h1, h2").forEach(function (title) {
        const words = splitTitleWords(title);

        if (!words.length) return;

        const animation = {
            yPercent: 0,
            opacity: 1,
            rotate: 0,
            duration: title.tagName === "H1" ? 0.9 : 0.75,
            stagger: 0.07,
            ease: "power3.out",
            delay: title.tagName === "H1" ? 0.2 : 0
        };

        if (title.tagName !== "H1") {
            animation.scrollTrigger = {
                trigger: title,
                start: "top 88%",
                once: true
            };
        }

        gsap.fromTo(words,
            {
                yPercent: 115,
                opacity: 0,
                rotate: 2
            },
            animation
        );
    });

    const revealTargets = document.querySelectorAll(
        ".hero-text > p, .hero-actions, .hero-visual, .material-card, " +
        ".lesson-content > p, .lesson-note, .info-box, .file-list, " +
        ".process-flow, .crud-list > div, .role-card, .relation-diagram, " +
        ".summary-list > div, .about-text > p"
    );

    revealTargets.forEach(function (element, index) {
        gsap.fromTo(element,
            {
                y: 24,
                opacity: 0
            },
            {
                y: 0,
                opacity: 1,
                duration: 0.7,
                delay: element.classList.contains("material-card") ? (index % 2) * 0.08 : 0,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: element,
                    start: "top 92%",
                    once: true
                }
            }
        );
    });

    window.addEventListener("load", function () {
        ScrollTrigger.refresh();
    });
}
