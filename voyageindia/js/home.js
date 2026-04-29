// 🔥 Loader + start animations AFTER page load
window.addEventListener("load", () => {
  setTimeout(() => {
    const loader = document.getElementById("loader");

    if (loader) {
      loader.style.opacity = 0;

      setTimeout(() => {
        loader.style.display = "none";
        initAnimations();
      }, 500);
    }
  }, 1200);
});

// 🎬 MAIN ANIMATION FUNCTION
function initAnimations() {
  // 🛑 Prevent duplicate ScrollTriggers (important)
  ScrollTrigger.getAll().forEach((t) => t.kill());

  const tl = gsap.timeline();

  const headline = document.querySelector(".hero-headline");

  if (headline) {
    // ✅ Safe SplitType handling
    if (headline._splitType) SplitType.revert(headline);

    const split = new SplitType(headline, { types: "chars" });

    // 🎬 Hero animation timeline
    tl.from(".hero-label", {
      opacity: 0,
      y: 40,
      duration: 0.8,
    })

      .from(
        split.chars,
        {
          y: "110%",
          opacity: 0,
          duration: 1,
          stagger: 0.02,
          ease: "power4.out",
        },
        "-=0.3",
      )

      .from(
        ".hero-sub",
        {
          opacity: 0,
          y: 40,
          duration: 1,
        },
        "-=0.6",
      )

      .from(
        ".hero-btns",
        {
          opacity: 0,
          y: 40,
          duration: 1,
        },
        "-=0.6",
      )

      .from(
        ".hero-card",
        {
          opacity: 0,
          y: 40,
          duration: 1,
          stagger: 0.2,
        },
        "-=0.6",
      );
  }

  // 🌊 Hero Parallax
  gsap.to("#hero-img", {
    yPercent: 30,
    ease: "none",
    scrollTrigger: {
      trigger: "#hero",
      start: "top top",
      end: "bottom top",
      scrub: true,
    },
  });

  // 📜 Scroll Reveal
  gsap.utils.toArray(".reveal").forEach((el) => {
    gsap.from(el, {
      opacity: 0,
      y: 40,
      duration: 1,
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        once: true,
      },
    });
  });

  // 🔢 Stats Counter
  document.querySelectorAll(".stat-num").forEach((el) => {
    const target = parseFloat(el.dataset.target);
    const suffix = el.dataset.suffix || "";

    ScrollTrigger.create({
      trigger: el,
      start: "top 80%",
      once: true,
      onEnter: () => {
        gsap.to(
          { val: 0 },
          {
            val: target,
            duration: 2,
            ease: "power2.out",
            onUpdate: function () {
              let value = this.targets()[0].val;

              if (target % 1 !== 0) {
                value = value.toFixed(1);
              } else {
                value = Math.round(value).toLocaleString();
              }

              el.textContent = value + suffix;
            },
          },
        );
      },
    });
  });

  // 🧭 Horizontal Scroll Section
  const section = document.querySelector("#h-scroll");
  const track = document.querySelector(".track");

  if (track && section) {
    let totalWidth = track.scrollWidth - window.innerWidth;

    gsap.to(track, {
      x: () => -(track.scrollWidth - window.innerWidth),
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: () => "+=" + track.scrollWidth,
        scrub: true,
      },
    });
  }
}

// 🌄 About Section Parallax
gsap.to(".about-img-main", {
  yPercent: -15,
  ease: "none",
  scrollTrigger: {
    trigger: ".about-home",
    start: "top bottom",
    end: "bottom top",
    scrub: true,
  },
});

// 🔥 Lenis Smooth Scroll
const lenis = new Lenis({
  duration: 1.2,
  smooth: true,
});

// 🔗 Connect GSAP + Lenis
gsap.registerPlugin(ScrollTrigger);

lenis.on("scroll", ScrollTrigger.update);

// 📊 Scroll Progress Bar
const progressBar = document.getElementById("scroll-progress");

lenis.on("scroll", () => {
  const scroll = lenis.scroll;
  const limit = lenis.limit;

  const progress = scroll / limit;

  if (progressBar) {
    progressBar.style.width = `${progress * 100}%`;
  }
});

// 🔄 GSAP ticker drives Lenis
gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});

// 🧊 Disable lag smoothing for sync
gsap.ticker.lagSmoothing(0);
