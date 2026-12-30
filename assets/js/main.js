/* ============================================================
   导航：滚动底色、移动端菜单、当前区块高亮、页脚年份
   ============================================================ */

(function () {
  const nav = document.getElementById("nav");
  const toggle = document.getElementById("navToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  const mobileLinks = mobileMenu ? mobileMenu.querySelectorAll("a") : [];

  /* 滚动后给导航加磨砂纸底 */
  function onScroll() {
    if (!nav) return;
    nav.classList.toggle("is-scrolled", window.scrollY > 24);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* 移动端菜单 */
  function setMenu(open) {
    if (!toggle || !mobileMenu) return;
    toggle.setAttribute("aria-expanded", String(open));
    mobileMenu.classList.toggle("is-open", open);
    nav.classList.toggle("is-menu-open", open);
    document.body.style.overflow = open ? "hidden" : "";
  }

  if (toggle) {
    toggle.addEventListener("click", () => {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
  }
  mobileLinks.forEach((a) => a.addEventListener("click", () => setMenu(false)));
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenu(false);
  });

  /* 滚动高亮当前导航项 */
  const links = document.querySelectorAll(".nav__links a[href^='#']");
  const sections = [...links]
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = "#" + entry.target.id;
          links.forEach((a) =>
            a.classList.toggle("is-active", a.getAttribute("href") === id)
          );
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => spy.observe(s));
  }

  /* 页脚年份 */
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* 首屏右侧纸雕场景 */
  const heroArt = document.getElementById("heroArt");
  if (heroArt && window.CoverArt) heroArt.innerHTML = window.CoverArt.heroScene();

  /* 静态区块滚动入场 */
  if (window.observeReveals) window.observeReveals(document);
})();
