/* ============================================================
   项目详情：从被点击卡片位置圆形遮罩展开
   - 支持 Esc / 关闭按钮 / 浏览器后退
   - 打开时锁定背景滚动、焦点进入、关闭后归还焦点
   - 尊重 prefers-reduced-motion
   ============================================================ */

(function () {
  const grid = document.getElementById("worksGrid");
  const overlay = document.getElementById("case");
  const clip = document.getElementById("caseClip");
  const body = document.getElementById("caseBody");
  const closeBtn = document.getElementById("caseClose");

  if (!grid || !overlay || !clip || !body || !closeBtn) return;

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let lastTrigger = null;
  let currentId = null;
  let isOpen = false;

  function getProject(id) {
    return (window.PROJECTS || []).find((p) => p.id === id);
  }

  function coverOf(p, variantKey) {
    if (p.coverImage && !variantKey) {
      return `<img src="${p.coverImage}" alt="${p.titleCn || p.title}" loading="lazy">`;
    }
    const variant = variantKey || p.cover;
    return window.CoverArt ? window.CoverArt.render(variant, p.id + variantKey || "cover") : "";
  }

  function metricsHTML(p) {
    if (!p.metrics || !p.metrics.length) return "";
    return `
      <div class="case__metrics">
        ${p.metrics.map((m) => `
          <div class="case__metric">
            <strong>${m.value}</strong>
            <span>${m.label}</span>
          </div>`).join("")}
      </div>`;
  }

  function galleryHTML(p) {
    if (!p.gallery || !p.gallery.length) return "";
    return `
      <div class="case__gallery">
        ${p.gallery.map((v, i) => `<div>${coverOf(p, v + i)}</div>`).join("")}
      </div>`;
  }

  function buildCase(p) {
    return `
      <div class="case__cover">${coverOf(p)}</div>
      <p class="case__eyebrow">${p.index} — ${p.category} · ${p.year}</p>
      <h2 class="case__title" id="caseTitle">${p.title}</h2>
      <p class="case__title-cn">${p.titleCn || ""}</p>

      <div class="case__grid">
        <div class="case__desc">
          ${(p.paragraphs || []).map((t) => `<p>${t}</p>`).join("")}
        </div>
        <aside class="case__info">
          ${p.services && p.services.length ? `
            <div>
              <h3>服务范围</h3>
              <ul>${p.services.map((s) => `<li>${s}</li>`).join("")}</ul>
            </div>` : ""}
          ${p.role ? `
            <div>
              <h3>担任角色</h3>
              <p>${p.role}</p>
            </div>` : ""}
        </aside>
      </div>

      ${metricsHTML(p)}
      ${galleryHTML(p)}

      <button class="case__back" type="button" data-case-close>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
          <path d="M19 12H5M11 18l-6-6 6-6" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        返回作品列表
      </button>`;
  }

  function circleAt(x, y, r) {
    clip.style.clipPath = `circle(${r}px at ${x}px ${y}px)`;
    clip.style.webkitClipPath = `circle(${r}px at ${x}px ${y}px)`;
  }

  function centerOf(trigger) {
    const cover = trigger && trigger.querySelector
      ? (trigger.querySelector(".work-card__cover") || trigger)
      : null;
    const rect = cover ? cover.getBoundingClientRect() : null;
    if (rect && (rect.width || rect.height)) {
      return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    }
    return { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  }

  function maxRadius(x, y) {
    return Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );
  }

  function trapFocus(e) {
    if (e.key !== "Tab" || !isOpen) return;
    const focusables = overlay.querySelectorAll(
      'button[href], a[href], input, textarea, select, [tabindex]:not([tabindex="-1"])'
    );
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  function open(id, trigger, options = {}) {
    const p = getProject(id);
    if (!p) return;

    currentId = id;
    lastTrigger = trigger || null;
    body.innerHTML = buildCase(p);
    overlay.hidden = false;
    document.body.classList.add("case-open");
    clip.scrollTop = 0;
    isOpen = true;

    if (reduce || options.instant || !window.gsap) {
      clip.style.clipPath = "none";
      closeBtn.style.opacity = "1";
    } else {
      const { x, y } = centerOf(lastTrigger);
      const r = maxRadius(x, y);
      const proxy = { r: 0 };
      closeBtn.style.opacity = "0";
      gsap.killTweensOf(proxy);
      gsap.to(proxy, {
        r,
        duration: 0.72,
        ease: "power3.inOut",
        onUpdate: () => circleAt(x, y, proxy.r),
        onComplete: () => {
          clip.style.clipPath = "none";
          clip.style.webkitClipPath = "none";
        }
      });
      gsap.to(closeBtn, { opacity: 1, duration: 0.35, delay: 0.38 });
    }

    closeBtn.focus();

    if (!options.silentHash && location.hash !== `#work/${id}`) {
      history.pushState({ case: id }, "", `#work/${id}`);
    }
  }

  function hide() {
    overlay.hidden = true;
    clip.style.clipPath = "";
    clip.style.webkitClipPath = "";
    closeBtn.style.opacity = "";
    document.body.classList.remove("case-open");
    isOpen = false;
    currentId = null;
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  }

  function close(options = {}) {
    if (!isOpen) return;

    if (options.instant || reduce || !window.gsap) {
      hide();
    } else {
      const { x, y } = centerOf(lastTrigger);
      const r = maxRadius(x, y);
      const proxy = { r };
      gsap.to(closeBtn, { opacity: 0, duration: 0.2 });
      gsap.killTweensOf(proxy);
      gsap.to(proxy, {
        r: 0,
        duration: 0.55,
        ease: "power3.inOut",
        onUpdate: () => circleAt(x, y, proxy.r),
        onComplete: hide
      });
    }

    if (!options.silentHash && /^#work\//.test(location.hash)) {
      history.replaceState(null, "", location.pathname + location.search);
    }
  }

  /* 事件委托：点击作品卡片 */
  grid.addEventListener("click", (e) => {
    const card = e.target.closest(".work-card");
    if (card) open(card.dataset.id, card);
  });

  closeBtn.addEventListener("click", () => close());
  body.addEventListener("click", (e) => {
    if (e.target.closest("[data-case-close]")) close();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isOpen) close();
    trapFocus(e);
  });

  window.addEventListener("popstate", () => {
    const match = location.hash.match(/^#work\/([\w-]+)/);
    if (match && getProject(match[1])) {
      if (!isOpen || currentId !== match[1]) open(match[1], null, { instant: true, silentHash: true });
    } else if (isOpen) {
      close({ instant: true, silentHash: true });
    }
  });

  /* 直接打开 #work/xxx 链接 */
  const initial = location.hash.match(/^#work\/([\w-]+)/);
  if (initial && getProject(initial[1])) {
    open(initial[1], null, { instant: true, silentHash: true });
  }

  window.CaseView = { open, close };
})();
