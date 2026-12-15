(function () {
    "use strict";

    // ---------- LANGUAGE TOGGLE ----------
    // Every translatable element carries data-nl and data-en. The Dutch text is
    // also in the HTML itself, so the page reads fine before (or without) JS.
    var langToggle = document.getElementById("langToggle");
    var currentLang = localStorage.getItem("lang") === "en" ? "en" : "nl";

    function applyLanguage(lang) {
        currentLang = lang;
        document.documentElement.lang = lang;

        document.querySelectorAll("[data-nl][data-en]").forEach(function (el) {
            el.textContent = el.getAttribute("data-" + lang);
        });
        document.querySelectorAll("[data-nl-placeholder][data-en-placeholder]").forEach(function (el) {
            el.placeholder = el.getAttribute("data-" + lang + "-placeholder");
        });
        document.querySelectorAll("[data-nl-label][data-en-label]").forEach(function (el) {
            el.setAttribute("aria-label", el.getAttribute("data-" + lang + "-label"));
        });
        document.querySelectorAll("[data-nl-alt][data-en-alt]").forEach(function (el) {
            el.alt = el.getAttribute("data-" + lang + "-alt");
        });

        if (langToggle) {
            // The button shows the OTHER language
            langToggle.textContent = lang === "nl" ? "EN" : "NL";
            langToggle.setAttribute("aria-label", lang === "nl" ? "Switch to English" : "Schakel naar Nederlands");
        }
        localStorage.setItem("lang", lang);
    }

    if (langToggle) {
        langToggle.addEventListener("click", function () {
            applyLanguage(currentLang === "nl" ? "en" : "nl");
        });
    }
    if (currentLang !== "nl") applyLanguage(currentLang);

    // ---------- THEME TOGGLE ----------
    // The initial theme is set by a tiny inline script in <head> to avoid a flash.
    var themeToggle = document.getElementById("themeToggle");

    function applyTheme(theme) {
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("theme", theme);
        if (themeToggle) themeToggle.setAttribute("aria-pressed", theme === "light" ? "true" : "false");
        var meta = document.querySelector('meta[name="theme-color"]');
        if (meta) meta.setAttribute("content", theme === "light" ? "#f7f8fa" : "#0b1220");
    }

    if (themeToggle) {
        themeToggle.addEventListener("click", function () {
            var current = document.documentElement.getAttribute("data-theme");
            applyTheme(current === "light" ? "dark" : "light");
        });
        applyTheme(document.documentElement.getAttribute("data-theme") || "dark");
    }

    // ---------- SCROLL REVEAL ----------
    if ("IntersectionObserver" in window) {
        var revealObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });
        document.querySelectorAll(".reveal").forEach(function (el) { revealObserver.observe(el); });
    } else {
        document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("visible"); });
    }

    // ---------- CONTACT FORM (Formspree) ----------
    var form = document.getElementById("contactForm");
    var thanks = document.getElementById("formThanks");

    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();
            var button = form.querySelector('button[type="submit"]');
            if (button) button.disabled = true;

            function fail() {
                if (button) button.disabled = false;
                alert(currentLang === "nl"
                    ? "Er ging iets mis. Probeer het later opnieuw, of mail naar info@damsdevelopment.nl."
                    : "Something went wrong. Please try again later, or email info@damsdevelopment.nl.");
            }

            fetch(form.action, {
                method: "POST",
                body: new FormData(form),
                headers: { "Accept": "application/json" }
            }).then(function (response) {
                if (response.ok) {
                    form.reset();
                    form.hidden = true;
                    thanks.hidden = false;
                    thanks.focus();
                } else {
                    fail();
                }
            }).catch(fail);
        });
    }
})();
