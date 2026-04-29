/* =============================================
   VoyageIndia — Shared Components
   Injects Navbar + Footer into every page
   ============================================= */

(function () {
  /* ─── Navbar HTML ─── */
  const navbarHTML = `
<nav class="navbar" id="navbar">
  <a href="../index.html" class="navbar-logo">Voyage<span>India</span></a>

  <ul class="navbar-links">
    <li><a href="../index.html">Home</a></li>
    <li><a href="../pages/about.html">About</a></li>
    <li><a href="../pages/services.html">Services</a></li>
    <li><a href="../pages/destinations.html">Destinations</a></li>
    <li><a href="../pages/contact.html">Contact</a></li>
  </ul>

  <div class="navbar-cta">
    <a href="../pages/contact.html" class="btn btn-primary">Plan My Journey</a>
    <button class="hamburger" aria-label="Menu">
      <span></span><span></span><span></span>
    </button>
  </div>
  <div class="mobile-nav-overlay"></div>
</nav>


<div class="mobile-nav">

  <div class="mobile-nav-header">
    <span class="nav-brand">Voyage<span>India</span></span>
    <button class="mobile-nav-close" aria-label="Close">&#10005;</button>
  </div>

  <a href="../index.html">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
      <polyline points="9,22 9,12 15,12 15,22"/>
    </svg>
    Home
  </a>

  <a href="../pages/about.html">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
      <circle cx="12" cy="8" r="4"/>
      <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
    </svg>
    About
  </a>

  <a href="../pages/services.html">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
      <path d="M3 6h18M3 12h18M3 18h18"/>
    </svg>
    Services
  </a>

  <a href="../pages/destinations.html">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
      <circle cx="12" cy="10" r="3"/>
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
    </svg>
    Destinations
  </a>

  <a href="../pages/contact.html">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
      <polyline points="22,6 12,13 2,6"/>
    </svg>
    Contact
  </a>

</div>
`;

  /* ─── Footer HTML ─── */
  const footerHTML = `
<footer class="footer">
  <div class="container">
    <div class="footer-grid">

      <div class="footer-brand">
        <div class="navbar-logo" style="font-size:30px;">Voyage<span style="color:var(--gold)">India</span></div>
        <p>Private, immersive journeys across India and the world — crafted around your desires, delivered with precision.</p>
      </div>

      <div class="footer-col">
        <h4>Explore</h4>
        <ul>
          <li><a href="../pages/destinations.html">Destinations</a></li>
          <li><a href="../pages/services.html">Services</a></li>
          <li><a href="../pages/about.html">About Us</a></li>
          <li><a href="../pages/contact.html">Contact</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <h4>Services</h4>
        <ul>
          <li><a href="../pages/services.html">Passport Assist</a></li>
          <li><a href="../pages/services.html">Flight Tickets</a></li>
          <li><a href="../pages/services.html">Custom Tours</a></li>
          <li><a href="../pages/services.html">Forex Services</a></li>
        </ul>
      </div>

      <div class="footer-newsletter">
        <h4>Stay Inspired</h4>
        <p>Receive curated travel stories and exclusive offers.</p>
        <form class="footer-form">
          <input type="email" placeholder="Your email address" required />
          <button type="submit">Join</button>
        </form>
      </div>

    </div>

    <div class="footer-bottom">
      <p>© 2025 VoyageIndia. All rights reserved.</p>
      <div class="footer-socials">
        <a href="#">Instagram</a>
        <a href="#">WhatsApp</a>
        <a href="#">LinkedIn</a>
      </div>
    </div>
  </div>
</footer>
`;

  /* ─── Cursor Elements ─── */
  const cursorHTML = `
<div id="cursor-spotlight"></div>
<div id="cursor-ring"></div>
<div id="cursor-dot"></div>
`;

  /* ─── Inject on DOMContentLoaded ─── */
  document.addEventListener("DOMContentLoaded", () => {
    const isMobile = window.matchMedia(
      "(hover: none), (pointer: coarse)",
    ).matches;

    // Insert cursor ONLY on desktop
    if (!isMobile) {
      document.body.insertAdjacentHTML("afterbegin", cursorHTML);
    }

    // Insert navbar
    const navPlaceholder = document.getElementById("navbar-placeholder");
    if (navPlaceholder) {
      navPlaceholder.outerHTML = navbarHTML;
    } else {
      document.body.insertAdjacentHTML("afterbegin", navbarHTML);
    }

    // Insert footer
    const footPlaceholder = document.getElementById("footer-placeholder");
    if (footPlaceholder) {
      footPlaceholder.outerHTML = footerHTML;
    } else {
      document.body.insertAdjacentHTML("beforeend", footerHTML);
    }

    // Fix nav links for root-level pages (index.html)
    const isRoot = !location.pathname.includes("/pages/");
    if (isRoot) {
      document
        .querySelectorAll(
          ".navbar a, .mobile-nav a, .footer-col a, .footer-brand a",
        )
        .forEach((a) => {
          const href = a.getAttribute("href");
          if (href && href.startsWith("../")) {
            a.setAttribute("href", href.replace("../", ""));
          }
        });
    }

    // ─── DESKTOP CURSOR ───
    if (!isMobile) {
      const dot = document.getElementById("cursor-dot");
      const ring = document.getElementById("cursor-ring");
      const spotlight = document.getElementById("cursor-spotlight");

      let mouseX = 0,
        mouseY = 0;
      let currentX = 0,
        currentY = 0;

      document.addEventListener("mousemove", (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        if (dot) {
          dot.style.left = mouseX + "px";
          dot.style.top = mouseY + "px";
        }
        if (spotlight) {
          spotlight.style.left = mouseX + "px";
          spotlight.style.top = mouseY + "px";
        }
      });

      function animateCursor() {
        currentX += (mouseX - currentX) * 0.18;
        currentY += (mouseY - currentY) * 0.18;
        if (ring) {
          ring.style.left = currentX + "px";
          ring.style.top = currentY + "px";
        }
        requestAnimationFrame(animateCursor);
      }
      animateCursor();
    }

    // ─── MOBILE DRAWER MENU ───
    const hamburger = document.querySelector(".hamburger");
    const mobileNav = document.querySelector(".mobile-nav");
    const closeBtn = document.querySelector(".mobile-nav-close");
    const overlay = document.querySelector(".mobile-nav-overlay");

    function openNav() {
      mobileNav && mobileNav.classList.add("active");
      document.querySelector(".mobile-nav-overlay")?.classList.add("active");
      overlay && overlay.classList.add("active");
      document.body.style.overflow = "hidden";
    }

    function closeNav() {
      mobileNav && mobileNav.classList.remove("active");
      document.querySelector(".mobile-nav-overlay")?.classList.remove("active");
      overlay && overlay.classList.remove("active");
      document.body.style.overflow = "";
    }

    if (hamburger) hamburger.addEventListener("click", openNav);
    if (closeBtn) closeBtn.addEventListener("click", closeNav);
    if (overlay) overlay.addEventListener("click", closeNav);

    if (mobileNav) {
      mobileNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeNav);
      });
    }

    // ─── NAVBAR SCROLL EFFECT ───
    const navbar = document.getElementById("navbar");
    if (navbar) {
      window.addEventListener(
        "scroll",
        () => {
          navbar.classList.toggle("scrolled", window.scrollY > 60);
        },
        { passive: true },
      );
    }
  });
})();
