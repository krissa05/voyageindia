/* =============================================
   VoyageIndia — Global JS
   Cursor · Scroll Reveal · Navbar
   ============================================= */

(function () {
  "use strict";

  /* ─── Custom Cursor ─── */
  /* ─── PREMIUM SMOOTH CURSOR ─── */

  function initCursor() {
    const isMobile = window.matchMedia(
      "(hover: none), (pointer: coarse)",
    ).matches;
    if (isMobile) return;

    const dot = document.getElementById("cursor-dot");
    const ring = document.getElementById("cursor-ring");
    const spot = document.getElementById("cursor-spotlight");

    if (!dot || !ring) return;

    let mouse = { x: 0, y: 0 };
    let pos = { x: 0, y: 0 };

    // 🎯 Track mouse
    document.addEventListener("mousemove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;

      dot.style.transform = `translate(${mouse.x}px, ${mouse.y}px)`;

      if (spot) {
        spot.style.transform = `translate(${mouse.x}px, ${mouse.y}px)`;
      }
    });

    // 🧠 Smooth follow (LERP)
    function animate() {
      pos.x += (mouse.x - pos.x) * 0.12;
      pos.y += (mouse.y - pos.y) * 0.12;

      ring.style.transform = `translate(${pos.x}px, ${pos.y}px)`;

      requestAnimationFrame(animate);
    }
    animate();

    // ✨ Hover effects
    const hoverTargets = document.querySelectorAll(
      "a, button, .btn, .dest-item, .service-card",
    );

    hoverTargets.forEach((el) => {
      el.addEventListener("mouseenter", () => {
        document.body.classList.add("cursor-hover");
      });
      el.addEventListener("mouseleave", () => {
        document.body.classList.remove("cursor-hover");
      });
    });
  }
  /* ─── Navbar Scroll ─── */
  const navbar = document.querySelector(".navbar");
  if (navbar) {
    window.addEventListener(
      "scroll",
      () => {
        navbar.classList.toggle("scrolled", window.scrollY > 60);
      },
      { passive: true },
    );
  }

  /* ─── Active Nav Link ─── */
  const navLinks = document.querySelectorAll(".navbar-links a");
  const currentPage = location.pathname.split("/").pop() || "index.html";
  navLinks.forEach((link) => {
    if (link.getAttribute("href") === currentPage) link.classList.add("active");
  });

  /* ─── Mobile Menu ─── */
  const hamburger = document.querySelector(".hamburger");
  const mobileNav = document.querySelector(".mobile-nav");
  const mobileClose = document.querySelector(".mobile-nav-close");

  if (hamburger && mobileNav) {
    hamburger.addEventListener("click", () => mobileNav.classList.add("open"));
    if (mobileClose)
      mobileClose.addEventListener("click", () =>
        mobileNav.classList.remove("open"),
      );
    mobileNav
      .querySelectorAll("a")
      .forEach((a) =>
        a.addEventListener("click", () => mobileNav.classList.remove("open")),
      );
  }

  /* ─── Scroll Reveal ─── */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  /* ─── Smooth Counter Animation ─── */
  function animateCount(el) {
    const target = parseFloat(el.dataset.target);
    const suffix = el.dataset.suffix || "";
    const duration = 1800;
    const start = performance.now();
    function step(now) {
      const p = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      const val =
        target < 20 ? (ease * target).toFixed(1) : Math.round(ease * target);
      el.textContent = val + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const counters = document.querySelectorAll(".stat-num[data-target]");
  if (counters.length) {
    const counterObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            animateCount(e.target);
            counterObs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.5 },
    );
    counters.forEach((c) => counterObs.observe(c));
  }

  /* ─── Newsletter form ─── */
  const footerForm = document.querySelector(".footer-form");
  if (footerForm) {
    footerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = footerForm.querySelector("input");
      const btn = footerForm.querySelector("button");
      if (input.value) {
        btn.textContent = "Subscribed ✓";
        btn.style.background = "#4CAF50";
        input.value = "";
        setTimeout(() => {
          btn.textContent = "Join";
          btn.style.background = "";
        }, 3000);
      }
    });
  }
})();
