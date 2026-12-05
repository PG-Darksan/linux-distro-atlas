/* ==========================================================================
   Linux Distro Atlas — Crisp Theme-Aware SVG Visualization Engine
   Zero external CDN dependency; adapts seamlessly to Light & Dark themes
   ========================================================================== */

window.LINUX_ATLAS_CHARTS = (function () {
  "use strict";

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatNum(val, unit) {
    if (unit === " hits/日") return Math.round(val).toLocaleString("ja-JP") + unit;
    if (unit === " MB") return Math.round(val).toLocaleString("ja-JP") + unit;
    if (Number.isInteger(val) && unit !== "%") return val + unit;
    return val.toFixed(unit === "%" && val < 10 ? 2 : 1) + unit;
  }

  /* ------------------------------------------------------------------------
     1. Generic Horizontal Bar Chart (SVG)
     ------------------------------------------------------------------------ */
  function renderHorizontalBarChart(container, cfg) {
    if (!container) return;
    const bars = cfg.bars || [];
    const unit = cfg.unit || "%";
    const maxVal = cfg.maxVal || Math.max(...bars.map((b) => b.value), 1) * 1.12;
    const rowH = 44;
    const padTop = 14;
    const padBottom = 16;
    const labelW = 282;
    const valW = 86;
    const width = 800;
    const plotW = width - labelW - valW - 18;
    const height = padTop + bars.length * rowH + padBottom;

    let gridSvg = "";
    const ticks = 4;
    for (let i = 0; i <= ticks; i++) {
      const gx = labelW + (plotW * i) / ticks;
      gridSvg += `<line x1="${gx}" y1="${padTop - 4}" x2="${gx}" y2="${height - padBottom}" stroke="var(--border)" stroke-dasharray="${i === 0 ? "none" : "3 4"}" stroke-width="1"/>`;
    }

    const rowsSvg = bars
      .map((b, idx) => {
        const y = padTop + idx * rowH;
        const barW = Math.max(4, Math.min(plotW, (b.value / maxVal) * plotW));
        const valText = formatNum(b.value, unit);
        const weight = b.highlight ? 700 : 500;
        const fill = b.color || "var(--teal)";
        return `
          <g>
            <text x="${labelW - 12}" y="${y + 16}" text-anchor="end" font-size="12.5" font-weight="${weight}" fill="var(--ink)" font-family="var(--font-sans)">${esc(b.label)}</text>
            ${
              b.note
                ? `<text x="${labelW - 12}" y="${y + 31}" text-anchor="end" font-size="10.2" fill="var(--ink-muted)" font-family="var(--font-sans)">${esc(b.note)}</text>`
                : ""
            }
            <rect x="${labelW}" y="${y + 7}" width="${plotW}" height="16" rx="4" fill="var(--bg-subtle)"/>
            <rect x="${labelW}" y="${y + 7}" width="${barW.toFixed(1)}" height="16" rx="4" fill="${fill}" opacity="${b.highlight ? "1" : "0.86"}"/>
            <text x="${labelW + barW + 8}" y="${y + 19.5}" font-size="12" font-weight="700" fill="var(--ink)" font-family="var(--font-mono)">${esc(valText)}</text>
          </g>
        `;
      })
      .join("");

    container.innerHTML = `
      <svg class="chart-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(cfg.title || "比較チャート")}">
        ${gridSvg}
        ${rowsSvg}
      </svg>
    `;
  }

  /* ------------------------------------------------------------------------
     2. Grouped Dual-Bar Chart (Stack Overflow Personal vs Professional)
     ------------------------------------------------------------------------ */
  function renderGroupedBarChart(container, cfg) {
    if (!container) return;
    const groups = cfg.groups || [];
    const maxVal = cfg.maxVal || 32;
    const unit = cfg.unit || "%";
    const [nameA, nameB] = cfg.seriesNames || ["Series A", "Series B"];
    const [colA, colB] = cfg.seriesColors || ["#0f7162", "#c55315"];

    const rowH = 54;
    const padTop = 36;
    const padBottom = 16;
    const labelW = 196;
    const valW = 68;
    const width = 760;
    const plotW = width - labelW - valW - 14;
    const height = padTop + groups.length * rowH + padBottom;

    let gridSvg = "";
    for (let i = 0; i <= 4; i++) {
      const gx = labelW + (plotW * i) / 4;
      const tickVal = Math.round((maxVal * i) / 4);
      gridSvg += `
        <line x1="${gx}" y1="${padTop - 4}" x2="${gx}" y2="${height - padBottom}" stroke="var(--border)" stroke-dasharray="${i === 0 ? "none" : "3 4"}" stroke-width="1"/>
        <text x="${gx}" y="${height - 2}" text-anchor="middle" font-size="10" fill="var(--ink-faint)" font-family="var(--font-mono)">${tickVal}%</text>
      `;
    }

    const legendSvg = `
      <g transform="translate(${labelW}, 8)">
        <rect x="0" y="0" width="12" height="12" rx="3" fill="${colA}"/>
        <text x="18" y="10" font-size="11.5" font-weight="600" fill="var(--ink-secondary)" font-family="var(--font-sans)">${esc(nameA)}</text>
        <rect x="175" y="0" width="12" height="12" rx="3" fill="${colB}"/>
        <text x="193" y="10" font-size="11.5" font-weight="600" fill="var(--ink-secondary)" font-family="var(--font-sans)">${esc(nameB)}</text>
      </g>
    `;

    const rowsSvg = groups
      .map((g, idx) => {
        const y = padTop + idx * rowH;
        const wA = Math.max(3, (g.a / maxVal) * plotW);
        const wB = Math.max(3, (g.b / maxVal) * plotW);
        return `
          <g>
            <text x="${labelW - 12}" y="${y + 18}" text-anchor="end" font-size="12.5" font-weight="700" fill="var(--ink)" font-family="var(--font-sans)">${esc(g.label)}</text>
            <text x="${labelW - 12}" y="${y + 33}" text-anchor="end" font-size="10" fill="var(--ink-muted)" font-family="var(--font-sans)">${esc(g.note || "")}</text>
            <rect x="${labelW}" y="${y + 5}" width="${wA.toFixed(1)}" height="13" rx="3" fill="${colA}"/>
            <text x="${labelW + wA + 6}" y="${y + 15.5}" font-size="11" font-weight="700" fill="var(--ink)" font-family="var(--font-mono)">${g.a.toFixed(1)}${unit}</text>
            <rect x="${labelW}" y="${y + 22}" width="${wB.toFixed(1)}" height="13" rx="3" fill="${colB}"/>
            <text x="${labelW + wB + 6}" y="${y + 32.5}" font-size="11" font-weight="700" fill="var(--ink)" font-family="var(--font-mono)">${g.b.toFixed(1)}${unit}</text>
          </g>
        `;
      })
      .join("");

    container.innerHTML = `
      <svg class="chart-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(cfg.title || "開発者OSシェア比較")}">
        ${legendSvg}
        ${gridSvg}
        ${rowsSvg}
      </svg>
    `;
  }

  /* ------------------------------------------------------------------------
     3. Desktop Dual Chart (Desktop OS Share + 2021-2026 Growth Trend + All Devices)
     ------------------------------------------------------------------------ */
  function renderDesktopDualChart(container, ds) {
    if (!container) return;

    // Top: Desktop OS Share bars
    const barsWrap = document.createElement("div");
    renderHorizontalBarChart(barsWrap, {
      title: "世界デスクトップOSシェア（2026年6月）",
      bars: ds.desktopBars,
      unit: "%",
      maxVal: 64
    });

    // Middle: 2021-2026 Trend SVG
    const pts = ds.trendPoints || [];
    const tw = 760;
    const th = 165;
    const pl = 52;
    const pr = 26;
    const pt = 28;
    const pb = 30;
    const pw = tw - pl - pr;
    const ph = th - pt - pb;
    const minY = 0;
    const maxY = 5.5;

    const coords = pts.map((p, i) => {
      const x = pl + (pw * i) / Math.max(1, pts.length - 1);
      const y = pt + ph - ((p.val - minY) / (maxY - minY)) * ph;
      return { ...p, x, y };
    });

    const linePath = coords.map((c, i) => `${i === 0 ? "M" : "L"}${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(" ");
    const areaPath =
      linePath +
      ` L${coords[coords.length - 1].x.toFixed(1)},${(pt + ph).toFixed(1)} L${coords[0].x.toFixed(1)},${(pt + ph).toFixed(1)} Z`;

    const trendSvg = `
      <div style="margin-top:18px; padding-top:16px; border-top:1px solid var(--border);">
        <div style="display:flex; justify-content:space-between; align-items:baseline; margin-bottom:8px; gap:8px; flex-wrap:wrap;">
          <strong style="font-size:0.9rem;">デスクトップLinux 世界シェア推移（2021–2026）</strong>
          <span class="mono" style="font-size:0.74rem; color:var(--ink-muted);">StatCounter年間水準 · 4年間で約1.6倍成長</span>
        </div>
        <svg class="chart-svg" viewBox="0 0 ${tw} ${th}" role="img" aria-label="デスクトップLinuxシェア推移">
          ${[0, 2, 4, 5].map((v) => {
            const y = pt + ph - ((v - minY) / (maxY - minY)) * ph;
            return `
              <line x1="${pl}" y1="${y.toFixed(1)}" x2="${tw - pr}" y2="${y.toFixed(1)}" stroke="var(--border)" stroke-dasharray="${v === 0 ? "none" : "3 4"}" stroke-width="1"/>
              <text x="${pl - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="10.5" fill="var(--ink-muted)" font-family="var(--font-mono)">${v}%</text>
            `;
          }).join("")}
          <path d="${areaPath}" fill="var(--accent)" opacity="0.12"/>
          <path d="${linePath}" fill="none" stroke="var(--accent)" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
          ${coords
            .map(
              (c) => `
            <circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="4.5" fill="var(--surface)" stroke="var(--accent)" stroke-width="2.4"/>
            <text x="${c.x.toFixed(1)}" y="${(c.y - 10).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)" font-family="var(--font-mono)">${c.val.toFixed(2)}%</text>
            <text x="${c.x.toFixed(1)}" y="${th - 8}" text-anchor="middle" font-size="11" fill="var(--ink-muted)" font-family="var(--font-mono)">${esc(c.year)}</text>
          `
            )
            .join("")}
        </svg>
      </div>
    `;

    // Bottom: All-Platform Stacked Bar (Android Linux Kernel 36.21%)
    const totalAll = ds.allPlatformBars.reduce((acc, x) => acc + x.value, 0);
    let offsetPct = 0;
    const segsHtml = ds.allPlatformBars
      .map((s) => {
        const wPct = (s.value / totalAll) * 100;
        const left = offsetPct;
        offsetPct += wPct;
        return `<div title="${esc(s.label)}: ${s.value}%" style="width:${wPct.toFixed(2)}%; background:${s.color}; height:100%;"></div>`;
      })
      .join("");

    const legendHtml = ds.allPlatformBars
      .map(
        (s) => `
        <span style="display:inline-flex; align-items:center; gap:6px; font-size:0.78rem; color:var(--ink-secondary);">
          <span style="width:10px; height:10px; border-radius:2px; background:${s.color}; display:inline-block;"></span>
          <span>${esc(s.label)}</span>
          <strong class="mono" style="color:var(--ink);">${s.value}%</strong>
        </span>
      `
      )
      .join("");

    const allPlatformHtml = `
      <div style="margin-top:18px; padding-top:16px; border-top:1px solid var(--border);">
        <div style="display:flex; justify-content:space-between; align-items:baseline; margin-bottom:10px; gap:8px; flex-wrap:wrap;">
          <strong style="font-size:0.9rem;">全デバイス統合OSシェア（PC + スマホ + タブレット / 2026年6月）</strong>
          <span class="mono" style="font-size:0.74rem; color:var(--teal); font-weight:700;">Linuxカーネル基盤のAndroidが世界1位 (36.21%)</span>
        </div>
        <div style="display:flex; height:22px; border-radius:6px; overflow:hidden; gap:2px; background:var(--bg-subtle);">${segsHtml}</div>
        <div style="display:flex; flex-wrap:wrap; gap:12px 18px; margin-top:10px;">${legendHtml}</div>
      </div>
    `;

    container.innerHTML = barsWrap.innerHTML + trendSvg + allPlatformHtml;
  }

  /* ------------------------------------------------------------------------
     4. Web Server Split Chart (W3Techs Overall + Container Unnamed Split + Distros)
     ------------------------------------------------------------------------ */
  function renderServerSplitChart(container, ds) {
    if (!container) return;

    const overallSegs = ds.overallWeb
      .map(
        (s) => `<div title="${esc(s.label)}: ${s.value}%" style="width:${s.value}%; background:${s.color}; height:100%;"></div>`
      )
      .join("");
    const overallLegend = ds.overallWeb
      .map(
        (s) => `
        <span style="display:inline-flex; align-items:center; gap:6px; font-size:0.8rem; color:var(--ink-secondary);">
          <span style="width:10px; height:10px; border-radius:2px; background:${s.color}; display:inline-block;"></span>
          <span>${esc(s.label)}</span>
          <strong class="mono" style="color:var(--ink);">${s.value}%</strong>
        </span>
      `
      )
      .join("");

    const identifiedPct = (100 - ds.unidentifiedPct).toFixed(1);

    const barsWrap = document.createElement("div");
    renderHorizontalBarChart(barsWrap, {
      title: "Linux Webサーバー ディストリ別シェア（W3Techs 2026）",
      bars: ds.namedBars.map((b) => ({
        label: b.label,
        value: b.value,
        color: b.color,
        highlight: b.highlight,
        note: `特定可能ディストリ内の約 ${b.shareOfNamed}%`
      })),
      unit: "%",
      maxVal: 18
    });

    container.innerHTML = `
      <div style="margin-bottom:18px; padding-bottom:16px; border-bottom:1px solid var(--border);">
        <div style="display:flex; justify-content:space-between; align-items:baseline; margin-bottom:8px; flex-wrap:wrap; gap:8px;">
          <strong style="font-size:0.9rem;">公開Webサーバー OS全体シェア（OS判明サイト基準・W3Techs 2026）</strong>
          <span class="mono" style="font-size:0.76rem; color:var(--teal); font-weight:700;">Linux系が64.7%で過半を制覇</span>
        </div>
        <div style="display:flex; height:22px; border-radius:6px; overflow:hidden; gap:2px;">${overallSegs}</div>
        <div style="display:flex; flex-wrap:wrap; gap:12px 18px; margin-top:9px;">${overallLegend}</div>
      </div>

      <div style="margin-bottom:18px; padding:12px 14px; border-radius:8px; background:var(--surface-inset); border:1px solid var(--border);">
        <div style="display:flex; justify-content:space-between; align-items:baseline; margin-bottom:8px; flex-wrap:wrap; gap:6px;">
          <strong style="font-size:0.84rem;">Linuxサーバー内のディストリ判別内訳</strong>
          <span class="mono" style="font-size:0.74rem; color:var(--ink-muted);">特定可能 ${identifiedPct}% ／ 非公開・コンテナ・カスタム ${ds.unidentifiedPct}%</span>
        </div>
        <div style="display:flex; height:14px; border-radius:4px; overflow:hidden; gap:2px;">
          <div style="width:${identifiedPct}%; background:var(--accent);" title="特定可能ディストリ: ${identifiedPct}%"></div>
          <div style="width:${ds.unidentifiedPct}%; background:var(--border-strong);" title="非公開・コンテナ・カスタムLinux: ${ds.unidentifiedPct}%"></div>
        </div>
      </div>

      <div style="margin-bottom:6px; font-size:0.85rem; font-weight:700;">ディストリ名が特定できたLinux Webサーバー内訳（全Linuxサイト比）</div>
      ${barsWrap.innerHTML}
    `;
  }

  /* ------------------------------------------------------------------------
     5. Multi-Series 5-Axis SVG Radar Chart (Detail Modal & VS Comparator)
     ------------------------------------------------------------------------ */
  function renderRadarChart(container, seriesList, size) {
    if (!container || !seriesList || !seriesList.length) return;
    const H = size || 280;
    const W = H + 96;
    const cx = W / 2;
    const cy = H / 2 + 6;
    const R = H * 0.33;
    const axes = [
      { key: "performance", label: "計算性能" },
      { key: "lightness", label: "軽量性" },
      { key: "stability", label: "安定性" },
      { key: "freshness", label: "最新性" },
      { key: "ease", label: "扱いやすさ" }
    ];
    const N = axes.length;

    function polar(i, frac) {
      const ang = -Math.PI / 2 + (2 * Math.PI * i) / N;
      return [cx + Math.cos(ang) * R * frac, cy + Math.sin(ang) * R * frac];
    }

    // Concentric pentagons
    let gridSvg = "";
    [0.25, 0.5, 0.75, 1].forEach((lvl) => {
      const pts = axes.map((_, i) => polar(i, lvl).map((v) => v.toFixed(1)).join(",")).join(" ");
      gridSvg += `<polygon points="${pts}" fill="none" stroke="var(--border)" stroke-width="1"/>`;
    });

    // Spokes & labels
    let spokesSvg = "";
    axes.forEach((ax, i) => {
      const [x2, y2] = polar(i, 1);
      const [lx, ly] = polar(i, 1.18);
      const anchor = Math.abs(lx - cx) < 10 ? "middle" : lx > cx ? "start" : "end";
      spokesSvg += `
        <line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="var(--border)" stroke-width="1"/>
        <text x="${lx.toFixed(1)}" y="${(ly + 4).toFixed(1)}" text-anchor="${anchor}" font-size="11.5" font-weight="600" fill="var(--ink-secondary)" font-family="var(--font-sans)">${esc(ax.label)}</text>
      `;
    });

    // Series polygons
    const polysSvg = seriesList
      .map((s) => {
        const pts = axes
          .map((ax, i) => {
            const val = Math.max(0, Math.min(100, (s.scores && s.scores[ax.key]) || 50)) / 100;
            return polar(i, val).map((v) => v.toFixed(1)).join(",");
          })
          .join(" ");
        const dots = axes
          .map((ax, i) => {
            const val = Math.max(0, Math.min(100, (s.scores && s.scores[ax.key]) || 50)) / 100;
            const [dx, dy] = polar(i, val);
            return `<circle cx="${dx.toFixed(1)}" cy="${dy.toFixed(1)}" r="3.4" fill="${s.color}" stroke="var(--surface)" stroke-width="1.4"/>`;
          })
          .join("");
        return `
          <polygon points="${pts}" fill="${s.color}" fill-opacity="0.16" stroke="${s.color}" stroke-width="2.2" stroke-linejoin="round"/>
          ${dots}
        `;
      })
      .join("");

    const legendHtml =
      seriesList.length > 1
        ? `<div style="display:flex; flex-wrap:wrap; justify-content:center; gap:12px; margin-top:8px;">
            ${seriesList
              .map(
                (s) => `
              <span style="display:inline-flex; align-items:center; gap:6px; font-size:0.8rem; font-weight:700;">
                <span style="width:10px; height:10px; border-radius:2px; background:${s.color};"></span>
                <span>${esc(s.name)}</span>
              </span>
            `
              )
              .join("")}
          </div>`
        : "";

    container.innerHTML = `
      <svg class="chart-svg" viewBox="0 0 ${W} ${H}" style="max-width:${W}px; width:100%; margin:0 auto;" role="img" aria-label="5軸レーダーチャート">
        ${gridSvg}
        ${spokesSvg}
        ${polysSvg}
      </svg>
      ${legendHtml}
    `;
  }

  /* ------------------------------------------------------------------------
     6. Interactive Phylogenetic Lineage SVG Graph
     ------------------------------------------------------------------------ */
  function renderLineageSvg(container, lineageData, activeFamily, selectedNodeId, onSelectNode) {
    if (!container || !lineageData) return;
    const nodesById = {};
    lineageData.nodes.forEach((n) => {
      nodesById[n.id] = n;
    });

    const famColorMap = {
      all: "#16191d",
      debian: "var(--fam-debian)",
      redhat: "var(--fam-redhat)",
      arch: "var(--fam-arch)",
      suse: "var(--fam-suse)",
      indep: "var(--fam-indep)"
    };

    const nodeH = 30;
    const width = 910;
    const height = 512;

    const edgesSvg = lineageData.edges
      .map((e) => {
        const a = nodesById[e.from];
        const b = nodesById[e.to];
        if (!a || !b) return "";
        const x1 = a.x + a.w;
        const y1 = a.y + nodeH / 2;
        const x2 = b.x;
        const y2 = b.y + nodeH / 2;
        const mx = (x1 + x2) / 2;
        const dimmed = activeFamily !== "all" && e.family !== activeFamily;
        const stroke = famColorMap[e.family] || "var(--border-strong)";
        return `<path class="lineage-link ${dimmed ? "is-dimmed" : ""}" d="M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}" fill="none" stroke="${stroke}" stroke-width="${dimmed ? 1.2 : 2}" opacity="${dimmed ? 0.2 : 0.72}"/>`;
      })
      .join("");

    const nodesSvg = lineageData.nodes
      .map((n) => {
        const dimmed = activeFamily !== "all" && n.family !== "all" && n.family !== activeFamily;
        const selected = n.id === selectedNodeId;
        const accent = famColorMap[n.family] || "var(--accent)";
        return `
          <g class="lineage-node ${dimmed ? "is-dimmed" : ""}" data-node-id="${esc(n.id)}" tabindex="0" role="button" aria-label="${esc(n.label)} (${esc(n.year)})">
            <rect
              x="${n.x}" y="${n.y}" width="${n.w}" height="${nodeH}" rx="7"
              fill="${selected ? accent : "var(--surface)"}"
              stroke="${accent}"
              stroke-width="${selected ? 2.4 : 1.4}"
            />
            <text
              x="${n.x + 9}" y="${n.y + 19}"
              font-size="11.2" font-weight="700"
              fill="${selected ? "#ffffff" : "var(--ink)"}"
              font-family="var(--font-sans)"
            >${esc(n.label)}</text>
            <text
              x="${n.x + n.w - 7}" y="${n.y + 18.5}"
              text-anchor="end" font-size="9.2"
              fill="${selected ? "rgba(255,255,255,0.85)" : "var(--ink-muted)"}"
              font-family="var(--font-mono)"
            >${esc(n.year)}</text>
          </g>
        `;
      })
      .join("");

    container.innerHTML = `
      <svg class="lineage-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="Linuxディストリビューション系統樹">
        ${edgesSvg}
        ${nodesSvg}
      </svg>
    `;

    container.querySelectorAll(".lineage-node").forEach((el) => {
      const id = el.getAttribute("data-node-id");
      const trigger = () => {
        if (typeof onSelectNode === "function") onSelectNode(id);
      };
      el.addEventListener("click", trigger);
      el.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          trigger();
        }
      });
    });
  }

  return {
    renderHorizontalBarChart,
    renderGroupedBarChart,
    renderDesktopDualChart,
    renderServerSplitChart,
    renderRadarChart,
    renderLineageSvg
  };
})();
