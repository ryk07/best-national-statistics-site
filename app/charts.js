// NusaStat charts — small SVG chart builders. No library: each function takes a
// series and returns an SVG string, with values labelled on the chart itself.

const TEAL = '#0e4b44';
const AMBER = '#e8a33d';
const INK = '#1d2622';
const SOFT = '#4c5a53';

function esc(s) {
  return String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
}

// Vertical bar chart for a year series. `unit` is appended to the value labels.
export function barChart(series, { height = 240, unit = '', min = null } = {}) {
  const w = 640;
  const padL = 44;
  const padB = 30;
  const padT = 26;
  const plotW = w - padL - 16;
  const plotH = height - padT - padB;
  const lo = min === null ? Math.min(0, ...series.map((d) => d.value)) : min;
  const hi = Math.max(...series.map((d) => d.value));
  const span = hi - lo || 1;
  const slot = plotW / series.length;
  const bw = Math.min(44, slot * 0.62);
  const y = (v) => padT + plotH - ((v - lo) / span) * plotH;
  const zeroY = y(0);
  const grid = [0, 0.5, 1].map((f) => {
    const v = lo + span * f;
    const gy = y(v);
    return `<line x1="${padL}" y1="${gy}" x2="${w - 16}" y2="${gy}" stroke="#e3ddcd" stroke-width="1"/>` +
      `<text x="${padL - 8}" y="${gy + 4}" text-anchor="end" font-size="11" fill="${SOFT}">${fmtTick(v)}</text>`;
  }).join('');
  const bars = series.map((d, i) => {
    const x = padL + slot * i + (slot - bw) / 2;
    const top = y(d.value);
    const h = Math.max(1, zeroY - top);
    const fill = d.value < 0 ? '#b3372e' : TEAL;
    return `<rect x="${x.toFixed(1)}" y="${top.toFixed(1)}" width="${bw}" height="${h.toFixed(1)}" rx="2" fill="${fill}"/>` +
      `<text x="${(x + bw / 2).toFixed(1)}" y="${(top - 6).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}">${fmtVal(d.value)}${unit}</text>` +
      `<text x="${(x + bw / 2).toFixed(1)}" y="${height - 10}" text-anchor="middle" font-size="12" fill="${SOFT}">${d.year}</text>`;
  }).join('');
  return `<svg class="chart" viewBox="0 0 ${w} ${height}" role="img" aria-label="Bar chart">${grid}${bars}` +
    `<line x1="${padL}" y1="${zeroY}" x2="${w - 16}" y2="${zeroY}" stroke="#b9b2a0" stroke-width="1"/></svg>`;
}

// Horizontal bar chart for labelled values (provinces, sectors, destinations).
export function hbarChart(rows, { unit = '%', decimals = 1 } = {}) {
  const w = 640;
  const rowH = 34;
  const padT = 8;
  const labelW = 168;
  const height = padT + rows.length * rowH + 8;
  const max = Math.max(...rows.map((r) => r.value));
  const bars = rows.map((r, i) => {
    const y = padT + i * rowH;
    const bw = ((r.value / max) * (w - labelW - 64)).toFixed(1);
    return `<text x="${labelW - 10}" y="${y + 19}" text-anchor="end" font-size="13" fill="${INK}">${esc(r.label)}</text>` +
      `<rect x="${labelW}" y="${y + 6}" width="${bw}" height="18" rx="3" fill="${i === 0 ? AMBER : TEAL}"/>` +
      `<text x="${labelW + Number(bw) + 8}" y="${y + 20}" font-size="13" font-weight="700" fill="${INK}">${r.value.toFixed(decimals)}${unit}</text>`;
  }).join('');
  return `<svg class="chart" viewBox="0 0 ${w} ${height}" role="img" aria-label="Horizontal bar chart">${bars}</svg>`;
}

// Simple line chart for a year series.
export function lineChart(series, { height = 240, unit = '' } = {}) {
  const w = 640;
  const padL = 48;
  const padB = 30;
  const padT = 26;
  const plotW = w - padL - 16;
  const plotH = height - padT - padB;
  const lo = Math.min(...series.map((d) => d.value));
  const hi = Math.max(...series.map((d) => d.value));
  const span = hi - lo || 1;
  const x = (i) => padL + (i / (series.length - 1)) * plotW;
  const y = (v) => padT + plotH - ((v - lo) / span) * plotH;
  const grid = [0, 0.5, 1].map((f) => {
    const v = lo + span * f;
    const gy = y(v);
    return `<line x1="${padL}" y1="${gy}" x2="${w - 16}" y2="${gy}" stroke="#e3ddcd" stroke-width="1"/>` +
      `<text x="${padL - 8}" y="${gy + 4}" text-anchor="end" font-size="11" fill="${SOFT}">${fmtTick(v)}</text>`;
  }).join('');
  const pts = series.map((d, i) => `${x(i).toFixed(1)},${y(d.value).toFixed(1)}`).join(' ');
  const dots = series.map((d, i) => {
    // First and last labels are anchored inward so they never collide with
    // the axis tick labels at the chart's edges.
    const anchor = i === 0 ? 'start' : (i === series.length - 1 ? 'end' : 'middle');
    const lx = i === 0 ? x(i) + 8 : (i === series.length - 1 ? x(i) - 8 : x(i));
    return `<circle cx="${x(i).toFixed(1)}" cy="${y(d.value).toFixed(1)}" r="4.5" fill="${TEAL}" stroke="#fff" stroke-width="2"/>` +
    `<text x="${lx.toFixed(1)}" y="${(y(d.value) - 10).toFixed(1)}" text-anchor="${anchor}" font-size="12" font-weight="700" fill="${INK}">${fmtVal(d.value)}${unit}</text>` +
    `<text x="${x(i).toFixed(1)}" y="${height - 10}" text-anchor="middle" font-size="12" fill="${SOFT}">${d.year}</text>`;
  }).join('');
  return `<svg class="chart" viewBox="0 0 ${w} ${height}" role="img" aria-label="Line chart">${grid}` +
    `<polyline points="${pts}" fill="none" stroke="${AMBER}" stroke-width="3" stroke-linejoin="round"/>${dots}</svg>`;
}

function fmtVal(v) {
  return Number.isInteger(v) ? String(v) : v.toFixed(2).replace(/0$/, '');
}

function fmtTick(v) {
  if (Math.abs(v) >= 100) return String(Math.round(v));
  return v.toFixed(1).replace(/\.0$/, '');
}
