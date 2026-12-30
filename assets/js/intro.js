/* ============================================================
   首屏入场：标题逐字拆分上浮，错落 50ms
   减弱动态效果时直接显示，不做拆分隐藏
   ============================================================ */

(function () {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const words = document.querySelectorAll(".hero__word");

  if (reduce || !window.gsap) {
    document.querySelectorAll(".hero__fade").forEach((el) => {
      el.style.opacity = "1";
      el.style.transform = "none";
    });
    return;
  }

  words.forEach((word) => {
    const text = word.textContent;
    word.setAttribute("aria-label", text);
    word.innerHTML = "";
    Array.from(text).forEach((ch) => {
      const span = document.createElement("span");
      span.className = "char";
      span.setAttribute("aria-hidden", "true");
      span.textContent = ch;
      word.appendChild(span);
    });
  });

  const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

  tl.from(".hero .char", {
    yPercent: 118,
    duration: 0.95,
    stagger: 0.05
  }, 0.15);

  tl.from(".hero__fade", {
    opacity: 0,
    y: 26,
    duration: 0.85,
    stagger: 0.09
  }, "-=0.55");
})();
