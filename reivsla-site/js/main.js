/**
 * Reivsla Development — Core interactions
 */
(function () {
  // Header scroll state
  const header = document.getElementById("header");
  if (header) {
    const onScroll = () => {
      header.classList.toggle("scrolled", window.scrollY > 40);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Mobile menu
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");
  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      nav.classList.toggle("open");
    });
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => nav.classList.remove("open"));
    });
  }

  // Render featured projects on home
  const workGrid = document.getElementById("workGrid");
  if (workGrid && typeof getProjects === "function") {
    const projects = getProjects().filter((p) => p.featured).slice(0, 4);
    workGrid.innerHTML = projects
      .map(
        (p) => `
      <article class="work-card" data-id="${p.id}">
        <div class="work-card-media">
          <div class="work-card-placeholder">${p.year} · ${p.category.toUpperCase()}</div>
        </div>
        <div class="work-card-body">
          <div class="work-card-tags">
            ${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
          </div>
          <h3 class="work-card-title">${p.title}</h3>
          <p class="work-card-desc">${p.description}</p>
        </div>
      </article>
    `
      )
      .join("");
  }

  // Contact form (demo)
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector('button[type="submit"]');
      const original = btn.textContent;
      btn.textContent = "Gönderildi ✓";
      btn.disabled = true;
      setTimeout(() => {
        btn.textContent = original;
        btn.disabled = false;
        contactForm.reset();
      }, 2200);
    });
  }

  // Stats counter
  const stats = document.querySelectorAll(".stat-num[data-count]");
  if (stats.length && "IntersectionObserver" in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseInt(el.dataset.count, 10);
          let current = 0;
          const step = Math.ceil(target / 40);
          const timer = setInterval(() => {
            current += step;
            if (current >= target) {
              current = target;
              clearInterval(timer);
            }
            el.textContent = current;
          }, 30);
          obs.unobserve(el);
        });
      },
      { threshold: 0.5 }
    );
    stats.forEach((s) => obs.observe(s));
  }

  // GSAP reveals (if available)
  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);

    gsap.utils.toArray(".work-card, .service-card").forEach((card, i) => {
      gsap.from(card, {
        y: 40,
        opacity: 0,
        duration: 0.7,
        delay: (i % 2) * 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: card,
          start: "top 88%",
          toggleActions: "play none none none"
        }
      });
    });

    gsap.from(".hero-content > *", {
      y: 30,
      opacity: 0,
      duration: 0.9,
      stagger: 0.12,
      ease: "power3.out",
      delay: 0.2
    });
  }
})();
