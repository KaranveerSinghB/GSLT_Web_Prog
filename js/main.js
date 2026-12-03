// Site-wide UI script: side menu, search filter, scroll reveal, and carousels

const carousels = {};

// Opens and closes the slide-out navigation drawer
function toggleDrawer(focusSearch = false) {
    const drawer = document.getElementById("side-drawer");
    const overlay = document.getElementById("drawer-overlay");
    if (!drawer || !overlay) return;

    const isOpen = drawer.classList.toggle("open");
    overlay.classList.toggle("open", isOpen);
    drawer.setAttribute("aria-hidden", !isOpen);

    if (isOpen && focusSearch) {
        setTimeout(() => document.getElementById("drawer-search-input")?.focus(), 250);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    // Highlights the current page in the top navigation bar
    const page = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".primary-nav a").forEach(link => {
        if (link.getAttribute("href")?.endsWith(page)) {
            link.classList.add("active-link");
        }
    });

    // Filters links inside the side drawer as the user types
    const searchInput = document.getElementById("drawer-search-input");
    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            const term = e.target.value.toLowerCase();
            document.querySelectorAll(".drawer-links li").forEach(item => {
                item.style.display = item.textContent.toLowerCase().includes(term) ? "block" : "none";
            });
        });
    }

    // Fades and slides elements in when they scroll into view
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    document.querySelectorAll(".fade-in, .slide-up").forEach(el => observer.observe(el));

    // Initializes every carousel on the page (Home quotes & Events festivals)
    document.querySelectorAll(".carousel-wrapper").forEach(box => {
        const id = box.id;
        const slides = box.querySelectorAll(".carousel-slide");
        const dotsBox = box.querySelector(".carousel-dots");
        carousels[id] = { index: 0, slides, dots: [], timer: null };

        // Builds clickable dots based on the number of slides
        slides.forEach((_, idx) => {
            const dot = document.createElement("span");
            dot.className = idx === 0 ? "dot active-dot" : "dot";
            dot.addEventListener("click", () => showSlide(id, idx, true));
            dotsBox.appendChild(dot);
            carousels[id].dots.push(dot);
        });

        startAutoPlay(id);
    });
});

// Displays a specific slide and updates active dot
function showSlide(id, newIndex, resetTimer = false) {
    const c = carousels[id];
    if (!c || !c.slides.length) return;

    c.index = (newIndex + c.slides.length) % c.slides.length;
    c.slides.forEach((slide, i) => slide.classList.toggle("active", i === c.index));
    c.dots.forEach((dot, i) => dot.classList.toggle("active-dot", i === c.index));

    if (resetTimer) startAutoPlay(id);
}

// Moves forward (+1) or backward (-1) on arrow click
function moveCarousel(id, step) {
    if (carousels[id]) showSlide(id, carousels[id].index + step, true);
}

// Automatically rotates slides every 8 seconds
function startAutoPlay(id) {
    const c = carousels[id];
    clearInterval(c.timer);
    c.timer = setInterval(() => showSlide(id, c.index + 1), 8000);
}
