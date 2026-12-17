const CONFIG = {
  name: "Rishi Mehta",
  email: "rishiraj2166@gmail.com",
  githubUsername: "rishiraj2166-spec",
  timeZone: "Asia/Kolkata",
  internshipStart: "2026-11-01",     
  resumePath: "assets/resume.pdf",     
  toastDuration: 2500,            
  maxToasts: 3,
};

function initJsFlag() {
  document.documentElement.classList.add("js");
}
initJsFlag();

// ========== NAVBAR SCROLL STATE ==========
const navbar = document.querySelector(".navbar");
function updateNavbar() {
    if (!navbar) return;
    navbar.classList.toggle("navbar-scrolled", window.scrollY > 50);
}
window.addEventListener("scroll", updateNavbar, { passive: true });
updateNavbar();


// ========== SMOOTH SCROLLING ==========
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function(event) {
        const targetId = this.getAttribute("href");
        const target = targetId === "#" ? document.documentElement : document.querySelector(targetId);
        if (!target) return;
        event.preventDefault();
        const navbarHeight = navbar ? navbar.getBoundingClientRect().height : 0;
        const targetPosition = targetId === "#" ? 0 : target.getBoundingClientRect().top + window.scrollY - navbarHeight - 24;
        window.scrollTo({
            top: Math.max(0, targetPosition),
            behavior: prefersReducedMotion ? "instant" : "smooth"
        });
        history.replaceState(null, "", targetId);
    });
});


// ========== SCROLL PROGRESS BAR ==========
const progressBar = document.createElement("div");
progressBar.className = "scroll-progress";
document.body.appendChild(progressBar);
function updateScrollProgress() {
    const scrollTop = window.scrollY;
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
    progressBar.style.width = `${progress}%`;
}
window.addEventListener("scroll", updateScrollProgress, { passive: true });
window.addEventListener("resize", updateScrollProgress);
updateScrollProgress();


// ========== CUSTOM CURSOR ==========
(() => {
    const cursorDot = document.querySelector(".cursor-dot");
    const cursorRing = document.querySelector(".cursor-ring");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!cursorDot || !cursorRing || !finePointer || reducedMotion) return;
    document.body.classList.add('has-custom-cursor');
    window.addEventListener("pointermove", event => {
        document.documentElement.style.setProperty("--cursor-x", `${event.clientX}px`);
        document.documentElement.style.setProperty("--cursor-y", `${event.clientY}px`);
    }, { passive: true });
})();


// ========== CUSTOM CURSOR HOVER ANIMATION ==========
(() => {
    const cursorRing = document.querySelector(".cursor-ring");
    if (!cursorRing || !document.body.classList.contains("has-custom-cursor")) return;
    const hoverSelector = "a, button, .project-card, [data-cursor='interactive']";
    document.addEventListener("pointerover", event => {
        if (!(event.target instanceof Element)) return;
        if (event.target.closest(hoverSelector)) {
            cursorRing.classList.add("is-hovering");
        }
    });
    document.addEventListener("pointerout", event => {
        if (!(event.target instanceof Element)) return;
        const leavingElement = event.target.closest(hoverSelector);
        const enteringElement = event.relatedTarget instanceof Element ? event.relatedTarget.closest(hoverSelector) : null;
        if (leavingElement && !enteringElement) {
            cursorRing.classList.remove("is-hovering");
        }
    });
})();


// ========== DARK / LIGHT THEME ==========
(() => {
    const themeButton = document.querySelector(".theme-toggle");
    if (!themeButton) return;
    const themeIcon = themeButton.querySelector(".theme-icon");
    let savedTheme = null;
    try {
        savedTheme = localStorage.getItem("portfolio-theme");
    } catch (error) {
        console.warn("Theme preference storage is unavailable.");
    }
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initialTheme = savedTheme === "dark" || savedTheme === "light" ? savedTheme : (systemPrefersDark ? "dark" : "light");
    function applyTheme(theme, savePreference = true) {
        document.documentElement.setAttribute("data-theme", theme);
        themeButton.setAttribute("aria-pressed", String(theme === "dark"));
        themeButton.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
        if (themeIcon) {
            themeIcon.textContent = theme === "dark" ? "☀︎" : "☾";
        }
        if (savePreference) {
            try {
                localStorage.setItem("portfolio-theme", theme);
            } catch (error) {
                console.warn("Could not save theme preference.");
            }
        }
    }
    applyTheme(initialTheme, false);
    themeButton.addEventListener("click", () => {
        const currentTheme = document.documentElement.getAttribute("data-theme");
        applyTheme(currentTheme === "dark" ? "light" : "dark");
    });
})();


(() => {
    const toggle = document.querySelector(".menu-toggle");
    const menu = document.querySelector("#nav-links");
    if (!toggle || !menu) return;
    const setOpen = open => {
        menu.classList.toggle("open", open);
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };
    toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
    menu.addEventListener("click", e => { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") setOpen(false); });
    document.addEventListener("click", e => { if (!e.target.closest(".navbar")) setOpen(false); });
    window.matchMedia("(min-width: 931px)").addEventListener("change", () => setOpen(false));
})();


// ========== HERO TYPING EFFECT ==========
(() => {
    const target = document.querySelector("#typed-text");
    const heading = document.querySelector(".heading_2");
    if (!target || !heading) return;
    const phrases = [
        "learning to build.",
        "testing ideas early.",
        "building at scale.",
        "learning by doing."
    ];
    // People who prefer less motion just see the first phrase
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        target.textContent = phrases[0];
        return;
    }
    // Reserve enough height for the longest phrase, so the page never jumps
    function reserveHeight() {
        const current = target.textContent;
        heading.style.minHeight = "";
        let tallest = 0;
        phrases.forEach(phrase => {
            target.textContent = phrase;
            tallest = Math.max(tallest, heading.offsetHeight);
        });
        target.textContent = current;
        heading.style.minHeight = `${tallest}px`;
    }
    reserveHeight();
    window.addEventListener("resize", reserveHeight);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(reserveHeight);
    let phraseIndex = 0;
    let charIndex = phrases[0].length;   // first phrase is already on screen
    let deleting = false;
    function tick() {
        const phrase = phrases[phraseIndex];
        target.textContent = phrase.slice(0, charIndex);
        let delay;
        if (!deleting && charIndex === phrase.length) {
            deleting = true;
            delay = 1800;                               // pause on a finished phrase
        } else if (deleting && charIndex === 0) {
            deleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            delay = 400;                                // short pause before typing the next one
        } else {
            charIndex += deleting ? -1 : 1;
            delay = deleting ? 40 : 80;                 // deleting is faster than typing
        }
        setTimeout(tick, delay);
    }
    setTimeout(tick, 1500);                             // let the first phrase show for a moment
})();



  document.querySelectorAll('.project-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--spotlight-x', `${e.clientX - rect.left}px`);
      card.style.setProperty('--spotlight-y', `${e.clientY - rect.top}px`);
    });
  });


