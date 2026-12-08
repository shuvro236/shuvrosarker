/* =====================================================
   THEME
===================================================== */

const themeToggle = document.getElementById("themeToggle");
const themeLabel = document.getElementById("themeLabel");
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "light" || savedTheme === "dark") {
    document.documentElement.setAttribute("data-theme", savedTheme);
} else if (
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
) {
    document.documentElement.setAttribute("data-theme", "dark");
}

function updateThemeLabel() {
    if (!themeLabel) return;
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    themeLabel.textContent = isDark ? "NIGHT MODE" : "LIGHT MODE";
}

updateThemeLabel();

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        const isDark = document.documentElement.getAttribute("data-theme") === "dark";
        const newTheme = isDark ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", newTheme);
        localStorage.setItem("portfolio-theme", newTheme);
        updateThemeLabel();
    });
}


/* =====================================================
   SCROLL REVEAL
===================================================== */

const reveals = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && reveals.length) {
    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.08 }
    );

    reveals.forEach((section) => revealObserver.observe(section));
} else {
    reveals.forEach((section) => section.classList.add("visible"));
}


/* =====================================================
   ACTIVE SIDEBAR + NAVIGATION
===================================================== */

const sections = Array.from(document.querySelectorAll(".content section[id]"));
const links = Array.from(document.querySelectorAll(".sidebar-nav a[href^='#']"));

let scrollSpyRaf = null;
let manualLockTargetId = null;
let manualLockTimer = null;

function setActiveLinkById(id) {
    if (!id || !links.length) return;
    links.forEach((link) => {
        const isMatch = link.getAttribute("href") === `#${id}`;
        link.classList.toggle("active", isMatch);
        if (isMatch) {
            link.setAttribute("aria-current", "true");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}

function updateActiveSectionOnScroll() {
    scrollSpyRaf = null;
    if (!sections.length || !links.length) return;

    if (manualLockTargetId) {
        const lockedEl = document.getElementById(manualLockTargetId);
        if (lockedEl) {
            const dist = Math.abs(lockedEl.getBoundingClientRect().top - window.innerHeight * 0.2);
            if (dist < 48) {
                manualLockTargetId = null;
            } else {
                setActiveLinkById(manualLockTargetId);
                return;
            }
        } else {
            manualLockTargetId = null;
        }
    }

    const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;

    if (nearBottom) {
        const lastSection = sections[sections.length - 1];
        if (lastSection) setActiveLinkById(lastSection.id);
        return;
    }

    const triggerY = window.innerHeight * 0.25;
    let currentSection = sections[0];

    for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= triggerY) {
            currentSection = section;
        } else {
            break;
        }
    }

    if (currentSection) {
        setActiveLinkById(currentSection.id);
    }
}

function scheduleActiveSectionUpdate() {
    if (scrollSpyRaf === null) {
        scrollSpyRaf = requestAnimationFrame(updateActiveSectionOnScroll);
    }
}

links.forEach((link) => {
    link.addEventListener("click", () => {
        const hash = link.getAttribute("href");
        if (hash && hash.startsWith("#") && hash.length > 1) {
            const targetId = hash.slice(1);
            manualLockTargetId = targetId;
            setActiveLinkById(targetId);

            if (manualLockTimer) clearTimeout(manualLockTimer);
            manualLockTimer = setTimeout(() => {
                manualLockTargetId = null;
                scheduleActiveSectionUpdate();
            }, 900);
        }
    });
});

window.addEventListener("scroll", scheduleActiveSectionUpdate, { passive: true });
window.addEventListener("resize", scheduleActiveSectionUpdate);
updateActiveSectionOnScroll();


/* =====================================================
   MOBILE SIDEBAR
===================================================== */

const mobileMenu = document.getElementById("mobileMenu");
const mobileOverlay = document.getElementById("mobileOverlay");
const sidebar = document.querySelector(".sidebar");

function isMobileMenuOpen() {
    return Boolean(sidebar && sidebar.classList.contains("is-open"));
}

function openMobileMenu() {
    document.body.classList.add("menu-open");
    if (sidebar) sidebar.classList.add("is-open");
    if (mobileMenu) {
        mobileMenu.classList.add("is-open");
        mobileMenu.setAttribute("aria-expanded", "true");
    }
    if (mobileOverlay) mobileOverlay.classList.add("is-visible");
}

function closeMobileMenu() {
    document.body.classList.remove("menu-open");
    if (sidebar) sidebar.classList.remove("is-open");
    if (mobileMenu) {
        mobileMenu.classList.remove("is-open");
        mobileMenu.setAttribute("aria-expanded", "false");
    }
    if (mobileOverlay) mobileOverlay.classList.remove("is-visible");
}

if (mobileMenu) {
    mobileMenu.addEventListener("click", () => {
        if (isMobileMenuOpen()) {
            closeMobileMenu();
        } else {
            openMobileMenu();
        }
    });
}

if (mobileOverlay) {
    mobileOverlay.addEventListener("click", closeMobileMenu);
}

links.forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isMobileMenuOpen()) {
        closeMobileMenu();
        if (mobileMenu) mobileMenu.focus();
    }
});

window.addEventListener("resize", () => {
    if (window.innerWidth >= 1024 && isMobileMenuOpen()) {
        closeMobileMenu();
    }
});


/* =========================================================
   CONTACT CARD — SCROLL CONTROLLED 3D ROTATION
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       ELEMENTS
    ===================================================== */

    const section = document.querySelector(".contact-card-section");
    const card = document.querySelector("#card");
    const shadow = document.querySelector(".card-shadow");

    /* =====================================================
       SAFETY CHECK
    ===================================================== */

    if (!section || !card || !shadow) {
        console.warn("Contact card: required elements not found.");
        return;
    }

    /* =====================================================
       REDUCED MOTION
    ===================================================== */

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    /* =====================================================
       STATE
    ===================================================== */

    let targetRotation = 0;
    let currentRotation = 0;

    let targetShadowScale = 1;
    let currentShadowScale = 1;

    let targetShadowOpacity = 0.75;
    let currentShadowOpacity = 0.75;

    let rafId = null;

    /* =====================================================
       CONFIGURATION
    ===================================================== */

    const ROTATION_START = 0;
    const ROTATION_END = 180;
    const ANIMATION_SPEED = 0.10;
    const EPSILON = 0.001;

    /* =====================================================
       CLAMP
    ===================================================== */

    function clamp(value, min, max) {
        return Math.max(min, Math.min(max, value));
    }

    /* =====================================================
       RENDER TRANSFORMS
    ===================================================== */

    function applyCardTransforms(rotation, scaleX, opacity) {
        card.style.transform = `rotateY(${rotation}deg)`;
        shadow.style.transform = `translateX(-50%) rotateX(70deg) scaleX(${scaleX})`;
        shadow.style.opacity = `${opacity}`;
    }

    /* =====================================================
       UPDATE SCROLL
    ===================================================== */

    function updateScroll() {
        const rect = section.getBoundingClientRect();
        const sectionHeight = section.offsetHeight;
        const viewportHeight = window.innerHeight;
        const scrollDistance = sectionHeight - viewportHeight;

        if (scrollDistance <= 0) {
            targetRotation = ROTATION_START;
            targetShadowScale = 1;
            targetShadowOpacity = 0.75;
        } else {
            const progress = clamp(-rect.top / scrollDistance, 0, 1);

            targetRotation =
                ROTATION_START + (ROTATION_END - ROTATION_START) * progress;

            const radians = (targetRotation * Math.PI) / 180;
            const visibleSurface = Math.abs(Math.cos(radians));

            targetShadowScale = 0.60 + visibleSurface * 0.40;
            targetShadowOpacity = 0.18 + visibleSurface * 0.57;
        }

        if (reducedMotion.matches) {
            currentRotation = ROTATION_START;
            currentShadowScale = 1;
            currentShadowOpacity = 0.70;
            applyCardTransforms(currentRotation, currentShadowScale, currentShadowOpacity);
            return;
        }

        startAnimationLoop();
    }

    /* =====================================================
       ANIMATION LOOP
    ===================================================== */

    function stepAnimation() {
        rafId = null;

        if (reducedMotion.matches) {
            currentRotation = ROTATION_START;
            currentShadowScale = 1;
            currentShadowOpacity = 0.70;
            applyCardTransforms(currentRotation, currentShadowScale, currentShadowOpacity);
            return;
        }

        currentRotation += (targetRotation - currentRotation) * ANIMATION_SPEED;
        currentShadowScale += (targetShadowScale - currentShadowScale) * ANIMATION_SPEED;
        currentShadowOpacity += (targetShadowOpacity - currentShadowOpacity) * ANIMATION_SPEED;

        const isSettled =
            Math.abs(targetRotation - currentRotation) < EPSILON &&
            Math.abs(targetShadowScale - currentShadowScale) < EPSILON &&
            Math.abs(targetShadowOpacity - currentShadowOpacity) < EPSILON;

        if (isSettled) {
            currentRotation = targetRotation;
            currentShadowScale = targetShadowScale;
            currentShadowOpacity = targetShadowOpacity;
        }

        applyCardTransforms(currentRotation, currentShadowScale, currentShadowOpacity);

        if (!isSettled) {
            rafId = requestAnimationFrame(stepAnimation);
        }
    }

    function startAnimationLoop() {
        if (rafId === null && !reducedMotion.matches) {
            rafId = requestAnimationFrame(stepAnimation);
        }
    }

    /* =====================================================
       EVENTS
    ===================================================== */

    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);

    if (typeof reducedMotion.addEventListener === "function") {
        reducedMotion.addEventListener("change", updateScroll);
    }

    /* =====================================================
       INITIALIZE
    ===================================================== */

    updateScroll();

});

/* =========================================================
   PROJECTS — VIEW ALL TOGGLE
========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    const projectsGrid = document.getElementById("projectsGrid");
    const viewAllBtn = document.getElementById("viewAllProjects");

    if (!projectsGrid || !viewAllBtn) return;

    viewAllBtn.addEventListener("click", () => {
        const isExpanded = viewAllBtn.getAttribute("aria-expanded") === "true";
        const nextState = !isExpanded;

        projectsGrid.querySelectorAll(".project--extra").forEach((card) => {
            card.classList.toggle("is-visible", nextState);
        });

        viewAllBtn.setAttribute("aria-expanded", String(nextState));
        viewAllBtn.textContent = nextState ? "Show Less" : "View All";
    });
});