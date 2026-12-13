/* =====================================================================
   common.js  -  shared helpers for VRS ROUTE GUIDER (used by map.html)
   NOTE: this file must be pure JavaScript. No <script> tags, no HTML.
   ===================================================================== */

/* ---------- Settings ---------- */
export const BASE = "https://maps.reclaim.city/bengaluru";
export const NOW_URL = BASE + "/live/now.json";
export const API = "https://api.reclaim.city/transit/v1";
export const CORS_PROXY = "";   // optional, e.g. "https://your-worker.workers.dev/?url="
export const REG_RE = /KA\d{2}[A-Z]{1,2}\d{4}/g;

const MAX_STOP_MATCH_M = 1500;  // a stop further than this from your start/destination is not "your" stop

/* ---------- Small helpers ---------- */
export const viaProxy = (url) => (CORS_PROXY ? CORS_PROXY + encodeURIComponent(url) : url);

export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

export async function getJSON(url) {
  const r = await fetch(viaProxy(url), { cache: "no-store" });
  if (!r.ok) throw new Error("HTTP " + r.status);
  return r.json();
}

export function distM(lat1, lon1, lat2, lon2) {
  const R = 6371000, t = Math.PI / 180;
  const dLat = (lat2 - lat1) * t, dLon = (lon2 - lon1) * t;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * t) * Math.cos(lat2 * t) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

// smallest difference between two compass angles (0..180)
export const angDiff = (a, b) => Math.abs(((a - b + 540) % 360) - 180);

// [lon, lat] from an object that has lat/lon fields
export function toLL(s) {
  if (!s || typeof s !== "object" || Array.isArray(s)) return null;
  const lat = s.lat ?? s.latitude ?? s.stop_lat;
  const lon = s.lon ?? s.lng ?? s.longitude ?? s.stop_lon;
  return (typeof lat === "number" && typeof lon === "number") ? [lon, lat] : null;
}

// Place name or "lat,lon"  ->  { lat, lon }
export async function resolvePoint(v) {
  const m = /^\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*$/.exec(v || "");
  if (m) return { lat: +m[1], lon: +m[2] };
  try {
    const d = await getJSON(`${API}/stops?system=bengaluru&q=${encodeURIComponent(v)}&limit=1`);
    let found = null;
    (function w(n) {
      if (found) return;
      if (Array.isArray(n)) return n.forEach(w);
      if (n && typeof n === "object") {
        const c = toLL(n);
        if (c) { found = { lat: c[1], lon: c[0] }; return; }
        Object.values(n).forEach(w);
      }
    })(d);
    return found;
  } catch { return null; }
}

/* ---------- Route numbers ---------- */
const ROUTE_KEY = /^(route|route_no|route_number|route_short_name|route_name|line)$/i;

// finds a route number inside an object (route, route_no, route_short_name ...)
export function findRouteNo(d) {
  let r = null;
  (function w(n) {
    if (r) return;
    if (Array.isArray(n)) return n.forEach(w);
    if (n && typeof n === "object") {
      for (const [k, v] of Object.entries(n)) {
        if (ROUTE_KEY.test(k)) {
          if (typeof v === "string" || typeof v === "number") { r = String(v); return; }
          if (v && typeof v === "object") {
            const x = v.short_name || v.no || v.number || v.name;
            if (x) { r = String(x); return; }
          }
        }
      }
      Object.values(n).forEach(w);
    }
  })(d);
  return r;
}

function collectRouteNos(d, set) {
  (function w(n) {
    if (Array.isArray(n)) return n.forEach(w);
    if (n && typeof n === "object") {
      for (const [k, v] of Object.entries(n)) {
        if (ROUTE_KEY.test(k) && (typeof v === "string" || typeof v === "number")) {
          const s = String(v);
          if (s.length <= 12 && !s.includes(":")) set.add(s);
        } else w(v);
      }
    }
  })(d);
}

/* ---------- Bus details (route, AC, electric ...) by registration ---------- */
let vehInfoP = null;
let vehInfo = new Map();

function parseVehInfo(d) {
  const m = new Map();
  const add = (k, v) => {
    if (v && typeof v === "object") {
      const reg = String(v.reg || v.registration || v.license_plate || v.id || k || "");
      if (reg) m.set(reg, v);
    }
  };
  if (Array.isArray(d)) d.forEach((v) => add(null, v));
  else if (d && typeof d === "object") {
    const root = d.vehicles || d.v || d;
    if (Array.isArray(root)) root.forEach((v) => add(null, v));
    else Object.entries(root).forEach(([k, v]) => add(k, v));
  }
  return m;
}

export function loadVehInfo() {
  if (!vehInfoP) {
    vehInfoP = getJSON(BASE + "/rt/vehicles_info.json")
      .then((d) => { vehInfo = parseVehInfo(d); return vehInfo; })
      .catch(() => vehInfo);
  }
  return vehInfoP;
}
export const getVehInfo = () => vehInfo;
export const routeOf = (info) => (info ? findRouteNo(info) : null);
setInterval(() => { vehInfoP = null; }, 120000);   // refresh the bus details every 2 minutes

/* ---------- Route stops (both directions) ---------- */
function toStop(s) {
  const c = toLL(s);
  if (!c) return null;
  return { name: s.name || s.stop_name || s.stop || "", c };
}
function labelOf(p) {
  if (!p || typeof p !== "object") return "";
  const v = p.headsign || p.direction || p.destination || p.to || p.name || p.label;
  return typeof v === "string" ? v : "";
}
function collectDirections(root, requireStopKey = true) {
  const out = [];
  (function walk(n, key, parent) {
    if (Array.isArray(n)) {
      const stops = n.map(toStop).filter(Boolean);
      const keyOk = !requireStopKey || /stop/i.test(key || "");
      if (keyOk && stops.length >= 2 && stops.length >= n.length * 0.8) {
        out.push({ label: labelOf(parent), stops });
        return;
      }
      n.forEach((x) => walk(x, key, parent));
    } else if (n && typeof n === "object") {
      for (const [k, v] of Object.entries(n)) walk(v, k, n);
    }
  })(root, "", null);
  return out.length || !requireStopKey ? out : collectDirections(root, false);
}

// returns { cands: [ { label, stops:[{name, c:[lon,lat]}] }, ... ] }  (2 directions) or null
const routeCache = new Map();
export async function getRouteData(routeNo) {
  const key = String(routeNo);
  if (routeCache.has(key)) return routeCache.get(key);
  try {
    const d = await getJSON(`${API}/route?system=bengaluru&route=${encodeURIComponent(key)}&limit_stops=300`);
    const dirs = collectDirections(d);
    if (!dirs.length) return null;
    const cands = dirs.length >= 2
      ? dirs.slice(0, 2).map((x) => ({ label: x.label, stops: x.stops }))
      : [
          { label: dirs[0].label, stops: dirs[0].stops },
          { label: "Return trip", stops: [...dirs[0].stops].reverse() }
        ];
    const data = { cands };
    routeCache.set(key, data);
    return data;
  } catch (e) {
    console.warn("route failed:", key, e.message || e);
    return null;
  }
}

/* ---------- Where is a point on a list of stops? ---------- */
// returns { i, t, d, brg }: segment i -> i+1, position t (0..1), distance d (m), segment bearing
export function projectOnStops(stops, lat, lon) {
  const kx = 111320 * Math.cos(lat * Math.PI / 180), ky = 110540;
  let best = null;
  for (let i = 0; i < stops.length - 1; i++) {
    const ax = (stops[i].c[0] - lon) * kx, ay = (stops[i].c[1] - lat) * ky;
    const bx = (stops[i + 1].c[0] - lon) * kx, by = (stops[i + 1].c[1] - lat) * ky;
    const dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy;
    const t = l2 ? Math.max(0, Math.min(1, -(ax * dx + ay * dy) / l2)) : 0;
    const d = Math.hypot(ax + t * dx, ay + t * dy);
    if (!best || d < best.d) best = { i, t, d, brg: (Math.atan2(dx, dy) * 180 / Math.PI + 360) % 360 };
  }
  return best;
}

function nearestStop(stops, pt) {
  let best = { i: -1, d: Infinity };
  stops.forEach((s, i) => {
    const d = distM(pt.lat, pt.lon, s.c[1], s.c[0]);
    if (d < best.d) best = { i, d };
  });
  return best;
}

// which direction of the route goes from A to B?  (board stop before get-down stop)
function matchTrip(cands, A, B) {
  let best = null;
  cands.forEach((c, k) => {
    const a = nearestStop(c.stops, A), b = nearestStop(c.stops, B);
    if (a.i < 0 || b.i < 0) return;
    if (a.d > MAX_STOP_MATCH_M || b.d > MAX_STOP_MATCH_M) return;
    if (a.i >= b.i) return;
    const score = a.d + b.d;
    if (!best || score < best.score) {
      best = {
        score,
        dir: k,
        boardIdx: a.i,
        alightIdx: b.i,
        boardStop: c.stops[a.i].name || "",
        alightStop: c.stops[b.i].name || "",
        coords: c.stops.slice(a.i, b.i + 1).map((s) => s.c)
      };
    }
  });
  return best;
}

/* ---------- Live buses that go from `from` to `to` ---------- */
// returns { buses:[{reg, route, dir, boardIdx, alightIdx, boardStop, alightStop}],
//           segments:[{coords}], A, B, checked }
export async function getTripBuses(from, to) {
  const q = encodeURIComponent;
  const regs = new Set(), routes = new Set();
  const [A, B] = await Promise.all([resolvePoint(from), resolvePoint(to)]);

  let fromApi = false;
  try {
    const d = await getJSON(
      `${API}/departures?system=bengaluru&stop=${q(from)}&to=${q(to)}&window_min=90&limit=80`);
    console.log("departures:", d);
    (JSON.stringify(d).match(REG_RE) || []).forEach((x) => regs.add(x));
    collectRouteNos(d, routes);
    fromApi = regs.size > 0;
  } catch (e) { console.warn("departures failed:", e.message || e); }

  await loadVehInfo();

  // fallback: no live bus named, but routes known -> every bus running those routes
  if (!regs.size && routes.size) {
    vehInfo.forEach((info, reg) => {
      const r = routeOf(info);
      if (r && routes.has(r)) regs.add(reg);
    });
  }

  const list = [...regs].map((reg) => ({ reg, route: routeOf(vehInfo.get(reg)) || null }));

  // read the stops of every route once
  const routeList = [...new Set(list.map((b) => b.route).filter(Boolean))].slice(0, 30);
  const datas = new Map();
  let checked = false;
  await Promise.all(routeList.map(async (r) => {
    const d = await getRouteData(r);
    if (d) { datas.set(r, d); checked = true; }
  }));

  const segMap = new Map();
  const buses = [];
  for (const b of list) {
    const data = b.route ? datas.get(b.route) : null;
    if (data && A && B) {
      const m = matchTrip(data.cands, A, B);
      if (m) {
        b.dir = m.dir; b.boardIdx = m.boardIdx; b.alightIdx = m.alightIdx;
        b.boardStop = m.boardStop; b.alightStop = m.alightStop;
        const key = b.route + "|" + m.dir;
        if (!segMap.has(key)) segMap.set(key, { coords: m.coords });
      } else if (!fromApi) {
        continue;     // fallback buses must really go from A to B
      }
    }
    buses.push(b);
  }

  return { buses, segments: [...segMap.values()], A, B, checked };
}
