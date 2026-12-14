// Amicis marketing site: theme, tabs, mobile nav, lazy live demo. No dependencies, no tracking.
(() => {
  const root = document.documentElement;
  const KEY = "amicis.site.theme";
  const media = window.matchMedia("(prefers-color-scheme: dark)");

  const apply = (theme) => {
    root.dataset.theme = theme;
    document.querySelectorAll(".theme-toggle").forEach((b) => b.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme"));
  };
  apply(root.dataset.theme || (media.matches ? "dark" : "light"));
  media.addEventListener("change", (e) => { if (!localStorage.getItem(KEY)) apply(e.matches ? "dark" : "light"); });
  document.querySelectorAll(".theme-toggle").forEach((btn) =>
    btn.addEventListener("click", () => {
      const next = root.dataset.theme === "dark" ? "light" : "dark";
      try { localStorage.setItem(KEY, next); } catch { /* storage blocked */ }
      apply(next);
    })
  );

  // Header shadow once the page scrolls.
  const header = document.querySelector(".site-header");
  const onScroll = () => header?.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile nav.
  const menuBtn = document.querySelector(".menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  const setMenu = (open) => {
    if (!menuBtn || !mobileNav) return;
    menuBtn.setAttribute("aria-expanded", String(open));
    mobileNav.dataset.open = String(open);
  };
  menuBtn?.addEventListener("click", () => setMenu(menuBtn.getAttribute("aria-expanded") !== "true"));
  mobileNav?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  // Accessible tabs (WAI-ARIA tabs pattern, automatic activation).
  document.querySelectorAll("[data-tabs]").forEach((group) => {
    const tabs = [...group.querySelectorAll('[role="tab"]')];
    const select = (tab, focus) => {
      const swap = () => tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
      });
      if (document.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) document.startViewTransition(swap);
      else swap();
      if (focus) tab.focus();
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => select(tab));
      tab.addEventListener("keydown", (e) => {
        const vertical = group.getAttribute("aria-orientation") === "vertical";
        const keys = vertical ? ["ArrowUp", "ArrowDown"] : ["ArrowLeft", "ArrowRight"];
        let next = null;
        if (e.key === keys[1] || e.key === (vertical ? "ArrowRight" : "ArrowDown")) next = tabs[(i + 1) % tabs.length];
        if (e.key === keys[0] || e.key === (vertical ? "ArrowLeft" : "ArrowUp")) next = tabs[(i - 1 + tabs.length) % tabs.length];
        if (e.key === "Home") next = tabs[0];
        if (e.key === "End") next = tabs[tabs.length - 1];
        if (next) { e.preventDefault(); select(next, true); }
      });
    });
  });

  // Live demo loads only when asked, so the page stays light.
  const startDemo = document.getElementById("start-demo");
  startDemo?.addEventListener("click", () => {
    const viewport = document.getElementById("demo-viewport");
    const frame = document.createElement("iframe");
    frame.src = "try/";
    frame.title = "Amicis Commerce Agents interactive demo with sample data";
    frame.loading = "eager";
    try {
      // Same origin as the demo, so its UI settings can follow the site theme.
      localStorage.setItem("amicis.commerceAgents.ui", JSON.stringify({ theme: root.dataset.theme, textSize: "large", voiceMuted: true }));
    } catch { /* storage blocked */ }
    viewport.querySelector(".demo-poster")?.remove();
    viewport.appendChild(frame);
    frame.focus();
  });

  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = String(new Date().getFullYear())));
})();
