/* ============================================================
   滚动进入：淡入 + 轻微上移（IntersectionObserver）
   ============================================================ */

window.observeReveals = function (root) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const nodes = (root || document).querySelectorAll(".reveal:not(.is-in)");

  if (reduce || !("IntersectionObserver" in window)) {
    nodes.forEach((el) => el.classList.add("is-in"));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
  );

  nodes.forEach((el) => io.observe(el));
};
