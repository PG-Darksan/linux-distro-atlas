/* ==========================================================================
   Linuxディストリビューション完全図鑑 (Linux Distro Atlas) — Application Logic
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.LINUX_ATLAS_DATA;
  const CHARTS = window.LINUX_ATLAS_CHARTS;
  if (!DATA || !CHARTS) return;

  const FAMILY_COLORS = {
    debian: "var(--fam-debian)",
    ubuntu: "var(--fam-ubuntu)",
    redhat: "var(--fam-redhat)",
    arch: "var(--fam-arch)",
    suse: "var(--fam-suse)",
    indep: "var(--fam-indep)"
  };

  const VS_COLORS = ["#c55315", "#0f7162", "#1c5ba3"];

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function findDistro(id) {
    return DATA.distros.find((d) => d.id === id) || null;
  }

  // Shared compare selection state (max 3 distros)
  let compareIds = ["ubuntu", "cachyos", "fedora"];

  /* ------------------------------------------------------------------------
     Theme Persistence & Toggle
     ------------------------------------------------------------------------ */
  function initTheme() {
    const toggleBtn = document.getElementById("theme-toggle");
    const labelEl = document.getElementById("theme-label");
    const storageKey = "lda_theme_pref_v1";

    function applyTheme(theme) {
      document.documentElement.setAttribute("data-theme", theme);
      if (labelEl) {
        labelEl.textContent = theme === "dark" ? "ライト" : "ダーク";
      }
      if (toggleBtn) {
        toggleBtn.setAttribute("aria-pressed", String(theme === "dark"));
      }
    }

    let saved = null;
    try {
      saved = window.localStorage.getItem(storageKey);
    } catch (_) {
      saved = null;
    }

    const prefersDark =
      window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(saved === "dark" || saved === "light" ? saved : prefersDark ? "dark" : "light");

    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme") || "light";
        const next = current === "dark" ? "light" : "dark";
        applyTheme(next);
        try {
          window.localStorage.setItem(storageKey, next);
        } catch (_) {
          // ignore
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation Drawer & Scroll-Spy
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const menuBtn = document.getElementById("mobile-menu-btn");
    const drawer = document.getElementById("mobile-drawer");
    if (menuBtn && drawer) {
      menuBtn.addEventListener("click", () => {
        const open = drawer.classList.toggle("is-open");
        menuBtn.setAttribute("aria-expanded", String(open));
      });
      drawer.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => {
          drawer.classList.remove("is-open");
          menuBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    const navLinks = Array.from(document.querySelectorAll(".primary-nav .nav-link"));
    const sections = navLinks
      .map((a) => {
        const href = a.getAttribute("href");
        return href && href.startsWith("#") ? document.querySelector(href) : null;
      })
      .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute("id");
              navLinks.forEach((a) => {
                a.classList.toggle("is-active", a.getAttribute("href") === `#${id}`);
              });
            }
          });
        },
        { rootMargin: "-25% 0px -65% 0px", threshold: 0 }
      );
      sections.forEach((s) => obs.observe(s));
    }
  }

  /* ------------------------------------------------------------------------
     Section 01: Interactive Anatomy Stack Explorer
     ------------------------------------------------------------------------ */
  function initAnatomyExplorer() {
    const listEl = document.getElementById("anatomy-stack-list");
    const detailEl = document.getElementById("anatomy-detail-box");
    const countEl = document.getElementById("distro-total-count");
    if (countEl) countEl.textContent = String(DATA.distros.length);
    if (!listEl || !detailEl) return;

    let activeId = DATA.anatomyLayers[0].id;

    function render() {
      listEl.innerHTML = DATA.anatomyLayers
        .map((layer) => {
          const active = layer.id === activeId;
          return `
            <button type="button" class="stack-layer-btn ${active ? "is-active" : ""}" data-layer-id="${esc(layer.id)}" aria-pressed="${active}">
              <span class="stack-layer-left">
                <span class="stack-layer-idx">${esc(layer.idx)}</span>
                <span class="stack-layer-name">${esc(layer.name)}</span>
              </span>
              <span class="stack-layer-tag">${esc(layer.tag)}</span>
            </button>
          `;
        })
        .join("");

      const current = DATA.anatomyLayers.find((l) => l.id === activeId) || DATA.anatomyLayers[0];
      detailEl.innerHTML = `
        <div class="stack-detail-title">${esc(current.idx)} · ${esc(current.title)}</div>
        <p class="stack-detail-desc">${esc(current.desc)}</p>
        <div class="stack-detail-examples">
          ${current.examples.map((ex) => `<span class="mini-tag">${esc(ex)}</span>`).join("")}
        </div>
      `;

      listEl.querySelectorAll("[data-layer-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeId = btn.getAttribute("data-layer-id");
          render();
        });
      });
    }

    render();
  }

  /* ------------------------------------------------------------------------
     Section 02: Market Share Observatory (2026 Multi-Lens)
     ------------------------------------------------------------------------ */
  function initMarketShare() {
    const tabBar = document.getElementById("share-tab-bar");
    const titleEl = document.getElementById("share-chart-title");
    const srcEl = document.getElementById("share-chart-source");
    const hostEl = document.getElementById("share-chart-host");
    const insightsEl = document.getElementById("share-insights-host");
    const lensGrid = document.getElementById("share-lens-grid");

    if (lensGrid) {
      lensGrid.innerHTML = DATA.marketShare.lensCards
        .map(
          (c) => `
          <div class="share-lens-card">
            <div class="share-lens-cat">${esc(c.category)}</div>
            <div class="share-lens-leader">${esc(c.leader)}</div>
            <div class="share-lens-val">${esc(c.value)}</div>
            <p class="share-lens-note">${esc(c.note)}</p>
          </div>
        `
        )
        .join("");
    }

    if (!tabBar || !hostEl) return;
    let activeKey = "desktop";

    function render() {
      const ds = DATA.marketShare.datasets[activeKey];
      if (!ds) return;

      tabBar.querySelectorAll("[data-share-tab]").forEach((btn) => {
        const isOn = btn.getAttribute("data-share-tab") === activeKey;
        btn.classList.toggle("is-active", isOn);
        btn.setAttribute("aria-selected", String(isOn));
      });

      if (titleEl) titleEl.textContent = ds.title;
      if (srcEl) srcEl.textContent = ds.source;

      if (ds.chartType === "desktop-dual") {
        CHARTS.renderDesktopDualChart(hostEl, ds);
      } else if (ds.chartType === "server-split") {
        CHARTS.renderServerSplitChart(hostEl, ds);
      } else if (ds.chartType === "grouped-bar") {
        CHARTS.renderGroupedBarChart(hostEl, ds);
      } else {
        CHARTS.renderHorizontalBarChart(hostEl, ds);
      }

      if (insightsEl) {
        insightsEl.innerHTML = (ds.insights || [])
          .map((ins) => {
            const cls = ins.tone === "teal" ? "is-teal" : ins.tone === "warn" ? "is-warn" : "";
            return `
              <div class="callout-box ${cls}">
                <div class="callout-label">${esc(ins.label)}</div>
                <h3>${esc(ins.title)}</h3>
                <p>${esc(ins.body)}</p>
              </div>
            `;
          })
          .join("");
      }
    }

    tabBar.querySelectorAll("[data-share-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeKey = btn.getAttribute("data-share-tab");
        render();
      });
    });

    render();
  }

  /* ------------------------------------------------------------------------
     Section 03: Interactive Phylogenetic Lineage Tree
     ------------------------------------------------------------------------ */
  function initLineage() {
    const famBar = document.getElementById("lineage-family-bar");
    const svgHost = document.getElementById("lineage-svg-host");
    const inspector = document.getElementById("lineage-inspector");
    if (!famBar || !svgHost || !inspector) return;

    let activeFamily = "all";
    let selectedNodeId = "debian";

    function renderInspector() {
      const node = DATA.lineage.nodes.find((n) => n.id === selectedNodeId) || DATA.lineage.nodes[0];
      const distro = node.distroId ? findDistro(node.distroId) : null;

      if (distro) {
        inspector.innerHTML = `
          <div>
            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:4px;">
              <strong style="font-size:1.02rem;">${esc(distro.name)}</strong>
              <span class="family-label">${esc(distro.familyLabel)} · ${esc(distro.founded)}年〜</span>
              <span class="mini-tag">${esc(distro.pkg)}</span>
            </div>
            <p style="font-size:0.86rem; color:var(--ink-secondary); max-width:72ch;">${esc(distro.tagline)}</p>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="btn btn-primary btn-sm" id="lineage-open-detail">詳細スペックを見る</button>
            <button type="button" class="btn btn-secondary btn-sm" id="lineage-add-compare">性能比較へ追加</button>
          </div>
        `;
        const openBtn = document.getElementById("lineage-open-detail");
        const addBtn = document.getElementById("lineage-add-compare");
        if (openBtn) openBtn.addEventListener("click", () => openDistroModal(distro.id));
        if (addBtn) {
          addBtn.addEventListener("click", () => {
            addCompareDistro(distro.id);
            document.getElementById("vs-comparator")?.scrollIntoView({ behavior: "smooth" });
          });
        }
      } else {
        inspector.innerHTML = `
          <div>
            <div style="display:flex; align-items:center; gap:8px; margin-bottom:4px;">
              <strong style="font-size:1.02rem;">${esc(node.label)}</strong>
              <span class="family-label">${esc(node.year)}年〜</span>
            </div>
            <p style="font-size:0.86rem; color:var(--ink-secondary);">${esc(node.desc || "")}</p>
          </div>
        `;
      }
    }

    function renderTree() {
      famBar.innerHTML = DATA.lineage.families
        .map(
          (f) => `
          <button type="button" class="chip-btn ${activeFamily === f.id ? "is-active" : ""}" data-fam="${esc(f.id)}">
            <span style="width:8px; height:8px; border-radius:2px; background:${f.color}; display:inline-block;"></span>
            <span>${esc(f.name)}</span>
          </button>
        `
        )
        .join("");

      famBar.querySelectorAll("[data-fam]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeFamily = btn.getAttribute("data-fam");
          renderTree();
        });
      });

      CHARTS.renderLineageSvg(svgHost, DATA.lineage, activeFamily, selectedNodeId, (nodeId) => {
        selectedNodeId = nodeId;
        renderTree();
        renderInspector();
      });
    }

    renderTree();
    renderInspector();
  }

  /* ------------------------------------------------------------------------
     Compare State Synchronization (Catalog <-> VS Comparator)
     ------------------------------------------------------------------------ */
  let syncCatalogCardsFn = null;
  let syncVsFn = null;

  function renderCompareTray() {
    const tray = document.getElementById("compare-tray");
    const pillsEl = document.getElementById("compare-tray-pills");
    if (!tray || !pillsEl) return;

    if (!compareIds.length) {
      pillsEl.innerHTML = `<span style="font-size:0.82rem; color:var(--ink-muted);">下のカードから「比較」を押すと最大3つまで選べます</span>`;
      return;
    }

    pillsEl.innerHTML = compareIds
      .map((id) => {
        const d = findDistro(id);
        if (!d) return "";
        return `
          <span class="compare-pill">
            <span>${esc(d.name)}</span>
            <button type="button" data-remove-compare="${esc(id)}" aria-label="${esc(d.name)}を比較から外す">×</button>
          </span>
        `;
      })
      .join("");

    pillsEl.querySelectorAll("[data-remove-compare]").forEach((btn) => {
      btn.addEventListener("click", () => {
        toggleCompareDistro(btn.getAttribute("data-remove-compare"));
      });
    });
  }

  function toggleCompareDistro(id) {
    const idx = compareIds.indexOf(id);
    if (idx >= 0) {
      if (compareIds.length > 1) compareIds.splice(idx, 1);
    } else {
      if (compareIds.length >= 3) {
        compareIds.shift();
      }
      compareIds.push(id);
    }
    renderCompareTray();
    if (syncCatalogCardsFn) syncCatalogCardsFn();
    if (syncVsFn) syncVsFn();
  }

  function addCompareDistro(id) {
    if (!compareIds.includes(id)) {
      if (compareIds.length >= 3) compareIds.shift();
      compareIds.push(id);
      renderCompareTray();
      if (syncCatalogCardsFn) syncCatalogCardsFn();
      if (syncVsFn) syncVsFn();
    }
  }

  /* ------------------------------------------------------------------------
     Section 04: 31-Distro Encyclopedia
     ------------------------------------------------------------------------ */
  function initCatalog() {
    const searchInput = document.getElementById("catalog-search");
    const sortSelect = document.getElementById("catalog-sort");
    const relSelect = document.getElementById("catalog-release-filter");
    const catBar = document.getElementById("catalog-cat-bar");
    const famBar = document.getElementById("catalog-family-bar");
    const countNote = document.getElementById("catalog-count-note");
    const grid = document.getElementById("distro-grid");
    const clearBtn = document.getElementById("compare-clear-btn");
    const jumpBtn = document.getElementById("compare-jump-btn");
    if (!grid) return;

    const categories = [
      { id: "all", label: "すべて" },
      { id: "desktop", label: "デスクトップ" },
      { id: "server", label: "サーバー・企業" },
      { id: "gaming", label: "ゲーミング" },
      { id: "rolling", label: "ローリング・最新" },
      { id: "immutable", label: "イミュータブル・宣言型" },
      { id: "lightweight", label: "超軽量・組み込み" },
      { id: "security", label: "セキュリティ" }
    ];

    const families = [
      { id: "all", label: "全系統" },
      { id: "ubuntu", label: "Ubuntu系" },
      { id: "debian", label: "Debian系" },
      { id: "redhat", label: "Red Hat系" },
      { id: "arch", label: "Arch系" },
      { id: "suse", label: "SUSE系" },
      { id: "indep", label: "独立系" }
    ];

    let state = { q: "", cat: "all", fam: "all", rel: "all", sort: "recommended" };

    function renderFilterBars() {
      if (catBar) {
        catBar.innerHTML = categories
          .map(
            (c) =>
              `<button type="button" class="chip-btn ${state.cat === c.id ? "is-active" : ""}" data-cat="${c.id}">${esc(c.label)}</button>`
          )
          .join("");
        catBar.querySelectorAll("[data-cat]").forEach((btn) => {
          btn.addEventListener("click", () => {
            state.cat = btn.getAttribute("data-cat");
            renderFilterBars();
            renderGrid();
          });
        });
      }
      if (famBar) {
        famBar.innerHTML = families
          .map(
            (f) =>
              `<button type="button" class="chip-btn ${state.fam === f.id ? "is-active" : ""}" data-fam="${f.id}">${esc(f.label)}</button>`
          )
          .join("");
        famBar.querySelectorAll("[data-fam]").forEach((btn) => {
          btn.addEventListener("click", () => {
            state.fam = btn.getAttribute("data-fam");
            renderFilterBars();
            renderGrid();
          });
        });
      }
    }

    function renderGrid() {
      const q = state.q.trim().toLowerCase();
      let items = DATA.distros.filter((d) => {
        if (state.cat !== "all" && !d.categories.includes(state.cat)) return false;
        if (state.fam !== "all" && d.family !== state.fam) return false;
        if (state.rel !== "all" && d.releaseModel !== state.rel) return false;
        if (q) {
          const hay = [
            d.name,
            d.en,
            d.familyLabel,
            d.tagline,
            d.de,
            d.pkg,
            d.init,
            d.bestFor,
            ...(d.tags || [])
          ]
            .join(" ")
            .toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      items = items.slice().sort((a, b) => {
        switch (state.sort) {
          case "ram":
            return a.idleRamMb - b.idleRamMb;
          case "compute":
            return b.computeIndex - a.computeIndex;
          case "stability":
            return b.scores.stability - a.scores.stability;
          case "ease":
            return b.scores.ease - a.scores.ease;
          case "share":
            return b.scores.share - a.scores.share;
          case "founded":
            return a.founded - b.founded;
          default:
            return 0;
        }
      });

      if (countNote) {
        countNote.textContent = `${items.length} / ${DATA.distros.length} ディストリビューションを表示中`;
      }

      if (!items.length) {
        grid.innerHTML = `
          <div class="panel" style="grid-column:1 / -1; text-align:center; padding:36px;">
            <p style="font-weight:700; margin-bottom:8px;">条件に一致するディストリビューションが見つかりませんでした。</p>
            <p style="font-size:0.86rem; color:var(--ink-muted);">フィルタを解除するか、別のキーワードでお試しください。</p>
          </div>
        `;
        return;
      }

      grid.innerHTML = items
        .map((d) => {
          const dotCol = FAMILY_COLORS[d.family] || "var(--accent)";
          const selected = compareIds.includes(d.id);
          return `
            <article class="distro-card" id="distro-card-${esc(d.id)}">
              <div class="distro-card-head">
                <div class="distro-name-group">
                  <span class="distro-badge-dot" style="background:${dotCol};" aria-hidden="true"></span>
                  <div>
                    <h3 class="distro-name">${esc(d.name)}</h3>
                    <div class="distro-sub">${esc(d.latestVersion)} · ${esc(d.founded)}年〜</div>
                  </div>
                </div>
                <span class="family-label">${esc(d.familyLabel)}</span>
              </div>

              <p class="distro-tagline">${esc(d.tagline)}</p>

              <div class="distro-metrics-row">
                <div class="dm-cell">
                  <span class="dm-label">アイドルRAM</span>
                  <span class="dm-val">${d.idleRamMb} MB</span>
                </div>
                <div class="dm-cell">
                  <span class="dm-label">計算指数</span>
                  <span class="dm-val">${d.computeIndex.toFixed(1)}</span>
                </div>
                <div class="dm-cell">
                  <span class="dm-label">起動目安</span>
                  <span class="dm-val">${d.bootSec.toFixed(1)} 秒</span>
                </div>
              </div>

              <div class="score-bars">
                <div class="score-row">
                  <span class="score-row-label">安定性</span>
                  <div class="score-track"><div class="score-fill" style="width:${d.scores.stability}%;"></div></div>
                  <span class="score-num">${d.scores.stability}</span>
                </div>
                <div class="score-row">
                  <span class="score-row-label">性能</span>
                  <div class="score-track"><div class="score-fill is-accent" style="width:${d.scores.performance}%;"></div></div>
                  <span class="score-num">${d.scores.performance}</span>
                </div>
                <div class="score-row">
                  <span class="score-row-label">扱いやすさ</span>
                  <div class="score-track"><div class="score-fill" style="width:${d.scores.ease}%;"></div></div>
                  <span class="score-num">${d.scores.ease}</span>
                </div>
              </div>

              <div style="font-size:0.75rem; color:var(--ink-muted); margin-bottom:10px;">
                <strong>シェア・位置づけ：</strong>${esc(d.shareNote)}
              </div>

              <div class="distro-card-foot">
                <button type="button" class="btn btn-secondary btn-xs" data-open-detail="${esc(d.id)}">詳細スペック</button>
                <button
                  type="button"
                  class="btn btn-ghost btn-xs compare-toggle-btn ${selected ? "is-selected" : ""}"
                  data-toggle-compare="${esc(d.id)}"
                  aria-pressed="${selected}"
                >
                  ${selected ? "✓ 比較中" : "+ 比較に追加"}
                </button>
              </div>
            </article>
          `;
        })
        .join("");

      grid.querySelectorAll("[data-open-detail]").forEach((btn) => {
        btn.addEventListener("click", () => openDistroModal(btn.getAttribute("data-open-detail")));
      });
      grid.querySelectorAll("[data-toggle-compare]").forEach((btn) => {
        btn.addEventListener("click", () => toggleCompareDistro(btn.getAttribute("data-toggle-compare")));
      });
    }

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        state.q = searchInput.value;
        renderGrid();
      });
    }
    if (sortSelect) {
      sortSelect.addEventListener("change", () => {
        state.sort = sortSelect.value;
        renderGrid();
      });
    }
    if (relSelect) {
      relSelect.addEventListener("change", () => {
        state.rel = relSelect.value;
        renderGrid();
      });
    }
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        compareIds = ["ubuntu", "fedora"];
        renderCompareTray();
        renderGrid();
        if (syncVsFn) syncVsFn();
      });
    }
    if (jumpBtn) {
      jumpBtn.addEventListener("click", () => {
        document.getElementById("vs-comparator")?.scrollIntoView({ behavior: "smooth" });
      });
    }

    syncCatalogCardsFn = renderGrid;
    renderFilterBars();
    renderCompareTray();
    renderGrid();
  }

  /* ------------------------------------------------------------------------
     Distro Detail Modal
     ------------------------------------------------------------------------ */
  function openDistroModal(id) {
    const d = findDistro(id);
    const backdrop = document.getElementById("detail-backdrop");
    const content = document.getElementById("detail-modal-content");
    if (!d || !backdrop || !content) return;

    const dotCol = FAMILY_COLORS[d.family] || "var(--accent)";
    content.innerHTML = `
      <div class="modal-head">
        <div>
          <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap; margin-bottom:4px;">
            <span class="distro-badge-dot" style="background:${dotCol}; width:12px; height:12px;"></span>
            <h2 style="font-size:1.35rem;">${esc(d.name)}</h2>
            <span class="family-label">${esc(d.familyLabel)}</span>
            <span class="mini-tag">${esc(d.latestVersion)}</span>
          </div>
          <p style="font-size:0.86rem; color:var(--ink-muted);">${esc(d.en)} · ${esc(d.founded)}年創設</p>
        </div>
        <button type="button" class="btn btn-secondary btn-xs" id="detail-close-btn">閉じる (ESC)</button>
      </div>

      <div class="detail-grid">
        <div>
          <p style="font-size:0.94rem; color:var(--ink-secondary); line-height:1.72;">${esc(d.tagline)}</p>
          <dl class="spec-kv-grid">
            <div class="spec-kv"><dt>リリース方式</dt><dd>${esc(d.releaseLabel)}</dd></div>
            <div class="spec-kv"><dt>パッケージ管理</dt><dd>${esc(d.pkg)}</dd></div>
            <div class="spec-kv"><dt>デスクトップ環境</dt><dd>${esc(d.de)}</dd></div>
            <div class="spec-kv"><dt>Init / Cライブラリ</dt><dd>${esc(d.init)} / ${esc(d.libc)}</dd></div>
            <div class="spec-kv"><dt>標準ファイルシステム</dt><dd>${esc(d.fs)}</dd></div>
            <div class="spec-kv"><dt>アイドルRAM / 起動目安</dt><dd class="mono">${d.idleRamMb} MB / ${d.bootSec.toFixed(1)} 秒</dd></div>
            <div class="spec-kv"><dt>計算性能 / ゲーム指数</dt><dd class="mono">${d.computeIndex.toFixed(1)} / ${d.gamingIndex > 0 ? d.gamingIndex : "対象外"}</dd></div>
            <div class="spec-kv"><dt>コンテナ容量 / 最小RAM</dt><dd class="mono">${d.containerMb ? d.containerMb + " MiB" : "デスクトップ特化"} / ${d.minRamGb} GB</dd></div>
          </dl>

          <div class="callout-box is-teal" style="margin-top:10px;">
            <div class="callout-label">シェア・エコシステム上の位置づけ</div>
            <p><strong>${esc(d.shareNote)}</strong> — 最適用途：${esc(d.bestFor)}</p>
          </div>
        </div>

        <div class="panel-inset" style="text-align:center;">
          <div style="font-size:0.82rem; font-weight:700; margin-bottom:6px;">5軸特性プロフィール</div>
          <div id="detail-radar-host"></div>
          <div style="margin-top:12px; text-align:left;">
            <div style="font-size:0.74rem; color:var(--ink-muted); margin-bottom:4px;">代表的なパッケージコマンド</div>
            <div class="cmd-code-row" style="font-size:0.75rem;">
              <code>${esc(d.sampleCmd)}</code>
            </div>
          </div>
        </div>
      </div>

      <div class="pros-cons-grid">
        <div class="pc-box">
          <h4 style="color:var(--ok);">主な強み（Pros）</h4>
          <ul>${d.pros.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
        </div>
        <div class="pc-box">
          <h4 style="color:var(--warn);">注意点・トレードオフ（Cons）</h4>
          <ul>${d.cons.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>
        </div>
      </div>

      <div style="display:flex; justify-content:flex-end; gap:10px; margin-top:18px;">
        <button type="button" class="btn btn-primary btn-sm" id="detail-compare-go">性能比較ラボでこのOSを比べる</button>
      </div>
    `;

    CHARTS.renderRadarChart(
      document.getElementById("detail-radar-host"),
      [{ name: d.name, scores: d.scores, color: "#c55315" }],
      260
    );

    backdrop.hidden = false;
    document.body.style.overflow = "hidden";

    const closeBtn = document.getElementById("detail-close-btn");
    if (closeBtn) closeBtn.addEventListener("click", closeDistroModal);
    const cmpBtn = document.getElementById("detail-compare-go");
    if (cmpBtn) {
      cmpBtn.addEventListener("click", () => {
        addCompareDistro(d.id);
        closeDistroModal();
        document.getElementById("vs-comparator")?.scrollIntoView({ behavior: "smooth" });
      });
    }
  }

  function closeDistroModal() {
    const backdrop = document.getElementById("detail-backdrop");
    if (backdrop) {
      backdrop.hidden = true;
      document.body.style.overflow = "";
    }
  }

  /* ------------------------------------------------------------------------
     Section 05: Performance Benchmark Observatory & Head-to-Head VS Comparator
     ------------------------------------------------------------------------ */
  function initBenchmarks() {
    const tabBar = document.getElementById("bench-tab-bar");
    const titleEl = document.getElementById("bench-chart-title");
    const dirEl = document.getElementById("bench-chart-dir");
    const srcEl = document.getElementById("bench-chart-source");
    const hostEl = document.getElementById("bench-chart-host");
    const commEl = document.getElementById("bench-commentary");
    const factorsEl = document.getElementById("perf-factors-grid");

    if (factorsEl) {
      factorsEl.innerHTML = DATA.benchmarks.factors
        .map(
          (f) => `
          <div class="factor-card">
            <span class="factor-num">FACTOR ${esc(f.num)}</span>
            <h3>${esc(f.title)}</h3>
            <p>${esc(f.desc)}</p>
          </div>
        `
        )
        .join("");
    }

    let activeSuite = "compute";

    function renderSuite() {
      const s = DATA.benchmarks.suites[activeSuite];
      if (!s || !hostEl) return;

      tabBar?.querySelectorAll("[data-bench-tab]").forEach((btn) => {
        const on = btn.getAttribute("data-bench-tab") === activeSuite;
        btn.classList.toggle("is-active", on);
        btn.setAttribute("aria-selected", String(on));
      });

      if (titleEl) titleEl.textContent = s.title;
      if (dirEl) dirEl.textContent = s.directionLabel;
      if (srcEl) srcEl.textContent = s.source;
      if (commEl) commEl.textContent = s.commentary;

      CHARTS.renderHorizontalBarChart(hostEl, s);
    }

    tabBar?.querySelectorAll("[data-bench-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeSuite = btn.getAttribute("data-bench-tab");
        renderSuite();
      });
    });

    renderSuite();

    // Head-to-Head VS Comparator
    const selects = [
      document.getElementById("vs-select-0"),
      document.getElementById("vs-select-1"),
      document.getElementById("vs-select-2")
    ];
    const radarHost = document.getElementById("vs-radar-host");
    const tableHost = document.getElementById("vs-table-host");

    function populateSelects() {
      selects.forEach((sel, idx) => {
        if (!sel) return;
        const optNone = idx === 2 ? `<option value="">（3つ目を未選択）</option>` : "";
        sel.innerHTML =
          optNone +
          DATA.distros
            .map((d) => `<option value="${esc(d.id)}">${esc(d.name)}（${esc(d.familyLabel)}）</option>`)
            .join("");
      });
    }

    function renderVs() {
      selects.forEach((sel, idx) => {
        if (!sel) return;
        sel.value = compareIds[idx] || "";
      });

      const chosen = compareIds.map(findDistro).filter(Boolean);
      if (!chosen.length || !radarHost || !tableHost) return;

      CHARTS.renderRadarChart(
        radarHost,
        chosen.map((d, i) => ({
          name: d.name,
          scores: d.scores,
          color: VS_COLORS[i % VS_COLORS.length]
        })),
        310
      );

      const rows = [
        { label: "系統 / 初版", fn: (d) => `${d.familyLabel} (${d.founded}年)` },
        { label: "最新バージョン", fn: (d) => d.latestVersion },
        { label: "リリース方式", fn: (d) => d.releaseLabel },
        { label: "計算性能指数", fn: (d) => `<strong class="mono">${d.computeIndex.toFixed(1)} pts</strong>` },
        { label: "アイドルRAM", fn: (d) => `<strong class="mono">${d.idleRamMb} MB</strong>` },
        { label: "コールド起動", fn: (d) => `<strong class="mono">${d.bootSec.toFixed(1)} 秒</strong>` },
        { label: "ゲーミング指数", fn: (d) => `<span class="mono">${d.gamingIndex > 0 ? d.gamingIndex + " pts" : "対象外"}</span>` },
        { label: "コンテナ容量", fn: (d) => `<span class="mono">${d.containerMb ? d.containerMb + " MiB" : "—"}</span>` },
        { label: "パッケージ管理", fn: (d) => esc(d.pkg) },
        { label: "標準DE / FS", fn: (d) => `${esc(d.de)} / ${esc(d.fs)}` },
        { label: "Init / Libc", fn: (d) => `${esc(d.init)} / ${esc(d.libc)}` },
        { label: "シェア・位置づけ", fn: (d) => esc(d.shareNote) }
      ];

      tableHost.innerHTML = `
        <table class="data-table">
          <thead>
            <tr>
              <th>比較項目</th>
              ${chosen
                .map(
                  (d, i) => `
                <th>
                  <span style="display:inline-flex; align-items:center; gap:6px; color:var(--ink);">
                    <span class="vs-swatch" style="background:${VS_COLORS[i % VS_COLORS.length]};"></span>
                    <span>${esc(d.name)}</span>
                  </span>
                </th>
              `
                )
                .join("")}
            </tr>
          </thead>
          <tbody>
            ${rows
              .map(
                (r) => `
              <tr>
                <th>${esc(r.label)}</th>
                ${chosen.map((d) => `<td>${r.fn(d)}</td>`).join("")}
              </tr>
            `
              )
              .join("")}
          </tbody>
        </table>
      `;
    }

    populateSelects();
    selects.forEach((sel, idx) => {
      if (!sel) return;
      sel.addEventListener("change", () => {
        const next = [];
        selects.forEach((s) => {
          if (s && s.value && !next.includes(s.value)) next.push(s.value);
        });
        if (next.length) {
          compareIds = next;
          renderCompareTray();
          if (syncCatalogCardsFn) syncCatalogCardsFn();
          renderVs();
        }
      });
    });

    syncVsFn = renderVs;
    renderVs();
  }

  /* ------------------------------------------------------------------------
     Section 06: Interactive Distro Finder Wizard & Package Command Translator
     ------------------------------------------------------------------------ */
  function initDistroFinder() {
    const goalEl = document.getElementById("finder-goal");
    const ramEl = document.getElementById("finder-ram");
    const expEl = document.getElementById("finder-exp");
    const relEl = document.getElementById("finder-release");
    const outEl = document.getElementById("finder-results");
    if (!goalEl || !outEl) return;

    function computeMatches() {
      const goal = goalEl.value;
      const ram = Number(ramEl.value);
      const exp = expEl.value;
      const rel = relEl.value;

      const scored = DATA.distros.map((d) => {
        let score = 50;
        const reasons = [];

        // Goal matching
        if (goal === "daily") {
          if (d.categories.includes("desktop")) {
            score += 20;
            reasons.push("デスクトップ日常利用向けに完成度が高い");
          }
          score += d.scores.ease * 0.22;
        } else if (goal === "dev") {
          if (["ubuntu", "fedora", "arch", "cachyos", "nixos", "pop-os", "debian", "opensuse-tumbleweed", "fedora-silverblue"].includes(d.id)) {
            score += 24;
            reasons.push("開発ツールチェイン・コンテナ・情報量が豊富");
          }
          score += d.scores.freshness * 0.16;
        } else if (goal === "gaming") {
          if (d.categories.includes("gaming")) {
            score += 28;
            reasons.push("ゲーミング向け最適化・ドライバ対応が優秀");
          }
          score += (d.gamingIndex - 70) * 0.65;
        } else if (goal === "server") {
          if (d.categories.includes("server")) {
            score += 26;
            reasons.push("サーバー・クラウド本番運用に実績あり");
          }
          score += d.scores.stability * 0.22;
        } else if (goal === "oldpc") {
          if (d.categories.includes("lightweight") || d.idleRamMb <= 400) {
            score += 28;
            reasons.push(`アイドルRAM ${d.idleRamMb}MB と非常に軽量`);
          }
          score += d.scores.lightness * 0.25;
        } else if (goal === "container") {
          if (["alpine", "debian", "talos", "ubuntu", "nixos", "amazon-linux", "fedora-silverblue"].includes(d.id)) {
            score += 28;
            reasons.push("コンテナ・クラウドネイティブ・不変基盤に特化");
          }
          if (d.containerMb && d.containerMb <= 80) {
            score += 12;
            reasons.push(`軽量イメージ (${d.containerMb} MiB) でCI/CD高速`);
          }
        } else if (goal === "security") {
          if (d.categories.includes("security")) {
            score += 36;
            reasons.push("セキュリティ診断・匿名プライバシー保護専用設計");
          }
        }

        // RAM constraint
        if (ram <= 2) {
          if (d.idleRamMb <= 380) {
            score += 18;
            reasons.push("2GB以下メモリ環境でも軽快に動作");
          } else if (d.minRamGb >= 4) {
            score -= 26;
          }
        } else if (ram <= 4) {
          if (d.idleRamMb <= 750) score += 8;
          else score -= 8;
        } else {
          score += d.scores.performance * 0.08;
        }

        // Experience
        if (exp === "beginner") {
          if (d.scores.ease >= 85) {
            score += 16;
            reasons.push("GUI設定・ドキュメントが親切で導入しやすい");
          } else if (d.scores.ease < 55) {
            score -= 22;
          }
        } else if (exp === "intermediate") {
          score += d.scores.performance * 0.08 + d.scores.stability * 0.06;
        } else if (exp === "advanced") {
          if (["arch", "cachyos", "nixos", "gentoo", "void", "debian", "talos", "opensuse-tumbleweed", "fedora"].includes(d.id)) {
            score += 14;
            reasons.push("細かい制御・最適化・自動化ポテンシャルが高い");
          }
        }

        // Release preference
        if (rel !== "any") {
          if (d.releaseModel === rel) {
            score += 14;
            reasons.push(`希望の更新モデル（${d.releaseLabel}）に合致`);
          } else {
            score -= 6;
          }
        }

        const pct = Math.max(40, Math.min(99, Math.round(score)));
        return { distro: d, pct, reasons: reasons.slice(0, 3) };
      });

      scored.sort((a, b) => b.pct - a.pct);
      const top3 = scored.slice(0, 3);

      outEl.innerHTML = top3
        .map(
          (item, i) => `
          <div class="match-card ${i === 0 ? "is-top" : ""}">
            <div class="match-top-row">
              <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                <span class="match-rank">おすすめ第 ${i + 1} 位</span>
                <strong style="font-size:1.08rem;">${esc(item.distro.name)}</strong>
                <span class="family-label">${esc(item.distro.familyLabel)}</span>
              </div>
              <span class="match-score">適合度 ${item.pct}%</span>
            </div>
            <p style="font-size:0.85rem; color:var(--ink-secondary);">${esc(item.distro.tagline)}</p>
            <ul class="match-reasons">
              ${item.reasons.map((r) => `<li>${esc(r)}</li>`).join("")}
            </ul>
            <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center; justify-content:space-between;">
              <span class="mono" style="font-size:0.75rem; color:var(--ink-muted);">
                RAM: ${item.distro.idleRamMb}MB · 計算指数: ${item.distro.computeIndex} · ${esc(item.distro.pkg)}
              </span>
              <div style="display:flex; gap:6px;">
                <button type="button" class="btn btn-secondary btn-xs" data-finder-detail="${esc(item.distro.id)}">詳細を見る</button>
                <button type="button" class="btn btn-ghost btn-xs" data-finder-cmp="${esc(item.distro.id)}">+ 比較に追加</button>
              </div>
            </div>
          </div>
        `
        )
        .join("");

      outEl.querySelectorAll("[data-finder-detail]").forEach((b) => {
        b.addEventListener("click", () => openDistroModal(b.getAttribute("data-finder-detail")));
      });
      outEl.querySelectorAll("[data-finder-cmp]").forEach((b) => {
        b.addEventListener("click", () => {
          addCompareDistro(b.getAttribute("data-finder-cmp"));
          document.getElementById("vs-comparator")?.scrollIntoView({ behavior: "smooth" });
        });
      });
    }

    [goalEl, ramEl, expEl, relEl].forEach((el) => el && el.addEventListener("change", computeMatches));
    computeMatches();
  }

  function initCommandTranslator() {
    const taskBar = document.getElementById("cmd-task-bar");
    const grid = document.getElementById("cmd-grid");
    if (!taskBar || !grid) return;

    let activeTask = DATA.packageCommands.tasks[0].id;

    function render() {
      taskBar.innerHTML = DATA.packageCommands.tasks
        .map(
          (t) =>
            `<button type="button" class="chip-btn ${activeTask === t.id ? "is-active" : ""}" data-cmd-task="${esc(t.id)}">${esc(t.label)}</button>`
        )
        .join("");

      taskBar.querySelectorAll("[data-cmd-task]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeTask = btn.getAttribute("data-cmd-task");
          render();
        });
      });

      grid.innerHTML = DATA.packageCommands.managers
        .map((m) => {
          const cmd = m.cmds[activeTask] || "";
          return `
            <div class="cmd-item">
              <div class="cmd-head">
                <span class="cmd-distro">${esc(m.name)}</span>
                <span class="cmd-pkg">${esc(m.distros)}</span>
              </div>
              <div class="cmd-code-row">
                <code>${esc(cmd)}</code>
                <button type="button" class="cmd-copy-btn" data-copy-cmd="${esc(cmd)}">コピー</button>
              </div>
            </div>
          `;
        })
        .join("");

      grid.querySelectorAll("[data-copy-cmd]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const text = btn.getAttribute("data-copy-cmd");
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(() => {
              btn.textContent = "コピー済";
              window.setTimeout(() => (btn.textContent = "コピー"), 1400);
            });
          } else {
            btn.textContent = "選択可";
          }
        });
      });
    }

    render();
  }

  /* ------------------------------------------------------------------------
     Section 07: 15-Question Interactive Mastery Quiz & 32-Term Glossary
     ------------------------------------------------------------------------ */
  function initQuiz() {
    const catBtns = document.querySelectorAll("[data-quiz-cat]");
    const counterEl = document.getElementById("quiz-counter");
    const scoreEl = document.getElementById("quiz-score");
    const progressEl = document.getElementById("quiz-progress-fill");
    const bodyEl = document.getElementById("quiz-body");
    if (!bodyEl) return;

    let activeCat = "all";
    let pool = [];
    let idx = 0;
    let score = 0;
    let answered = false;

    function startPool() {
      pool =
        activeCat === "all"
          ? DATA.quiz.slice()
          : DATA.quiz.filter((q) => q.cat === activeCat);
      idx = 0;
      score = 0;
      answered = false;
      render();
    }

    function render() {
      const total = pool.length;
      if (counterEl) counterEl.textContent = `問題 ${Math.min(idx + 1, total)} / ${total}`;
      if (scoreEl) scoreEl.textContent = `正解 ${score} 問`;
      if (progressEl) progressEl.style.width = `${(idx / Math.max(1, total)) * 100}%`;

      if (idx >= total) {
        if (progressEl) progressEl.style.width = "100%";
        const pct = Math.round((score / Math.max(1, total)) * 100);
        const rank =
          pct >= 90
            ? "カーネル・マスター級"
            : pct >= 70
              ? "シニアLinuxエンジニア級"
              : pct >= 50
                ? "ディストリ探検家級"
                : "入門スタート級";
        bodyEl.innerHTML = `
          <div style="text-align:center; padding:18px 8px;">
            <div class="mono" style="font-size:0.8rem; color:var(--teal); font-weight:700;">QUIZ COMPLETE</div>
            <h3 style="font-size:1.5rem; margin:6px 0;">${score} / ${total} 問正解（${pct}%） — ${rank}</h3>
            <p style="font-size:0.88rem; color:var(--ink-secondary); margin-bottom:16px;">別のカテゴリに挑戦するか、図鑑・ベンチマーク解説を振り返ってみましょう。</p>
            <button type="button" class="btn btn-primary btn-sm" id="quiz-restart-btn">もう一度挑戦する</button>
          </div>
        `;
        document.getElementById("quiz-restart-btn")?.addEventListener("click", startPool);
        return;
      }

      const item = pool[idx];
      bodyEl.innerHTML = `
        <div class="quiz-question">Q${idx + 1}. ${esc(item.q)}</div>
        <div class="quiz-options">
          ${item.options
            .map(
              (opt, i) => `
            <button type="button" class="quiz-opt-btn" data-opt-idx="${i}">
              <span class="mono" style="opacity:0.65; margin-right:6px;">${String.fromCharCode(65 + i)}.</span>${esc(opt)}
            </button>
          `
            )
            .join("")}
        </div>
        <div id="quiz-feedback-area"></div>
      `;

      bodyEl.querySelectorAll("[data-opt-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (answered) return;
          answered = true;
          const pick = Number(btn.getAttribute("data-opt-idx"));
          const isOk = pick === item.ans;
          if (isOk) score += 1;
          if (scoreEl) scoreEl.textContent = `正解 ${score} 問`;

          bodyEl.querySelectorAll("[data-opt-idx]").forEach((b) => {
            b.disabled = true;
            const bi = Number(b.getAttribute("data-opt-idx"));
            if (bi === item.ans) b.classList.add("is-correct");
            else if (bi === pick && !isOk) b.classList.add("is-wrong");
          });

          const fb = document.getElementById("quiz-feedback-area");
          if (fb) {
            fb.innerHTML = `
              <div class="quiz-explain">
                <strong style="color:${isOk ? "var(--ok)" : "var(--err)"};">${isOk ? "正解！" : "不正解"}</strong>
                <p style="margin-top:5px;">${esc(item.explain)}</p>
                <div style="margin-top:12px;">
                  <button type="button" class="btn btn-primary btn-xs" id="quiz-next-btn">
                    ${idx + 1 < total ? "次の問題へ →" : "結果を見る"}
                  </button>
                </div>
              </div>
            `;
            document.getElementById("quiz-next-btn")?.addEventListener("click", () => {
              idx += 1;
              answered = false;
              render();
            });
          }
        });
      });
    }

    catBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCat = btn.getAttribute("data-quiz-cat");
        catBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        startPool();
      });
    });

    startPool();
  }

  function initGlossary() {
    const searchEl = document.getElementById("glossary-search");
    const catBar = document.getElementById("glossary-cat-bar");
    const grid = document.getElementById("glossary-grid");
    if (!grid || !catBar) return;

    const cats = ["すべて", ...Array.from(new Set(DATA.glossary.map((g) => g.cat)))];
    let activeCat = "すべて";
    let query = "";

    function render() {
      catBar.innerHTML = cats
        .map(
          (c) =>
            `<button type="button" class="chip-btn ${activeCat === c ? "is-active" : ""}" data-gcat="${esc(c)}">${esc(c)}</button>`
        )
        .join("");

      catBar.querySelectorAll("[data-gcat]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeCat = btn.getAttribute("data-gcat");
          render();
        });
      });

      const q = query.trim().toLowerCase();
      const filtered = DATA.glossary.filter((g) => {
        if (activeCat !== "すべて" && g.cat !== activeCat) return false;
        if (q && !(g.term.toLowerCase().includes(q) || g.def.toLowerCase().includes(q) || g.cat.toLowerCase().includes(q))) {
          return false;
        }
        return true;
      });

      grid.innerHTML = filtered
        .map(
          (g) => `
          <div class="glossary-item">
            <span class="glossary-cat">${esc(g.cat)}</span>
            <div class="glossary-term">${esc(g.term)}</div>
            <p class="glossary-def">${esc(g.def)}</p>
          </div>
        `
        )
        .join("");
    }

    if (searchEl) {
      searchEl.addEventListener("input", () => {
        query = searchEl.value;
        render();
      });
    }

    render();
  }

  /* ------------------------------------------------------------------------
     Global Search Modal (Cmd+K / Ctrl+K)
     ------------------------------------------------------------------------ */
  function initGlobalSearch() {
    const openBtn = document.getElementById("search-open-btn");
    const closeBtn = document.getElementById("search-close-btn");
    const backdrop = document.getElementById("search-backdrop");
    const input = document.getElementById("global-search-input");
    const resultsEl = document.getElementById("global-search-results");
    if (!backdrop || !input || !resultsEl) return;

    const index = [
      ...DATA.distros.map((d) => ({
        type: "ディストリ",
        title: d.name,
        sub: `${d.familyLabel} · ${d.latestVersion} · ${d.pkg}`,
        hay: `${d.name} ${d.en} ${d.familyLabel} ${d.tagline} ${d.pkg} ${d.de} ${(d.tags || []).join(" ")}`.toLowerCase(),
        action: () => {
          closeModal();
          openDistroModal(d.id);
        }
      })),
      ...DATA.glossary.map((g) => ({
        type: "用語",
        title: g.term,
        sub: g.def,
        hay: `${g.term} ${g.cat} ${g.def}`.toLowerCase(),
        action: () => {
          closeModal();
          const gs = document.getElementById("glossary-search");
          if (gs) {
            gs.value = g.term;
            gs.dispatchEvent(new Event("input"));
          }
          document.getElementById("glossary-section")?.scrollIntoView({ behavior: "smooth" });
        }
      }))
    ];

    function renderResults(q) {
      const term = q.trim().toLowerCase();
      const hits = (term ? index.filter((x) => x.hay.includes(term)) : index.slice(0, 8)).slice(0, 14);
      if (!hits.length) {
        resultsEl.innerHTML = `<div style="padding:18px; text-align:center; font-size:0.86rem; color:var(--ink-muted);">一致する項目がありません。</div>`;
        return;
      }
      resultsEl.innerHTML = hits
        .map(
          (h, i) => `
          <button type="button" class="search-result-btn" data-hit-idx="${i}">
            <div style="min-width:0;">
              <div style="font-weight:700; font-size:0.9rem;">${esc(h.title)}</div>
              <div style="font-size:0.78rem; color:var(--ink-muted); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; max-width:440px;">${esc(h.sub)}</div>
            </div>
            <span class="mini-tag" style="flex-shrink:0;">${esc(h.type)}</span>
          </button>
        `
        )
        .join("");

      resultsEl.querySelectorAll("[data-hit-idx]").forEach((btn) => {
        const hit = hits[Number(btn.getAttribute("data-hit-idx"))];
        btn.addEventListener("click", hit.action);
      });
    }

    function openModal() {
      backdrop.hidden = false;
      document.body.style.overflow = "hidden";
      input.value = "";
      renderResults("");
      window.setTimeout(() => input.focus(), 20);
    }

    function closeModal() {
      backdrop.hidden = true;
      document.body.style.overflow = "";
    }

    if (openBtn) openBtn.addEventListener("click", openModal);
    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal();
    });
    input.addEventListener("input", () => renderResults(input.value));

    const detailBackdrop = document.getElementById("detail-backdrop");
    if (detailBackdrop) {
      detailBackdrop.addEventListener("click", (e) => {
        if (e.target === detailBackdrop) closeDistroModal();
      });
    }

    document.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (backdrop.hidden) openModal();
        else closeModal();
      } else if (e.key === "Escape") {
        if (!backdrop.hidden) closeModal();
        if (detailBackdrop && !detailBackdrop.hidden) closeDistroModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Bootstrap All Modules on DOMContentLoaded
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initNavigation();
    initAnatomyExplorer();
    initMarketShare();
    initLineage();
    initCatalog();
    initBenchmarks();
    initDistroFinder();
    initCommandTranslator();
    initQuiz();
    initGlossary();
    initGlobalSearch();

    if (typeof window.initLDAVisitorCounter === "function") {
      window.initLDAVisitorCounter();
    }
  });
})();
