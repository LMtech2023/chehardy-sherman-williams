(function () {
  "use strict";

  var NAV_BREAKPOINT = 1200;

  var siteHeader = document.querySelector(".site-header");
  var menuToggle = document.querySelector(".header__menu-toggle");
  var nav = document.querySelector(".header__nav");
  var overlay = document.querySelector(".header__overlay");
  var navLinks = document.querySelectorAll(
    ".header__nav-link, .header__nav-extras a"
  );

  function isMobileNav() {
    return window.innerWidth <= NAV_BREAKPOINT;
  }

  function isMenuOpen() {
    return document.body.classList.contains("is-menu-open");
  }

  function setChromeHeight() {
    if (!siteHeader) return;
    document.documentElement.style.setProperty(
      "--site-chrome-height",
      siteHeader.offsetHeight + "px"
    );
  }

  function syncNavAria() {
    if (!nav) return;

    if (!isMobileNav()) {
      nav.removeAttribute("aria-hidden");
      if (overlay) overlay.setAttribute("aria-hidden", "true");
      return;
    }

    var open = isMenuOpen();
    nav.setAttribute("aria-hidden", open ? "false" : "true");
    if (overlay) overlay.setAttribute("aria-hidden", open ? "false" : "true");
  }

  function openMenu() {
    if (!isMobileNav()) return;
    document.body.classList.add("is-menu-open");
    if (menuToggle) {
      menuToggle.setAttribute("aria-expanded", "true");
      menuToggle.setAttribute("aria-label", "Close menu");
    }
    syncNavAria();
  }

  function closeMenu() {
    document.body.classList.remove("is-menu-open");
    if (menuToggle) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open menu");
    }
    syncNavAria();
  }

  function toggleMenu() {
    if (isMenuOpen()) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", toggleMenu);
  }

  if (overlay) {
    overlay.addEventListener("click", closeMenu);
  }

  navLinks.forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && isMenuOpen()) {
      closeMenu();
    }
  });

  window.addEventListener("resize", function () {
    setChromeHeight();
    if (!isMobileNav() && isMenuOpen()) {
      closeMenu();
    } else {
      syncNavAria();
    }
  });

  setChromeHeight();
  syncNavAria();

  if (typeof ResizeObserver !== "undefined" && siteHeader) {
    var observer = new ResizeObserver(function () {
      setChromeHeight();
    });
    observer.observe(siteHeader);
  }

  window.addEventListener("load", setChromeHeight);

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(setChromeHeight);
  }
})();
