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
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const navbar = document.querySelector(".navbar");



const progressBar = document.createElement("div");
progressBar.className = "scroll-progress";
document.body.appendChild(progressBar);

// ===== SCROLL: navbar shadow =====
let scrollQueued = false;
function updateOnScroll() {
  scrollQueued = false;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
  progressBar.style.width = `${progress}%`;
  if (navbar) navbar.classList.toggle("navbar-scrolled", window.scrollY > 30);
}
function queueScrollUpdate() {
  if (scrollQueued) return;
  scrollQueued = true;
  requestAnimationFrame(updateOnScroll);   // at most once per frame
}
window.addEventListener("scroll", queueScrollUpdate, { passive: true });
window.addEventListener("resize", queueScrollUpdate);
updateOnScroll();


// ===== MOBILE MENU =====
(() => {
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.querySelector("#nav-links");
  if (!toggle || !menu) return;
  function setOpen(open) {
    menu.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  menu.addEventListener("click", e => { if (e.target.closest("a")) setOpen(false); });
  document.addEventListener("click", e => { if (!e.target.closest(".navbar")) setOpen(false); });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      toggle.focus();                       // give focus back to the button
    }
  });
  window.matchMedia("(min-width: 768px)").addEventListener("change", () => setOpen(false));
})();


// ===== 7. CUSTOM CURSOR =====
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


// ===== 8. CUSTOM CURSOR HOVER ANIMATION =====
(() => {
    const cursorRing = document.querySelector(".cursor-ring");
    if (!cursorRing || !document.body.classList.contains("has-custom-cursor")) return;
    const hoverSelector = "a, button, [data-cursor='interactive']";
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


// // ===== DARK / LIGHT THEME =====
// (() => {
//   const button = document.querySelector(".theme-toggle");
//   if (!button) return;
//   const icon = button.querySelector(".theme-icon");

//   function showTheme(theme) {
//     button.setAttribute("aria-pressed", String(theme === "dark"));
//     button.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
//     if (icon) icon.textContent = theme === "dark" ? "☀" : "☾";
//   }

//   showTheme(document.documentElement.dataset.theme);

//   button.addEventListener("click", () => {
//     const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
//     document.documentElement.dataset.theme = next;
//     showTheme(next);
//     try { localStorage.setItem("portfolio-theme", next); } catch (e) {}
//   });
// })();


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


// ===== TYPING EFFECT =====
(() => {
  const target = document.querySelector("#typed-text");
  const heading = document.querySelector(".tagline");
  if (!target || !heading) return;

  const phrases = [
    "learning to build.",
    "testing ideas early.",
    "exploring how things work.",
    "building at scale.",
    "learning by doing."
  ];
  // Reduced motion: just show the first phrase
  if (reducedMotion) {
    target.textContent = phrases[0];
    return;
  }
  // Reserve the height of the longest phrase so the page never jumps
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
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(reserveHeight);

  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(reserveHeight, 150);   // wait until resizing stops
  });
  let phraseIndex = 0;
  let charIndex = phrases[0].length;   
  let deleting = false;
  function tick() {
    const phrase = phrases[phraseIndex];
    target.textContent = phrase.slice(0, charIndex);
    let delay;
    if (!deleting && charIndex === phrase.length) {
      deleting = true;
      delay = 1800;                             
    } else if (deleting && charIndex === 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = 400;                                   
    } else {
      charIndex += deleting ? -1 : 1;
      delay = deleting ? 40 : 80;                   
    }
    setTimeout(tick, delay);
  }
  setTimeout(tick, 1500);
})();


// ===== CARD SPOTLIGHT (glow follows the mouse) =====
document.addEventListener("pointermove", e => {
  const card = e.target.closest(".card");
  if (!card) return;
  const rect = card.getBoundingClientRect();
  card.style.setProperty("--spotlight-x", `${e.clientX - rect.left}px`);
  card.style.setProperty("--spotlight-y", `${e.clientY - rect.top}px`);
});