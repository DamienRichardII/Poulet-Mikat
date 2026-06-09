/* =====================================================================
   POULET MIKAT — JavaScript principal (vanilla, sans dépendance)
   - Menu burger mobile
   - Lien actif selon la page
   - Animations d'apparition au scroll
   - Formulaire commande -> WhatsApp
   - Formulaire contact -> confirmation
   - Fallback des images manquantes (placeholders balisés)
   ===================================================================== */

(function () {
  "use strict";

  var WHATSAPP_NUMBER = "33663230913";

  /* ---------- 1. Menu burger mobile ---------- */
  function initBurger() {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.querySelector(".main-nav");
    var backdrop = document.querySelector(".nav-backdrop");
    if (!toggle || !nav) return;

    function closeMenu() {
      nav.classList.remove("open");
      toggle.classList.remove("open");
      if (backdrop) backdrop.classList.remove("show");
      toggle.setAttribute("aria-expanded", "false");
    }
    function openMenu() {
      nav.classList.add("open");
      toggle.classList.add("open");
      if (backdrop) backdrop.classList.add("show");
      toggle.setAttribute("aria-expanded", "true");
    }

    toggle.addEventListener("click", function () {
      if (nav.classList.contains("open")) closeMenu();
      else openMenu();
    });

    // Fermer au clic sur un lien
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });
    if (backdrop) backdrop.addEventListener("click", closeMenu);

    // Fermer avec Echap
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });
  }

  /* ---------- 2. Lien actif selon la page courante ---------- */
  function initActiveLink() {
    var path = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".main-nav a").forEach(function (link) {
      var href = link.getAttribute("href");
      if (href === path || (path === "" && href === "index.html")) {
        link.classList.add("active");
      }
    });
  }

  /* ---------- 3. Animations d'apparition au scroll ---------- */
  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    items.forEach(function (el) { obs.observe(el); });
  }

  /* ---------- 4. Fallback images manquantes ---------- */
  function initImagePlaceholders() {
    document.querySelectorAll(".img-zone img").forEach(function (img) {
      function markMissing() {
        var zone = img.closest(".img-zone");
        if (zone) zone.classList.add("is-missing");
      }
      // Déjà chargée mais cassée
      if (img.complete && img.naturalWidth === 0) markMissing();
      img.addEventListener("error", markMissing);
    });
  }

  /* ---------- 5. Formulaire commande -> WhatsApp ---------- */
  function initOrderForm() {
    var form = document.getElementById("order-form");
    if (!form) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var nom = (form.nom.value || "").trim();
      var tel = (form.telephone.value || "").trim();
      var menu = (form.menu.value || "").trim();
      var qte = (form.quantite.value || "").trim();
      var msg = (form.message.value || "").trim();

      var text =
        "Bonjour Poulet Mikat, je souhaite passer commande.\n\n" +
        "Nom : " + nom + "\n" +
        "Téléphone : " + tel + "\n" +
        "Menu souhaité : " + menu + "\n" +
        "Quantité : " + qte + "\n" +
        "Message : " + msg;

      var url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text);
      window.open(url, "_blank");
    });
  }

  /* ---------- 6. Formulaire contact -> confirmation ---------- */
  function initContactForm() {
    var form = document.getElementById("contact-form");
    if (!form) return;
    var feedback = document.getElementById("contact-feedback");

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (feedback) {
        feedback.textContent =
          "Merci ! Votre message a bien été pris en compte. Nous vous répondrons très vite.";
        feedback.classList.add("show");
      }
      form.reset();
    });
  }

  /* ---------- Init ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    initBurger();
    initActiveLink();
    initReveal();
    initImagePlaceholders();
    initOrderForm();
    initContactForm();
  });
})();
