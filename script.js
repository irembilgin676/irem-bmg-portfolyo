/* =====================================
   İREM BİLGİN | PORTFOLIO JAVASCRIPT
   ===================================== */

document.addEventListener("DOMContentLoaded", function () {
    initMobileMenu();
    setActiveNavLink();
    initScrollReveal();
    initProjectFilters();
    initContactForm();
});

/* 1. MOBİL MENÜ */
function initMobileMenu() {
    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (!menuToggle || !navLinks) return;

    function closeMenu() {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
    }

    menuToggle.addEventListener("click", function () {
        const isOpen = navLinks.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    navLinks.querySelectorAll("a").forEach(function (item) {
        item.addEventListener("click", closeMenu);
    });

    window.addEventListener("resize", function () {
        if (window.innerWidth > 768) {
            closeMenu();
        }
    });
}

/* 2. AKTİF MENÜ BAĞLANTISI */
function setActiveNavLink() {
    const navItems = document.querySelectorAll(".nav-links a");
    if (!navItems.length) return;

    const rawPage = window.location.pathname.split("/").pop() || "index.html";
    const projectDetailPages = ["aegis.html", "ebru.html", "c-kodu.html"];
    const currentPage = projectDetailPages.includes(rawPage) ? "projects.html" : rawPage;

    navItems.forEach(function (link) {
        const href = link.getAttribute("href");
        if (!href) return;

        const targetPage = href.split("/").pop();
        link.classList.remove("active");

        if (targetPage === currentPage) {
            link.classList.add("active");
        }
    });
}

/* 3. SCROLL REVEAL ANİMASYONU */
function initScrollReveal() {
    const revealElements = document.querySelectorAll(".reveal");
    if (!revealElements.length) return;

    function revealVisibleOrNear() {
        const triggerBottom = window.innerHeight * 0.95;
        revealElements.forEach(function (el) {
            const rect = el.getBoundingClientRect();
            if (rect.top < triggerBottom) {
                el.classList.add("visible");
            }
        });
    }

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.01, rootMargin: "0px 0px -20px 0px" }
        );

        revealElements.forEach(function (element) {
            observer.observe(element);
        });
    }

    revealVisibleOrNear();
    window.addEventListener("scroll", revealVisibleOrNear, { passive: true });
    window.addEventListener("resize", revealVisibleOrNear, { passive: true });
}

/* 4. PROJE KATEGORİ FİLTRELEME */
function initProjectFilters() {
    const filterButtons = document.querySelectorAll(".filter-button");
    const projectCards = document.querySelectorAll(".projects-grid .project-card[data-category]");

    if (!filterButtons.length || !projectCards.length) return;

    filterButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const selectedFilter = button.getAttribute("data-filter");

            filterButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });
            button.classList.add("active");

            projectCards.forEach(function (card) {
                const cardCategory = card.getAttribute("data-category");
                const shouldShow = selectedFilter === "all" || cardCategory === selectedFilter;

                card.classList.toggle("is-hidden", !shouldShow);
                if (shouldShow) {
                    card.classList.add("visible");
                }
            });
        });
    });
}

/* 5. İLETİŞİM FORMU DOĞRULAMA */
function initContactForm() {
    const contactForm = document.getElementById("contactForm");
    const feedback = document.getElementById("formMessage");

    if (!contactForm || !feedback) return;

    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const subjectInput = document.getElementById("subject");
    const messageInput = document.getElementById("message");
    const fields = [nameInput, emailInput, subjectInput, messageInput].filter(Boolean);

    fields.forEach(function (field) {
        field.addEventListener("input", function () {
            field.classList.remove("input-error");
        });
    });

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        feedback.className = "form-message";
        feedback.textContent = "";

        let firstInvalidField = null;
        fields.forEach(function (field) {
            field.classList.remove("input-error");
            if (!field.value.trim()) {
                field.classList.add("input-error");
                if (!firstInvalidField) {
                    firstInvalidField = field;
                }
            }
        });

        if (firstInvalidField) {
            feedback.textContent = "Lütfen bütün zorunlu alanları doldurun.";
            feedback.classList.add("error");
            firstInvalidField.focus();
            return;
        }

        const email = emailInput ? emailInput.value.trim() : "";
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            if (emailInput) {
                emailInput.classList.add("input-error");
                emailInput.focus();
            }
            feedback.textContent = "Lütfen geçerli bir e-posta adresi girin.";
            feedback.classList.add("error");
            return;
        }

        feedback.textContent = "Mesajınız doğrulandı ve başarıyla gönderildi. Teşekkür ederim!";
        feedback.classList.add("success");
        contactForm.reset();
    });
}
