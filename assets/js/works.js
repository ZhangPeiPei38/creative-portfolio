/* ============================================================
   作品网格渲染：数据来自 assets/content/projects.js
   ============================================================ */

(function () {
  const grid = document.getElementById("worksGrid");
  if (!grid || !window.PROJECTS) return;

  function cover(p) {
    if (p.coverImage) {
      return `<img src="${p.coverImage}" alt="${p.titleCn || p.title}" loading="lazy">`;
    }
    return window.CoverArt ? window.CoverArt.render(p.cover, p.id) : "";
  }

  grid.innerHTML = window.PROJECTS.map((p, i) => `
    <button class="work-card reveal" type="button" data-id="${p.id}"
            style="--d:${(i % 2) * 90}ms"
            aria-label="查看项目详情：${p.titleCn || p.title}">
      <span class="work-card__cover">${cover(p)}</span>
      <span class="work-card__meta">
        <span>${p.index} / ${p.year}</span>
        <span>${p.category}</span>
      </span>
      <span class="work-card__title">${p.title}</span>
      <span class="work-card__sub">${p.titleCn || ""}</span>
      <span class="work-card__line"><i></i></span>
    </button>
  `).join("");

  /* 作品数量随数据自动更新 */
  const countEl = document.getElementById("workCount");
  if (countEl) {
    countEl.textContent =
      `${String(window.PROJECTS.length).padStart(2, "0")} PROJECTS`;
  }

  /* 卡片渲染后再观察滚动入场 */
  if (window.observeReveals) window.observeReveals(grid);
})();
