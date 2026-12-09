const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const siteHeader = document.getElementById("siteHeader");
const navAnchors = document.querySelectorAll(".nav-links a");


// MOBILE NAVIGATION

menuToggle.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";
});


// CLOSE MENU AFTER NAVIGATION

navAnchors.forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    });
});


// STICKY HEADER SCROLL STATE

function updateHeaderState() {
    if (!siteHeader) return;
    siteHeader.classList.toggle("scrolled", window.scrollY > 20);
}

window.addEventListener("scroll", updateHeaderState, { passive: true });
updateHeaderState();


// ACTIVE NAVIGATION INDICATOR (SCROLL SPY)

const sections = document.querySelectorAll("section[id]");

if ("IntersectionObserver" in window && sections.length > 0) {
    const navObserver = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    const currentId = entry.target.getAttribute("id");
                    navAnchors.forEach(function (link) {
                        const isMatch = link.getAttribute("href") === "#" + currentId;
                        link.classList.toggle("active", isMatch);
                    });
                }
            });
        },
        {
            rootMargin: "-40% 0px -50% 0px",
            threshold: 0
        }
    );

    sections.forEach(function (section) {
        navObserver.observe(section);
    });
}


// SUBTLE SECTION REVEAL ANIMATIONS

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && revealElements.length > 0) {
    const revealObserver = new IntersectionObserver(
        function (entries, observer) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("revealed");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    revealElements.forEach(function (el) {
        revealObserver.observe(el);
    });
} else {
    revealElements.forEach(function (el) {
        el.classList.add("revealed");
    });
}


// DYNAMIC YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();


// CONTACT FORM

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // REPLACE WITH YOUR REAL EMAIL
    const myEmail = "yourmail@gmail.com";

    const subject = encodeURIComponent(
        "Portfolio Contact from " + name
    );

    const body = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\nMessage: " + message
    );

    document.getElementById("formMessage").textContent =
        "Opening your email application...";

    window.location.href =
        "mailto:" + myEmail +
        "?subject=" + subject +
        "&body=" + body;
});
