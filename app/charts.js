// NationLens charts: small dependency-free SVG bar charts drawn from data.js.
// Every chart is pure SVG built from the dataset, so it renders offline and
// scales cleanly on desktop and phone. No chart library is vendored.
export function esc(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Horizontal bar chart. rows: [{label, value, display, href?}]. Returns SVG.
export function barChart(rows, opts = {}) {
  const width = opts.width || 640;
  const barH = opts.barHeight || 26;
  const gap = opts.gap || 10;
  const labelW = opts.labelWidth || 110;
  const valueW = opts.valueWidth || 92;
  const max = Math.max(...rows.map((r) => r.value), 1);
  const height = rows.length * (barH + gap) + 8;
  const plotW = width - labelW - valueW - 16;
  let out = `<svg viewBox="0 0 ${width} ${height}" role="img" focusable="false" aria-label="${esc(opts.aria || "Bar chart")}" xmlns="http://www.w3.org/2000/svg">`;
  rows.forEach((r, i) => {
    const y = 8 + i * (barH + gap);
    const w = Math.max(2, (r.value / max) * plotW);
    const fill = r.highlight ? "#b45309" : "#1d4ed8";
    const label = `<text x="${labelW - 8}" y="${y + barH / 2 + 5}" text-anchor="end" font-size="13" fill="#1f2937">${esc(r.label)}</text>`;
    const bar = `<rect x="${labelW}" y="${y}" width="${w}" height="${barH}" rx="4" fill="${fill}"/>`;
    const val = `<text x="${labelW + w + 8}" y="${y + barH / 2 + 5}" font-size="13" font-weight="600" fill="#111827">${esc(r.display)}</text>`;
    out += r.href
      ? `<a href="${esc(r.href)}">${label}${bar}${val}</a>`
      : label + bar + val;
  });
  out += "</svg>";
  return out;
}

// Grouped two-year bar chart (e.g. GDP 2010 vs 2024). rows: [{label, a, b, aDisplay, bDisplay}].
export function groupedBarChart(rows, opts = {}) {
  const width = opts.width || 640;
  const groupH = opts.groupHeight || 46;
  const gap = opts.gap || 14;
  const labelW = opts.labelWidth || 110;
  const valueW = opts.valueWidth || 80;
  const max = Math.max(...rows.flatMap((r) => [r.a, r.b]), 1);
  const height = rows.length * (groupH + gap) + 34;
  const plotW = width - labelW - valueW - 16;
  let out = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(opts.aria || "Grouped bar chart")}" xmlns="http://www.w3.org/2000/svg">`;
  out += `<g font-size="12" fill="#4b5563"><text x="${labelW}" y="14">■ 2010</text><text x="${labelW + 64}" y="14">■ 2024</text></g>`;
  rows.forEach((r, i) => {
    const y = 26 + i * (groupH + gap);
    const wa = Math.max(2, (r.a / max) * plotW);
    const wb = Math.max(2, (r.b / max) * plotW);
    out += `<text x="${labelW - 8}" y="${y + groupH / 2 + 4}" text-anchor="end" font-size="13" fill="#1f2937">${esc(r.label)}</text>`;
    out += `<rect x="${labelW}" y="${y}" width="${wa}" height="18" rx="3" fill="#93c5fd"/><text x="${labelW + wa + 6}" y="${y + 13}" font-size="12" fill="#4b5563">${esc(r.aDisplay)}</text>`;
    out += `<rect x="${labelW}" y="${y + 22}" width="${wb}" height="18" rx="3" fill="#1d4ed8"/><text x="${labelW + wb + 6}" y="${y + 35}" font-size="12" font-weight="600" fill="#111827">${esc(r.bDisplay)}</text>`;
  });
  out += "</svg>";
  return out;
}

// A compact "gauge" strip: value placed on a 0..max scale with a marker.
export function scaleStrip(value, max, display, label) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  return `<div class="strip" role="img" aria-label="${esc(label)}: ${esc(display)}">`
    + `<div class="strip-track"><div class="strip-fill" style="width:${pct.toFixed(1)}%"></div>`
    + `<span class="strip-marker" style="left:${pct.toFixed(1)}%"></span></div>`
    + `<div class="strip-caption"><span>${esc(label)}</span><strong>${esc(display)}</strong></div></div>`;
}
