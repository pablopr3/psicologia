/* ═══════════════════════════════════════════════
   Serena Psicología · script.js
   Vanilla JS, sin dependencias
   ═══════════════════════════════════════════════ */
(() => {
  "use strict";

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isDesktop = () => window.matchMedia("(min-width: 992px)").matches;


  /* ─── Header: sombra + esconder al bajar ──── */
  const header = document.getElementById("header");
  const heroContent = document.querySelector(".hero__content");
  let lastY = window.scrollY;
  let ticking = false;

  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 10);

    if (!prefersReduced) {
      // Header inteligente: se oculta al bajar, vuelve al subir
      if (y > 420 && y > lastY + 4) header.classList.add("is-hidden");
      else if (y < lastY - 4 || y <= 420) header.classList.remove("is-hidden");

      // Parallax sutil del texto del hero (solo desktop)
      if (heroContent) {
        if (isDesktop() && y < window.innerHeight) {
          heroContent.style.transform = `translateY(${y * 0.16}px)`;
          heroContent.style.opacity = String(Math.max(0, 1 - y / (window.innerHeight * 0.75)));
        } else {
          heroContent.style.transform = "";
          heroContent.style.opacity = "";
        }
      }
    }
    lastY = y;
    ticking = false;
  };

  window.addEventListener("scroll", () => {
    if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();

  /* ─── Menú móvil ──────────────────────────── */
  const burger = document.getElementById("burger");
  const nav = document.getElementById("nav");

  const closeNav = () => {
    nav.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", "Abrir menú");
    document.body.classList.remove("nav-open");
  };

  burger.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    document.body.classList.toggle("nav-open", open);
  });

  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", closeNav));
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeNav(); });

  /* ─── Scrollspy: enlace activo según sección ─ */
  const navLinks = [...nav.querySelectorAll('.nav__link[href^="#"]')];
  const spyTargets = navLinks
    .map(a => document.getElementById(a.getAttribute("href").slice(1)))
    .filter(Boolean);

  if ("IntersectionObserver" in window && spyTargets.length) {
    const spy = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(a =>
            a.classList.toggle("is-active", a.getAttribute("href") === "#" + entry.target.id)
          );
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    spyTargets.forEach(s => spy.observe(s));
  }

  /* ─── Scroll reveal con stagger ───────────── */
  const revealEls = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && !prefersReduced) {
    const groups = new Map();
    revealEls.forEach(el => {
      const parent = el.parentElement;
      const idx = groups.get(parent) ?? 0;
      el.style.setProperty("--reveal-delay", `${Math.min(idx * 90, 450)}ms`);
      groups.set(parent, idx + 1);
    });

    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add("is-visible"));
  }

  /* ─── Contador animado (stats) ────────────── */
  const counters = document.querySelectorAll("[data-count]");

  const animateCount = el => {
    const target = parseInt(el.dataset.count, 10);
    const duration = 1600;
    const start = performance.now();
    const prefix = target >= 100 ? "+" : "";

    const tick = now => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
      el.textContent = prefix + Math.round(target * eased);
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  if ("IntersectionObserver" in window && !prefersReduced) {
    const ioCount = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          ioCount.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });
    counters.forEach(el => ioCount.observe(el));
  } else {
    counters.forEach(el => {
      const t = parseInt(el.dataset.count, 10);
      el.textContent = (t >= 100 ? "+" : "") + t;
    });
  }

  /* ─── FAQ: acordeón animado ───────────────── */
  document.querySelectorAll(".faq__item").forEach(item => {
    const summary = item.querySelector("summary");
    const answer = item.querySelector(".faq__answer");

    summary.addEventListener("click", e => {
      if (prefersReduced) return; // comportamiento nativo
      e.preventDefault();

      if (item.open) {
        const anim = answer.animate(
          [{ height: `${answer.offsetHeight}px`, opacity: 1 }, { height: "0px", opacity: 0 }],
          { duration: 280, easing: "cubic-bezier(.22,1,.36,1)" }
        );
        anim.onfinish = () => { item.open = false; };
      } else {
        item.open = true;
        const h = answer.offsetHeight;
        answer.animate(
          [{ height: "0px", opacity: 0 }, { height: `${h}px`, opacity: 1 }],
          { duration: 320, easing: "cubic-bezier(.22,1,.36,1)" }
        );
      }
    });
  });

  /* ─── Aviso de cookies (LSSI/RGPD) ─────────── */
  const banner = document.getElementById("cookieBanner");
  if (banner) {
    const KEY = "serena-cookie-consent";
    const saved = localStorage.getItem(KEY);

    if (!saved) banner.hidden = false;
    // Estado accesible para futuros scripts (analítica, etc.):
    // window.cookieConsent === "accepted" | "rejected" | null
    window.cookieConsent = saved;

    const choose = value => {
      localStorage.setItem(KEY, value);
      window.cookieConsent = value;
      banner.hidden = true;
    };
    document.getElementById("cookieAccept").addEventListener("click", () => choose("accepted"));
    document.getElementById("cookieReject").addEventListener("click", () => choose("rejected"));
  }

  /* ─── Formulario de contacto (Formspree) ──── */
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");

  form.addEventListener("submit", async e => {
    e.preventDefault();
    status.classList.remove("error");

    if (!form.checkValidity()) {
      status.textContent = "Revisa los campos marcados: falta información o hay algún error.";
      status.classList.add("error");
      form.reportValidity();
      return;
    }

    const btn = form.querySelector('button[type="submit"]');
    const done = ok => {
      btn.disabled = false;
      btn.textContent = "Enviar mensaje";
      if (ok) {
        form.reset();
        status.textContent = "✓ Mensaje enviado. Te responderemos en menos de 24 h laborables.";
      } else {
        status.textContent = "No se pudo enviar. Inténtalo de nuevo o escríbenos por WhatsApp.";
        status.classList.add("error");
      }
    };

    btn.disabled = true;
    btn.textContent = "Enviando…";

    // Modo demo hasta configurar el ID real de Formspree
    if (form.action.includes("TU_ID_FORMSPREE")) {
      setTimeout(() => done(true), 900);
      return;
    }

    try {
      const res = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { "Accept": "application/json" }
      });
      done(res.ok);
    } catch {
      done(false);
    }
  });
})();
