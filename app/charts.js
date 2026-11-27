// Hand-drawn SVG charts for Japan in Numbers. No library, no network:
// every chart is a string of SVG built from the figures in data.js.

function niceTicks(min, max, count) {
  const span = max - min || 1;
  const step = span / count;
  const mag = 10 ** Math.floor(Math.log10(step));
  const norm = step / mag;
  const nice = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const size = nice * mag;
  const start = Math.floor(min / size) * size;
  const ticks = [];
  for (let v = start; v <= max + size * 0.001; v += size) ticks.push(v);
  return ticks;
}

function fmt(v) {
  return Number.isInteger(v) ? String(v) : v.toFixed(1);
}

// A line chart. points: [{x: label, y: number}], unit shown on the axis.
export function lineChart(points, { width = 640, height = 260, color = '#b3352b', unit = '', yMin = null, yMax = null } = {}) {
  const padL = 46, padR = 12, padT = 12, padB = 28;
  const ys = points.map((p) => p.y);
  const min = yMin ?? Math.min(...ys);
  const max = yMax ?? Math.max(...ys);
  const lo = min - (max - min) * 0.08;
  const hi = max + (max - min) * 0.08;
  const xAt = (i) => padL + ((width - padL - padR) * i) / (points.length - 1);
  const yAt = (v) => padT + ((height - padT - padB) * (hi - v)) / (hi - lo);
  const ticks = niceTicks(lo, hi, 4);
  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${xAt(i).toFixed(1)},${yAt(p.y).toFixed(1)}`).join(' ');
  const dots = points.map((p, i) =>
    `<circle cx="${xAt(i).toFixed(1)}" cy="${yAt(p.y).toFixed(1)}" r="3.5" fill="${color}"><title>${p.x}: ${fmt(p.y)}${unit}</title></circle>`).join('');
  const labels = points.map((p, i) =>
    (i % 2 === 0 ? `<text x="${xAt(i).toFixed(1)}" y="${height - 8}" text-anchor="middle" class="axis-label">${p.x}</text>` : '')).join('');
  const grid = ticks.map((t) =>
    `<line x1="${padL}" y1="${yAt(t).toFixed(1)}" x2="${width - padR}" y2="${yAt(t).toFixed(1)}" class="grid-line"/><text x="${padL - 6}" y="${(yAt(t) + 4).toFixed(1)}" text-anchor="end" class="axis-label">${fmt(t)}</text>`).join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Line chart" class="chart">${grid}<path d="${path}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round"/>${dots}${labels}</svg>`;
}

// A vertical bar chart. values: [{x: label, y: number}].
export function barChart(values, { width = 640, height = 260, color = '#2e6f6a', unit = '' } = {}) {
  const padL = 46, padR = 12, padT = 12, padB = 28;
  const max = Math.max(...values.map((v) => v.y)) * 1.08;
  const slot = (width - padL - padR) / values.length;
  const barW = Math.min(34, slot * 0.62);
  const yAt = (v) => padT + ((height - padT - padB) * (max - v)) / max;
  const ticks = niceTicks(0, max, 4);
  const grid = ticks.map((t) =>
    `<line x1="${padL}" y1="${yAt(t).toFixed(1)}" x2="${width - padR}" y2="${yAt(t).toFixed(1)}" class="grid-line"/><text x="${padL - 6}" y="${(yAt(t) + 4).toFixed(1)}" text-anchor="end" class="axis-label">${fmt(t)}</text>`).join('');
  const bars = values.map((v, i) => {
    const x = padL + slot * i + (slot - barW) / 2;
    return `<rect x="${x.toFixed(1)}" y="${yAt(v.y).toFixed(1)}" width="${barW.toFixed(1)}" height="${(height - padB - yAt(v.y)).toFixed(1)}" fill="${color}" rx="2"><title>${v.x}: ${fmt(v.y)}${unit}</title></rect><text x="${(x + barW / 2).toFixed(1)}" y="${height - 8}" text-anchor="middle" class="axis-label">${String(v.x).slice(2)}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Bar chart" class="chart">${grid}${bars}</svg>`;
}

// Horizontal bars for shares that add to 100.
export function shareBars(groups, { width = 640, barH = 34, gap = 14 } = {}) {
  const padL = 150, padR = 54;
  const height = groups.length * (barH + gap) + 8;
  const rows = groups.map((g, i) => {
    const y = 8 + i * (barH + gap);
    const w = ((width - padL - padR) * g.share) / 100;
    return `<text x="0" y="${y + barH / 2 + 4}" class="bar-label">${g.label}</text><rect x="${padL}" y="${y}" width="${Math.max(w, 2).toFixed(1)}" height="${barH}" fill="${g.color}" rx="3"><title>${g.label}: ${g.share}%</title></rect><text x="${(padL + w + 8).toFixed(1)}" y="${y + barH / 2 + 4}" class="bar-value">${g.share}%</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Share bars" class="chart">${rows}</svg>`;
}

// A donut chart for shares that add to 100.
export function donut(groups, { size = 220, hole = 0.62 } = {}) {
  const cx = size / 2, cy = size / 2, r = size / 2 - 6, ir = r * hole;
  let angle = -Math.PI / 2;
  const parts = [];
  for (const g of groups) {
    const sweep = (g.share / 100) * Math.PI * 2;
    const large = sweep > Math.PI ? 1 : 0;
    const x1 = cx + r * Math.cos(angle), y1 = cy + r * Math.sin(angle);
    const x2 = cx + r * Math.cos(angle + sweep), y2 = cy + r * Math.sin(angle + sweep);
    const x3 = cx + ir * Math.cos(angle + sweep), y3 = cy + ir * Math.sin(angle + sweep);
    const x4 = cx + ir * Math.cos(angle), y4 = cy + ir * Math.sin(angle);
    parts.push(`<path d="M${x1.toFixed(1)},${y1.toFixed(1)} A${r},${r} 0 ${large} 1 ${x2.toFixed(1)},${y2.toFixed(1)} L${x3.toFixed(1)},${y3.toFixed(1)} A${ir},${ir} 0 ${large} 0 ${x4.toFixed(1)},${y4.toFixed(1)} Z" fill="${g.color}"><title>${g.label}: ${g.share}%</title></path>`);
    angle += sweep;
  }
  const center = `<text x="${cx}" y="${cy - 2}" text-anchor="middle" class="donut-big">${groups[0].share + groups[1].share}%</text><text x="${cx}" y="${cy + 18}" text-anchor="middle" class="donut-small">under 65</text>`;
  return `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Donut chart" class="donut">${parts.join('')}${center}</svg>`;
}
