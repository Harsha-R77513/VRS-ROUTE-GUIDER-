// common.js — shared by index.html and map.html
export const BASE = "https://maps.reclaim.city/bengaluru";
export const NOW_URL = BASE + "/live/now.json";
export const API = "https://api.reclaim.city/transit/v1";

// Your Cloudflare Worker (keep the /?url= at the end)
export const CORS_PROXY = "https://bmtc-bus-proxy.harvikharsh.workers.dev/?url=";

export const REG_RE = /KA\d{2}[A-Z]{1,2}\d{4}/g;

// a bus must pass within these distances of your start / destination stops
const MAX_BOARD_M = 900;
const MAX_ALIGHT_M = 1200;
const MAX_ON_ROUTE_M = 350;       // how far a bus may be from its route line
const MAX_APPROACH_M = 25000;     // ignore buses further than this (along the route)

export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, c =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

export const proxyReady = () => !!CORS_PROXY && !CORS_PROXY.includes("YOURNAME");
export const viaProxy = (u) => proxyReady() ? CORS_PROXY + encodeURIComponent(u) : u;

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

export const angDiff = (a, b) => Math.abs(((a - b + 540) % 360) - 180);
const norm = (s) => String(s).toUpperCase().replace(/[^A-Z0-9]/g, "");

// [lon, lat] from an object that has lat/lon fields
export function toLL(s) {
  if (!s || typeof s !== "object" || Array.isArray(s)) return null;
  const lat = s.lat ?? s.latitude ?? s.stop_lat;
  const lon = s.lon ?? s.lng ?? s.longitude ?? s.stop_lon;
  return (typeof lat === "number" && typeof lon === "number") ? [lon, lat] : null;
}

// place name or "lat,lon" -> { lat, lon }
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

/* ---------- route numbers ---------- */
const ROUTE_KEY = /^(route|route_no|route_number|route_short_name|route_name|line)$/i;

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

export function collectRouteNos(d, set) {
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

/* ---------- bus details (route, AC, EV...) ---------- */
let vehInfoP = null, vehInfo = new Map(), vehInfoAt = 0;

function parseVehInfo(d) {
  const m = new Map();
  const add = (k, v) => {
    if (v && typeof v === "object") {
      const reg = String(v.reg || v.registration || v.license_plate || v.id || k || "");
      if (reg) m.set(reg, v);
    }
  };
  if (Array.isArray(d)) d.forEach(v => add(null, v));
  else if (d && typeof d === "object") {
    const root = d.vehicles || d.v || d;
    if (Array.isArray(root)) root.forEach(v => add(null, v));
    else Object.entries(root).forEach(([k, v]) => add(k, v));
  }
  return m;
}

export function loadVehInfo() {
  if (!vehInfoP || Date.now() - vehInfoAt > 120000) {
    vehInfoAt = Date.now();
    vehInfoP = getJSON(BASE + "/rt/vehicles_info.json")
      .then(d => { vehInfo = parseVehInfo(d); return vehInfo; })
      .catch(() => vehInfo);
  }
  return vehInfoP;
}
export const getVehInfo = () => vehInfo;
export const routeOf = (info) => info ? findRouteNo(info) : null;

/* ---------- route geometry (stops in order, both directions) ---------- */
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
      n.forEach(x => walk(x, key, parent));
    } else if (n && typeof n === "object") {
      for (const [k, v] of Object.entries(n)) walk(v, k, n);
    }
  })(root, "", null);
  return out.length || !requireStopKey ? out : collectDirections(root, false);
}

function cumDist(stops) {
  const cum = [0];
  for (let i = 1; i < stops.length; i++)
    cum.push(cum[i - 1] + distM(stops[i - 1].c[1], stops[i - 1].c[0], stops[i].c[1], stops[i].c[0]));
  return cum;
}

const routeCache = new Map();
// -> { routeNo, cands: [ {label, stops:[{name,c}], cum:[m...]}, {...} ] } or null
export function getRouteData(routeNo) {
  const key = String(routeNo);
  const hit = routeCache.get(key);
  if (hit && Date.now() - hit.t < 600000) return hit.p;

  const entry = { t: Date.now(), p: null };
  entry.p = getJSON(`${API}/route?system=bengaluru&route=${encodeURIComponent(key)}&limit_stops=300`)
    .then(d => {
      console.log("route response:", key, d);
      const dirs = collectDirections(d);
      if (!dirs.length) return null;
      const base = dirs.length >= 2
        ? dirs.slice(0, 2).map(x => ({ label: x.label, stops: x.stops }))
        : [{ label: dirs[0].label, stops: dirs[0].stops },
           { label: "Return trip", stops: [...dirs[0].stops].reverse() }];
      return { routeNo: key, cands: base.map(c => ({ ...c, cum: cumDist(c.stops) })) };
    })
    .catch(() => null)
    .then(r => { if (!r) entry.t = Date.now() - 570000; return r; });   // retry failures after 30 s
  routeCache.set(key, entry);
  return entry.p;
}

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
  let bi = -1, bd = 1e12;
  stops.forEach((s, i) => {
    const d = distM(pt.lat, pt.lon, s.c[1], s.c[0]);
    if (d < bd) { bd = d; bi = i; }
  });
  return { i: bi, d: bd };
}

/* ======================================================================
   Live buses that REALLY take you from `fromVal` to `toVal`:
   - the bus's route must pass near your start, later pass near your destination
   - the bus must be going in that direction (opposite-way buses are dropped)
   - the bus must not have passed your start stop yet
   ====================================================================== */
export async function getTripBuses(fromVal, toVal) {
  const q = encodeURIComponent;
  const [A, B, now, deps, plan] = await Promise.all([
    resolvePoint(fromVal), resolvePoint(toVal),
    getJSON(NOW_URL).catch(() => null),
    getJSON(`${API}/departures?system=bengaluru&stop=${q(fromVal)}&to=${q(toVal)}&window_min=90&limit=80`).catch(() => null),
    getJSON(`${API}/plan?system=bengaluru&from=${q(fromVal)}&to=${q(toVal)}&max=4`).catch(() => null)
  ]);
  await loadVehInfo();
  console.log("departures:", deps);
  console.log("plan response:", plan);

  const pos = new Map();
  (now?.v || []).forEach(r => pos.set(r[0], { lat: r[2], lon: r[3], heading: r[4] || 0, speed: r[5] || 0 }));

  // candidate routes and buses
  const routes = new Set(), regs = new Set();
  if (deps) {
    (JSON.stringify(deps).match(REG_RE) || []).forEach(x => regs.add(x));
    collectRouteNos(deps, routes);
  }
  if (plan) collectRouteNos(plan, routes);
  const routesN = new Set([...routes].map(norm));

  const regRoute = new Map();
  vehInfo.forEach((info, reg) => { const r = routeOf(info); if (r) regRoute.set(reg, r); });

  const cand = new Set(regs);
  regRoute.forEach((r, reg) => { if (routesN.has(norm(r))) cand.add(reg); });

  // buses named by the departures list but not in the details file: ask the API for their route
  const unknown = [...cand].filter(r => !regRoute.has(r)).slice(0, 20);
  await Promise.all(unknown.map(async reg => {
    try {
      const r = findRouteNo(await getJSON(`${API}/buses?system=bengaluru&bus=${q(reg)}`));
      if (r) regRoute.set(reg, r);
    } catch {}
  }));

  const live = [...cand].filter(r => !now || pos.has(r)).slice(0, 150);

  // load the stop list of every route involved
  const needRoutes = new Set(live.map(r => regRoute.get(r)).filter(Boolean));
  const rd = new Map();
  await Promise.all([...needRoutes].map(async r => rd.set(r, await getRouteData(r))));
  const anyData = [...rd.values()].some(Boolean);

  // cannot check geometry (data missing): fall back to the planner's list and say so
  if (!A || !B || !anyData || !now) {
    const buses = live.map(reg => ({ reg, route: regRoute.get(reg) || "", dist: null, dir: null }));
    return { buses, regs: new Set(buses.map(b => b.reg)), segments: [], A, B, plan, checked: false };
  }

  const out = [];
  for (const reg of live) {
    const route = regRoute.get(reg);
    const data = route && rd.get(route);
    const p = pos.get(reg);
    if (!data || !p) continue;
    const moving = p.speed > 0.7;
    let best = null;

    data.cands.forEach((c, ci) => {
      const a = nearestStop(c.stops, A), b = nearestStop(c.stops, B);
      if (a.d > MAX_BOARD_M || b.d > MAX_ALIGHT_M || a.i >= b.i) return;     // this direction does not go A -> B

      const pr = projectOnStops(c.stops, p.lat, p.lon);
      if (!pr || pr.d > MAX_ON_ROUTE_M) return;                              // bus is not on this line
      if (moving && angDiff(pr.brg, p.heading) > 100) return;                // bus is going the other way
      if (pr.i + pr.t > a.i + 0.25) return;                                  // bus already passed your start stop

      const along = c.cum[pr.i] + pr.t * (c.cum[pr.i + 1] - c.cum[pr.i]);
      const dist = Math.max(0, c.cum[a.i] - along);
      if (dist > MAX_APPROACH_M) return;
      if (!best || dist < best.dist) {
        best = {
          reg, route, dir: ci, dirLabel: c.label, dist, speed: p.speed, lat: p.lat, lon: p.lon,
          boardIdx: a.i, alightIdx: b.i,
          boardStop: c.stops[a.i].name || "", alightStop: c.stops[b.i].name || ""
        };
      }
    });
    if (best) out.push(best);
  }
  out.sort((x, y) => x.dist - y.dist);

  // the part of each route between your start and destination (for the map)
  const seg = new Map();
  out.forEach(b => {
    const k = b.route + "|" + b.dir;
    if (!seg.has(k)) {
      const c = rd.get(b.route).cands[b.dir];
      seg.set(k, { route: b.route, coords: c.stops.slice(b.boardIdx, b.alightIdx + 1).map(s => s.c) });
    }
  });

  return { buses: out, regs: new Set(out.map(b => b.reg)), segments: [...seg.values()], A, B, plan, checked: true };
}
