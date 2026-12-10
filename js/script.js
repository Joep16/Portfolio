const sections = document.querySelectorAll(".section");
const navLinks = document.querySelectorAll(".navbar a[href^='#']");
const progressBar = document.querySelector(".progress-bar");
const scrollTopButton = document.querySelector(".scroll-top");

function updateScrollProgress() {
    const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollableHeight > 0
        ? (window.scrollY / scrollableHeight) * 100
        : 0;

    if (progressBar) {
        progressBar.style.width = `${Math.min(progress, 100)}%`;
    }

    if (scrollTopButton) {
        scrollTopButton.classList.toggle("visible", window.scrollY > 500);
    }
}

function updateActiveNavigation() {
    const marker = window.scrollY + 180;
    let currentSection = "home";

    sections.forEach((section) => {
        if (marker >= section.offsetTop) {
            currentSection = section.id;
        }
    });

    navLinks.forEach((link) => {
        const isActive = link.getAttribute("href") === `#${currentSection}`;
        link.classList.toggle("active", isActive);
        if (isActive) {
            link.setAttribute("aria-current", "location");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}

const revealSections = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        !("IntersectionObserver" in window)) {
        sections.forEach((section) => section.classList.add("visible"));
        return;
    }

    const observer = new IntersectionObserver((entries, currentObserver) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                currentObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08 });

    sections.forEach((section) => observer.observe(section));
};

let scrollTicking = false;
window.addEventListener("scroll", () => {
    if (!scrollTicking) {
        window.requestAnimationFrame(() => {
            updateScrollProgress();
            updateActiveNavigation();
            scrollTicking = false;
        });
        scrollTicking = true;
    }
}, { passive: true });

revealSections();
updateScrollProgress();
updateActiveNavigation();
