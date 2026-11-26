// NusaData chart library — small hand-drawn SVG charts, no dependencies.
// Two chart kinds: "bar" and "line". Both take a series of {label, value}
// points and return an SVG string sized to its container.

const INK = "#0f3d3e";
const TEAL = "#0e7c7b";
const AMBER = "#e8a33d";
const GRID = "#dfe7e6";
const MUTED = "#5c6f6e";

function niceTicks(min, max, count) {
  const span = max - min || 1;
  const step = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(step)));
  const norm = step / mag;
  const nice = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const s = nice * mag;
  const lo = Math.floor(min / s) * s;
  const out = [];
  for (let v = lo; v <= max + 1e-9; v += s) out.push(Math.round(v * 100) / 100);
  return out;
}

function fmt(v) {
  return Number.isInteger(v) ? String(v) : String(Math.round(v * 100) / 100);
}

function frame(width, height, ticks, min, max, unit) {
  const padL = 52, padR = 14, padT = 14, padB = 34;
  const iw = width - padL - padR;
  const ih = height - padT - padB;
  const y = (v) => padT + ih - ((v - min) / (max - min || 1)) * ih;
  let g = "";
  for (const t of ticks) {
    const yy = y(t);
    g += `<line x1="${padL}" y1="${yy}" x2="${width - padR}" y2="${yy}" stroke="${GRID}" stroke-width="1"/>`;
    g += `<text x="${padL - 8}" y="${yy + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${fmt(t)}</text>`;
  }
  g += `<line x1="${padL}" y1="${y(0) > padT && y(0) < padT + ih ? y(0) : padT + ih}" x2="${width - padR}" y2="${y(0) > padT && y(0) < padT + ih ? y(0) : padT + ih}" stroke="${INK}" stroke-width="1"/>`;
  return { padL, padR, padT, padB, iw, ih, y, grid: g };
}

export function barChart(points, opts = {}) {
  const width = opts.width || 640;
  const height = opts.height || 300;
  const values = points.map((p) => p.value);
  let min = Math.min(0, ...values);
  let max = Math.max(...values);
  if (max - min < 1) max = min + 1;
  const pad = (max - min) * 0.12;
  min -= pad * (min < 0 ? 1 : 0);
  max += pad;
  const ticks = niceTicks(min, max, 4);
  const f = frame(width, height, ticks, min, max);
  const n = points.length;
  const slot = f.iw / n;
  const bw = Math.min(52, slot * 0.62);
  let body = "";
  points.forEach((p, i) => {
    const cx = f.padL + slot * i + slot / 2;
    const y0 = f.y(0);
    const yv = f.y(p.value);
    const top = Math.min(y0, yv);
    const h = Math.abs(y0 - yv);
    const color = p.value < 0 ? "#c0392b" : i === n - 1 ? AMBER : TEAL;
    body += `<rect x="${(cx - bw / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${bw}" height="${Math.max(h, 2).toFixed(1)}" rx="3" fill="${color}"><title>${p.label}: ${fmt(p.value)}</title></rect>`;
    body += `<text x="${cx}" y="${(top - 6).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="600" fill="${INK}">${fmt(p.value)}</text>`;
    body += `<text x="${cx}" y="${height - 12}" text-anchor="middle" font-size="11" fill="${MUTED}">${p.label}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Bar chart" style="width:100%;height:auto;display:block">${f.grid}${body}</svg>`;
}

export function lineChart(points, opts = {}) {
  const width = opts.width || 640;
  const height = opts.height || 300;
  const values = points.map((p) => p.value);
  let min = Math.min(...values);
  let max = Math.max(...values);
  const pad = (max - min) * 0.15 || 1;
  min -= pad;
  max += pad;
  const ticks = niceTicks(min, max, 4);
  const f = frame(width, height, ticks, min, max);
  const n = points.length;
  const x = (i) => f.padL + (n === 1 ? f.iw / 2 : (i / (n - 1)) * f.iw);
  const path = points.map((p, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${f.y(p.value).toFixed(1)}`).join(" ");
  let body = `<path d="${path}" fill="none" stroke="${TEAL}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  points.forEach((p, i) => {
    const last = i === n - 1;
    body += `<circle cx="${x(i).toFixed(1)}" cy="${f.y(p.value).toFixed(1)}" r="${last ? 5.5 : 4}" fill="${last ? AMBER : "#ffffff"}" stroke="${TEAL}" stroke-width="2.5"><title>${p.label}: ${fmt(p.value)}</title></circle>`;
    body += `<text x="${x(i).toFixed(1)}" y="${(f.y(p.value) - 11).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="600" fill="${INK}">${fmt(p.value)}</text>`;
    body += `<text x="${x(i).toFixed(1)}" y="${height - 12}" text-anchor="middle" font-size="11" fill="${MUTED}">${p.label}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Line chart" style="width:100%;height:auto;display:block">${f.grid}${body}</svg>`;
}

// A horizontal bar list, good for ranked tables such as provinces.
export function rankBars(rows, valueKey, labelKey, opts = {}) {
  const max = Math.max(...rows.map((r) => r[valueKey]));
  return rows.map((r) => {
    const pct = (r[valueKey] / max) * 100;
    return `<div class="rank-row"><span class="rank-label">${r[labelKey]}</span><span class="rank-track"><span class="rank-fill" style="width:${pct.toFixed(1)}%"></span></span><span class="rank-value">${fmt(r[valueKey])}</span></div>`;
  }).join("");
}
