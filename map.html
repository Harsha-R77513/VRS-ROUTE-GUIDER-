<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <title>Live Map | VRS ROUTE GUIDER</title>

  <link href="https://unpkg.com/maplibre-gl@5.6.0/dist/maplibre-gl.css" rel="stylesheet">

  <style>
    :root { --navy:#0b1b33; --navy-2:#12294a; --blue:#2563ff; --red:#e5383b; --text:#0f1b2d; }
    * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
    html, body { margin: 0; height: 100%; }
    body {
      font-family: "Segoe UI", Roboto, Arial, sans-serif;
      display: flex; flex-direction: column; height: 100dvh; overflow: hidden; color: var(--text);
    }

    /* =============== MOBILE FIRST =============== */
    .topbar {
      flex: none; display: flex; align-items: center; justify-content: space-between;
      padding: 7px 12px; padding-top: calc(7px + env(safe-area-inset-top, 0px));
      background: linear-gradient(160deg, var(--navy) 0%, var(--navy-2) 100%); z-index: 30;
    }
    .brand { display: flex; align-items: center; gap: 8px; text-decoration: none; color: #fff; }
    .brand svg { width: 26px; height: 26px; }
    .brand span { font-size: 16px; font-weight: 800; letter-spacing: .3px; }
    .menu-btn { width: 36px; height: 36px; border-radius: 10px; border: 0; background: rgba(255,255,255,.12); cursor: pointer; display: grid; place-items: center; }

    .map-wrap { position: relative; flex: 1; min-height: 0; --sheet-h: 0px; }
    #map { position: absolute; inset: 0; }

    .chips { position: absolute; top: 8px; left: 8px; z-index: 10; display: flex; flex-direction: column; gap: 6px; max-width: calc(100% - 64px); }
    .chip { background: #fff; border-radius: 12px; padding: 6px 10px; font-size: 12px; box-shadow: 0 2px 10px rgba(0,0,0,.25); line-height: 1.35; }
    .chip a { color: var(--blue); }
    .chip.hint { display: none; }
    .map-wrap.sheet-open .chips { display: none; }

    .fab {
      position: absolute; right: 10px; bottom: calc(var(--sheet-h) + 14px); z-index: 10;
      width: 46px; height: 46px; border-radius: 50%; border: 0; background: #fff;
      box-shadow: 0 2px 12px rgba(0,0,0,.32); cursor: pointer; display: grid; place-items: center;
    }
    .recenter {
      position: absolute; left: 10px; bottom: calc(var(--sheet-h) + 14px); z-index: 11;
      display: none; align-items: center; gap: 6px; padding: 11px 15px; border: 0; border-radius: 24px;
      background: #fff; color: var(--blue); font-weight: 700; font-size: 14px;
      box-shadow: 0 2px 12px rgba(0,0,0,.35); cursor: pointer;
    }

    .user-dot { width: 18px; height: 18px; border-radius: 50%; background: #2563ff; border: 3px solid #fff; box-shadow: 0 0 0 6px rgba(37,99,255,.25); }
    .pin { width: 28px; height: 28px; border-radius: 50%; color: #fff; font-weight: 800; font-size: 13px; display: grid; place-items: center; border: 3px solid #fff; box-shadow: 0 2px 8px rgba(0,0,0,.4); }
    .pin.a { background: #12b886; }
    .pin.b { background: var(--red); }

    /* ---------- Route-number badge floating over each bus (easy to find without zooming) ---------- */
    .bbadge {
      position: relative; background: #2563ff; color: #fff; font-weight: 800; font-size: 12px;
      padding: 3px 9px; border-radius: 12px; border: 2px solid #fff; cursor: pointer; white-space: nowrap;
      box-shadow: 0 2px 8px rgba(0,0,0,.45);
    }
    .bbadge::after { content: ""; position: absolute; left: 50%; bottom: -7px; margin-left: -5px; border: 5px solid transparent; border-top-color: #fff; border-bottom: 0; }
    .bbadge.dim { background: #8a94a6; opacity: .85; }

    /* ---------- Bouncing light beacon on the selected bus ---------- */
    .beacon { width: 0; height: 0; pointer-events: none; }
    .beacon .rip { position: absolute; left: -32px; top: -32px; width: 64px; height: 64px; border-radius: 50%; border: 3px solid #f59e0b; opacity: 0; animation: rip 1.8s ease-out infinite; }
    .beacon .rip.r2 { animation-delay: .9s; }
    .beacon .beam { position: absolute; left: -3px; top: -62px; width: 6px; height: 62px; background: linear-gradient(to top, rgba(245,158,11,.85), rgba(245,158,11,0)); border-radius: 3px; }
    .beacon .lamp {
      position: absolute; left: -11px; top: -78px; width: 22px; height: 22px;
      border-radius: 50% 50% 50% 0; transform: rotate(-45deg); background: #f59e0b; border: 3px solid #fff;
      box-shadow: 0 0 16px 7px rgba(245,158,11,.75); animation: bounce .85s ease-in-out infinite;
    }
    @keyframes rip { 0% { transform: scale(.3); opacity: .95; } 100% { transform: scale(1.7); opacity: 0; } }
    @keyframes bounce { 0%, 100% { translate: 0 0; } 50% { translate: 0 -14px; } }

    /* ---------- Bubble above the beacon ---------- */
    .bubble {
      position: relative; background: #fff; border-radius: 11px; padding: 5px 9px;
      box-shadow: 0 3px 14px rgba(0,0,0,.35); font-size: 11px; white-space: nowrap;
      pointer-events: none; animation: pop .25s ease-out;
    }
    .bubble::after { content: ""; position: absolute; left: 50%; bottom: -6px; margin-left: -6px; border: 6px solid transparent; border-top-color: #fff; border-bottom: 0; }
    .bubble .b-row { display: flex; align-items: center; gap: 5px; font-size: 12px; }
    .bubble .b-tag { background: var(--blue); color: #fff; font-weight: 700; padding: 1px 6px; border-radius: 5px; }
    .bubble .b-sub { color: #55657d; margin-top: 1px; }
    @keyframes pop { from { transform: translateY(6px) scale(.85); opacity: 0; } to { transform: none; opacity: 1; } }

    /* ---------- Bottom sheet (draggable) ---------- */
    .sheet {
      position: absolute; left: 0; right: 0; bottom: 0; max-width: 560px; margin: 0 auto; z-index: 12;
      background: #fff; border-radius: 18px 18px 0 0; box-shadow: 0 -6px 28px rgba(0,0,0,.3);
      display: none; flex-direction: column; overflow: hidden; height: 150px;
    }
    .sheet.open { display: flex; }
    .sheet.snapping { transition: height .2s ease; }
    .sheet-top { flex: none; touch-action: none; cursor: grab; user-select: none; }
    .grab { width: 44px; height: 5px; border-radius: 3px; background: #c5ccd8; margin: 7px auto 0; }
    .sheet-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; padding: 6px 12px 10px; border-bottom: 1px solid #eef1f6; }
    .hd { min-width: 0; flex: 1; }
    .hd-main { display: flex; align-items: center; flex-wrap: wrap; gap: 6px; font-size: 15px; }
    .tag { background: var(--blue); color: #fff; font-weight: 700; padding: 2px 8px; border-radius: 6px; font-size: 13px; }
    .hd-dir { margin-top: 3px; font-size: 13px; font-weight: 600; color: #1b2a41; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .hd-dir .arr { color: var(--blue); margin: 0 3px; }
    .hd-now { margin-top: 2px; font-size: 12px; color: #55657d; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .hd-now .live { display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: var(--red); margin-right: 5px; animation: blink 1s infinite; }
    .hd-btns { display: flex; gap: 6px; flex: none; }
    .icon-btn { border: 0; background: #eef1f6; width: 34px; height: 34px; border-radius: 50%; font-size: 20px; cursor: pointer; line-height: 1; display: grid; place-items: center; color: #1b2a41; }
    .sheet-body { flex: 1; min-height: 0; overflow-y: auto; overscroll-behavior: contain; padding: 6px 12px 22px; font-size: 14px; }
    .muted { color: #6b7a90; padding: 8px 0; }
    .badge { display: inline-block; font-size: 11px; font-weight: 700; padding: 2px 7px; border-radius: 6px; background: #e7f8f1; color: #0b7a57; }

    /* ---------- Metro-style stop line ---------- */
    .line { list-style: none; margin: 4px 0 0; padding: 0; }
    .stop { position: relative; padding: 9px 8px 9px 40px; min-height: 44px; font-size: 14px; color: #33415a; }
    .stop::before { content: ""; position: absolute; left: 17px; top: 22px; bottom: -22px; width: 3px; background: #cfd8e6; border-radius: 2px; }
    .stop:last-child::before { display: none; }
    .stop .dot { position: absolute; left: 12px; top: 15px; width: 13px; height: 13px; border-radius: 50%; background: #fff; border: 3px solid #1c64f2; z-index: 1; }
    .stop .tg { margin-left: 6px; font-size: 11px; font-weight: 700; vertical-align: middle; }

    .stop.passed { color: #98a4b8; }
    .stop.passed::before { background: #b6c0d0; }
    .stop.passed .dot { background: #b6c0d0; border-color: #b6c0d0; }

    .stop.board .dot { border-color: #12b886; }
    .stop.board .tg::before { content: "Board here  "; color: #0b7a57; }
    .stop.alight .dot { border-color: var(--red); }
    .stop.alight .tg::before { content: "Get down  "; color: #b42318; }

    .stop.current { color: var(--red); font-weight: 700; }
    .stop.current::before { display: none; }
    .stop.current .dot { background: var(--red); border-color: var(--red); animation: blink 1s infinite; }
    .stop.current .tg::after { content: "Bus is here"; color: var(--red); }
    .stop.next { color: #1c64f2; font-weight: 700; }
    .stop.next .tg::after { content: "Next"; color: #1c64f2; }

    .seg { display: none; position: absolute; left: 12px; top: 31px; bottom: -8px; width: 13px; flex-direction: column; justify-content: space-around; align-items: center; z-index: 1; }
    .stop.current .seg { display: flex; }
    .seg i { width: 8px; height: 8px; border-right: 3px solid var(--red); border-bottom: 3px solid var(--red); transform: rotate(45deg); opacity: 0; animation: flow 1.2s infinite; }
    .seg i:nth-child(2) { animation-delay: .25s; }
    .seg i:nth-child(3) { animation-delay: .5s; }
    @keyframes flow { 0% { opacity: 0; transform: translateY(-7px) rotate(45deg); } 50% { opacity: 1; } 100% { opacity: 0; transform: translateY(7px) rotate(45deg); } }
    @keyframes blink { 0%, 100% { box-shadow: 0 0 0 0 rgba(229,56,59,.65); } 50% { box-shadow: 0 0 0 9px rgba(229,56,59,0); } }

    details.ret { margin-top: 12px; border-top: 1px solid #eef1f6; padding-top: 8px; }
    details.ret summary { cursor: pointer; font-weight: 700; font-size: 13px; color: #1b2a41; padding: 6px 0; }
    details.ret ol { margin: 4px 0 0; padding-left: 22px; color: #55657d; font-size: 13px; }
    .retbtn { margin: 6px 0; padding: 8px 12px; border-radius: 9px; border: 1.5px solid #f59e0b; background: #fff; color: #b45309; font-weight: 700; font-size: 13px; cursor: pointer; }

    /* ---------- Drawer ---------- */
    .overlay { position: fixed; inset: 0; background: rgba(0,0,0,.45); display: none; z-index: 40; }
    .drawer { position: fixed; top: 0; right: 0; bottom: 0; width: 250px; background: #fff; z-index: 50; transform: translateX(100%); transition: transform .25s ease; padding: 22px 16px; box-shadow: -8px 0 30px rgba(0,0,0,.2); }
    .drawer.open { transform: translateX(0); }
    .drawer h3 { margin: 0 0 14px; }
    .drawer a { display: block; padding: 13px 8px; color: var(--text); text-decoration: none; border-bottom: 1px solid #eef1f6; font-size: 16px; }

    .bottom-nav { flex: none; display: flex; background: #fff; border-top: 1px solid #e6ebf2; z-index: 30; padding-bottom: env(safe-area-inset-bottom, 0px); }
    .nav-item { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 2px; padding: 6px 0 7px; text-decoration: none; color: #6b7a90; font-size: 11px; position: relative; }
    .nav-item svg { width: 22px; height: 22px; }
    .nav-item.active { color: var(--blue); }
    .nav-item.active::before { content: ""; position: absolute; top: -1px; left: 14%; right: 14%; height: 3px; background: var(--blue); border-radius: 0 0 3px 3px; }
    @media (max-width: 899px) { body.bus-open .bottom-nav { display: none; } }

    /* =============== TABLET =============== */
    @media (min-width: 700px) {
      .topbar { padding: 10px 16px; padding-top: calc(10px + env(safe-area-inset-top, 0px)); }
      .brand svg { width: 30px; height: 30px; }
      .brand span { font-size: 19px; }
      .menu-btn { width: 40px; height: 40px; }
      .chips { top: 12px; left: 12px; }
      .chip { font-size: 13px; padding: 9px 13px; }
      .chip.hint { display: block; }
      .nav-item { font-size: 13px; gap: 4px; padding: 9px 0 11px; }
      .nav-item svg { width: 26px; height: 26px; }
    }

    /* =============== DESKTOP: side panel =============== */
    @media (min-width: 900px) {
      .sheet { left: 12px; top: 12px; bottom: 12px; right: auto; width: 380px; max-width: none; margin: 0; height: auto; border-radius: 16px; }
      .grab { display: none; }
      .sheet-top { cursor: default; touch-action: auto; }
      .sheet-head { padding-top: 12px; }
      .fab, .recenter { bottom: 18px; }
      .recenter { left: 404px; }
    }
  </style>

  <script type="importmap">
  { "imports": { "three": "https://unpkg.com/three@0.180.0/build/three.module.js" } }
  </script>
</head>

<body>

  <header class="topbar">
    <a class="brand" href="index.html">
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M2 11 22 2l-5 20-4.5-7.5L2 11Z" fill="#3b82f6"/>
        <path d="M22 2 12.5 14.5 17 22 22 2Z" fill="#12b886"/>
      </svg>
      <span>VRS ROUTE GUIDER</span>
    </a>
    <button class="menu-btn" id="menuBtn" aria-label="Open menu">
      <svg width="22" height="22" viewBox="0 0 24 24" stroke="#fff" stroke-width="2.4" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
    </button>
  </header>

  <div class="map-wrap" id="mapWrap">
    <div id="map"></div>

    <div class="chips">
      <div class="chip" id="status">Loading map...</div>
      <div class="chip hint" id="infoChip">Tap any bus to follow it and see its route</div>
      <div class="chip" id="tripChip" style="display:none">
        <b id="tripTitle"></b> · <a href="map.html">All buses</a>
      </div>
    </div>

    <button class="fab" id="locateBtn" aria-label="My location">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1b2a41" stroke-width="2">
        <circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="8.5"/><path d="M12 1v3M12 20v3M1 12h3M20 12h3"/>
      </svg>
    </button>

    <button class="recenter" id="recenterBtn">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">
        <circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="8.5"/><path d="M12 1v3M12 20v3M1 12h3M20 12h3"/>
      </svg>
      Recenter
    </button>

    <div class="sheet" id="sheet">
      <div class="sheet-top" id="sheetTop">
        <div class="grab"></div>
        <div class="sheet-head">
          <div class="hd">
            <div class="hd-main" id="hdMain"></div>
            <div class="hd-dir" id="hdDir"></div>
            <div class="hd-now" id="hdNow"></div>
          </div>
          <div class="hd-btns">
            <button class="icon-btn" id="routeBtn" aria-label="Show full route">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2ZM9 4v14M15 6v14"/>
              </svg>
            </button>
            <button class="icon-btn" id="sheetClose" aria-label="Close">×</button>
          </div>
        </div>
      </div>
      <div class="sheet-body" id="sheetBody"></div>
    </div>
  </div>

  <div class="overlay" id="overlay"></div>
  <nav class="drawer" id="drawer">
    <h3>Menu</h3>
    <a href="index.html">Home</a>
    <a href="map.html">Maps</a>
    <a href="setting.html">Settings</a>
  </nav>

  <nav class="bottom-nav">
    <a class="nav-item" href="index.html">
      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3 2 12h3v8h5v-6h4v6h5v-8h3L12 3Z"/></svg>
      Home
    </a>
    <a class="nav-item active" href="map.html">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2ZM9 4v14M15 6v14"/></svg>
      Maps
    </a>
    <a class="nav-item" href="setting.html">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
        <circle cx="12" cy="12" r="3"/>
        <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/>
      </svg>
      Settings
    </a>
  </nav>

  <script src="https://unpkg.com/maplibre-gl@5.6.0/dist/maplibre-gl.js"></script>

  <script type="module">
    import * as THREE from "three";
    import { GLTFLoader } from
      "https://unpkg.com/three@0.180.0/examples/jsm/loaders/GLTFLoader.js";
    import {
      BASE, NOW_URL, API, viaProxy, esc, getJSON, distM, angDiff, toLL,
      findRouteNo, loadVehInfo, getVehInfo, routeOf, getRouteData, projectOnStops, getTripBuses
    } from "./common.js";

    /* ================= SETTINGS ================= */
    const POLL_MS = 4000;             // how often the live feed is read
    const TRIP_REFRESH_MS = 15000;    // re-check which buses suit the trip
    const AHEAD_STEP_S = 5;           // the feed predicts a position every 5 s
    const MAX_EXTRAP_S = 12;          // keep moving this long if the feed is late
    const TAU_S = 0.6;                // smoothing of the drawn bus
    const REAL_BUS_LENGTH_M = 12;
    const MIN_BUS_PIXELS = 30;        // buses stay at least this long on screen (easy to see)
    const MODEL_YAW_OFFSET_DEG = 0;   // bus drives sideways/backwards? try 90, -90 or 180
    const SNAP_MAX_M = 20;
    const SNAP_MIN_ZOOM = 14;
    const FOLLOW_ZOOM = 17;
    const AUTO_RECENTER_MS = 6000;    // after you stop dragging, the map returns to the bus
    const MAX_BUSES_DRAWN = 600;
    const VIEW_PAD_DEG = 0.02;
    const AT_STOP_M = 70;
    const DEFAULT_CENTER = { lat: 12.9716, lon: 77.5946 };
    /* ============================================ */

    const $ = (id) => document.getElementById(id);
    const statusEl = $("status");
    const desk = window.matchMedia("(min-width: 900px)");
    const isDesk = () => desk.matches;

    /* ---------- URL: trip mode when from & to are given ---------- */
    const params = new URLSearchParams(location.search);
    const tripFrom = params.get("from"), tripTo = params.get("to");
    const tripMode = !!(tripFrom && tripTo);
    const fromLabel = params.get("fl") || tripFrom;
    const toLabel = params.get("tl") || tripTo;
    const wantBus = params.get("bus");
    let tripRegs = new Set(), tripInfo = new Map(), tripRes = null;
    let autoSelected = false, fitted = false;

    /* ---------- Menu drawer ---------- */
    $("menuBtn").onclick = () => { $("drawer").classList.add("open"); $("overlay").style.display = "block"; };
    $("overlay").onclick = () => { $("drawer").classList.remove("open"); $("overlay").style.display = "none"; };

    /* ---------- Map ---------- */
    const map = new maplibregl.Map({
      container: "map",
      style: "https://tiles.openfreemap.org/styles/liberty",
      center: [DEFAULT_CENTER.lon, DEFAULT_CENTER.lat],
      zoom: 16, pitch: 62, bearing: -15, antialias: true,
      attributionControl: { compact: true, customAttribution: "Live data: reclaim.city" }
    });
    map.addControl(new maplibregl.NavigationControl({ showZoom: isDesk(), visualizePitch: true }), "top-right");

    let busModel = null, grayModel = null, renderer, camera, scene;
    let modelReady = false;

    const fleet = new Map();
    let userLoc = null, userMarker = null;
    let roadLayerIds = [];
    let firstFix = true;
    const refPoint = () => userLoc || DEFAULT_CENTER;

    /* ================= Smooth, continuous movement ================= */
    function basePos(b, nowMs) {
      const t = (nowMs - b.t0) / 1000;
      const pts = b.pts, n = pts.length;
      if (t <= 0) return pts[0];
      for (let i = 1; i < n; i++) {
        if (t <= pts[i].t) {
          const a = pts[i - 1], c = pts[i];
          const k = (t - a.t) / ((c.t - a.t) || 1);
          return { lat: a.lat + (c.lat - a.lat) * k, lon: a.lon + (c.lon - a.lon) * k };
        }
      }
      const last = pts[n - 1];
      const dt = Math.min(t - last.t, MAX_EXTRAP_S);
      return { lat: last.lat + b.vLat * dt, lon: last.lon + b.vLon * dt };
    }

    function stepFleet(now) {
      fleet.forEach((b) => {
        const dt = Math.min(0.1, Math.max(0, (now - b.lastT) / 1000));
        b.lastT = now;

        const tg = basePos(b, now + TAU_S * 1000);          // aim slightly ahead: no visible lag
        if (distM(b.dLat, b.dLon, tg.lat, tg.lon) > 300) { b.dLat = tg.lat; b.dLon = tg.lon; }
        else {
          const a = 1 - Math.exp(-dt / TAU_S);
          b.dLat += (tg.lat - b.dLat) * a;
          b.dLon += (tg.lon - b.dLon) * a;
        }

        const p0 = basePos(b, now), p1 = basePos(b, now + 400);
        const mx = (p1.lon - p0.lon) * 111320 * Math.cos(p0.lat * Math.PI / 180);
        const my = (p1.lat - p0.lat) * 110540;
        if (mx * mx + my * my > 0.25) b.targetHeading = (Math.atan2(mx, my) * 180 / Math.PI + 360) % 360;
        const diff = ((b.targetHeading - b.h + 540) % 360) - 180;
        b.h = (b.h + diff * (1 - Math.exp(-dt / 0.25)) + 360) % 360;
      });
    }

    function busSize() {
      const mpp = 156543.03392 * Math.cos(map.getCenter().lat * Math.PI / 180) / Math.pow(2, map.getZoom());
      return { mpp, lengthM: Math.max(REAL_BUS_LENGTH_M, MIN_BUS_PIXELS * mpp) };
    }

    /* ---------- Road snapping ---------- */
    function findRoadLayers() {
      roadLayerIds = (map.getStyle().layers || [])
        .filter(l => l["source-layer"] === "transportation" && l.type === "line" &&
          !/rail|path|pedestrian|footway|ferry|aeroway|transit|casing|steps|cycle/i.test(l.id))
        .map(l => l.id);
    }

    function snapToRoad(lat, lon) {
      if (!roadLayerIds.length || map.getZoom() < SNAP_MIN_ZOOM) return { lat, lon };
      const pt = map.project([lon, lat]);
      const feats = map.queryRenderedFeatures([[pt.x - 16, pt.y - 16], [pt.x + 16, pt.y + 16]], { layers: roadLayerIds });
      if (!feats.length) return { lat, lon };

      const kx = 111320 * Math.cos(lat * Math.PI / 180), ky = 110540;
      let best = null, bestD = SNAP_MAX_M;
      const testLine = (c) => {
        for (let i = 0; i < c.length - 1; i++) {
          const ax = (c[i][0] - lon) * kx, ay = (c[i][1] - lat) * ky;
          const bx = (c[i + 1][0] - lon) * kx, by = (c[i + 1][1] - lat) * ky;
          const dx = bx - ax, dy = by - ay, len2 = dx * dx + dy * dy;
          const t = len2 ? Math.max(0, Math.min(1, -(ax * dx + ay * dy) / len2)) : 0;
          const px = ax + t * dx, py = ay + t * dy;
          const d = Math.hypot(px, py);
          if (d < bestD) { bestD = d; best = { lat: lat + py / ky, lon: lon + px / kx }; }
        }
      };
      for (const f of feats) {
        const g = f.geometry;
        if (g.type === "LineString") testLine(g.coordinates);
        else if (g.type === "MultiLineString") g.coordinates.forEach(testLine);
      }
      return best || { lat, lon };
    }

    /* ---------- Live feed (tries several sources) ---------- */
    const inBengaluru = (lat, lon) => lat > 11 && lat < 14.5 && lon > 76 && lon < 78.5;

    function parseNow(data) {
      const out = (data.v || []).map(r => ({ reg: r[0], lat: r[2], lon: r[3], heading: r[4] || 0, speed: r[5] || 0, ahead: r[8] }));
      out.ts = data.t ?? data.ts ?? null;
      return out;
    }
    function parseGeneric(data) {
      const out = [];
      (function walk(n) {
        if (Array.isArray(n)) return n.forEach(walk);
        if (!n || typeof n !== "object") return;
        const pos = n.position || n;
        const lat = pos.latitude ?? pos.lat;
        const lon = pos.longitude ?? pos.lon ?? pos.lng;
        if (typeof lat === "number" && typeof lon === "number") {
          const veh = (n.vehicle && n.vehicle.vehicle) || n.vehicle || n;
          const reg = String(veh.licensePlate || veh.license_plate || veh.label || veh.id ||
            n.reg || n.registration || n.id || ("bus" + out.length));
          out.push({ reg, lat, lon, heading: pos.bearing ?? pos.heading ?? n.heading ?? 0,
            speed: pos.speed ?? n.speed_mps ?? n.speed ?? 0, ahead: null });
          return;
        }
        Object.values(n).forEach(walk);
      })(data);
      return out;
    }
    function parseRows(data) {
      const rows = Array.isArray(data) ? data : (data.v || data.vehicles || []);
      return rows.filter(Array.isArray).map(r => ({ reg: r[0], lat: r[2], lon: r[3], heading: r[4] || 0, speed: 0, ahead: null }));
    }

    const SOURCES = [
      { name: "now.json", url: () => NOW_URL, parse: parseNow },
      { name: "gtfs-rt json", url: () => BASE + "/rt/vehicle_positions.json", parse: parseGeneric },
      { name: "vehicles.json", url: () => BASE + "/live/vehicles.json", parse: parseRows },
      { name: "api", url: () => {
          const c = map.getCenter();
          return `${API}/buses?system=bengaluru&lat=${c.lat}&lon=${c.lng}&radius_m=5000&limit=100`;
        }, parse: parseGeneric }
    ];
    let activeSource = 0;

    async function fetchBuses() {
      for (let k = 0; k < SOURCES.length; k++) {
        const i = (activeSource + k) % SOURCES.length;
        const s = SOURCES[i];
        try {
          const ctrl = new AbortController();
          const timer = setTimeout(() => ctrl.abort(), 8000);
          const res = await fetch(viaProxy(s.url()), { cache: "no-store", signal: ctrl.signal });
          clearTimeout(timer);
          if (!res.ok) throw new Error("HTTP " + res.status);
          const parsed = s.parse(await res.json());
          const list = parsed.filter(b => b.reg && typeof b.lat === "number" && typeof b.lon === "number" && inBengaluru(b.lat, b.lon));
          list.ts = parsed.ts;
          if (!list.length) throw new Error("no buses in response");
          activeSource = i;
          return list;
        } catch (err) {
          console.warn(`Live source "${s.name}" failed:`, err.message || err);
        }
      }
      return null;
    }

    function updateStatus() {
      const count = fleet.size;
      if (tripMode) {
        statusEl.textContent = count
          ? `${count} bus${count === 1 ? "" : "es"} coming · ${fromLabel} → ${toLabel}` + (tripRes && !tripRes.checked ? " (route check unavailable)" : "")
          : `No live bus is coming for ${fromLabel} → ${toLabel} right now`;
      } else {
        statusEl.textContent = `${count} live bus${count === 1 ? "" : "es"} on the map`;
      }
    }

    async function poll() {
      if (document.hidden) return;
      const list = await fetchBuses();
      if (!list) {
        statusEl.textContent = "Live bus feed is blocked or offline (F12 → Console).";
        return;
      }

      const nowMs = performance.now();

      let lag = 0;                       // how old the feed's reading already is
      if (typeof list.ts === "number") {
        const tsSec = list.ts > 1e12 ? list.ts / 1000 : list.ts;
        const d = Date.now() / 1000 - tsSec;
        if (d >= 0 && d < 30) lag = Math.min(d, 8);
      }

      const bnd = map.getBounds();
      const west = bnd.getWest() - VIEW_PAD_DEG, east = bnd.getEast() + VIEW_PAD_DEG;
      const south = bnd.getSouth() - VIEW_PAD_DEG, north = bnd.getNorth() + VIEW_PAD_DEG;

      const seen = new Set();
      let kept = 0;

      for (const { reg, lat, lon, heading, speed, ahead } of list) {
        const mustKeep = reg === selectedReg || reg === wantBus;
        if (tripMode) {
          if (!tripRegs.has(reg) && !mustKeep) continue;        // only buses that suit the trip
        } else if (!mustKeep) {
          if (lon < west || lon > east || lat < south || lat > north) continue;
          if (++kept > MAX_BUSES_DRAWN) continue;
        }
        seen.add(reg);

        let b = fleet.get(reg);
        const isNew = !b;
        if (isNew) {
          b = { h: heading, targetHeading: heading, snapLat: null, snapLon: null, lastT: nowMs, dLat: lat, dLon: lon };
          fleet.set(reg, b);
        }

        const raw = [{ t: 0, lat, lon }];       // predicted path: now, +5 s, +10 s ...
        if (ahead && ahead.length >= 2) {
          for (let i = 0; i + 1 < ahead.length; i += 2) {
            raw.push({ t: AHEAD_STEP_S * (i / 2 + 1), lat: lat + ahead[i] * 1e-5, lon: lon + ahead[i + 1] * 1e-5 });
          }
        } else if (speed > 0.5) {
          const d = speed * AHEAD_STEP_S, h = heading * Math.PI / 180;
          raw.push({
            t: AHEAD_STEP_S,
            lat: lat + (d * Math.cos(h)) / 110540,
            lon: lon + (d * Math.sin(h)) / (111320 * Math.cos(lat * Math.PI / 180))
          });
        }

        const sn = snapToRoad(lat, lon);
        const oLat = sn.lat - lat, oLon = sn.lon - lon;
        b.snapLat = b.snapLat == null ? oLat : b.snapLat * 0.5 + oLat * 0.5;
        b.snapLon = b.snapLon == null ? oLon : b.snapLon * 0.5 + oLon * 0.5;
        const pts = raw.map(p => ({ t: p.t, lat: p.lat + b.snapLat, lon: p.lon + b.snapLon }));

        let vLat = 0, vLon = 0;
        if (pts.length >= 2) {
          const a = pts[pts.length - 2], c = pts[pts.length - 1];
          const dt = (c.t - a.t) || 1;
          vLat = (c.lat - a.lat) / dt;
          vLon = (c.lon - a.lon) / dt;
        }

        b.pts = pts; b.vLat = vLat; b.vLon = vLon;
        b.t0 = nowMs - lag * 1000;
        b.speed = speed;

        if (isNew) { const p = basePos(b, nowMs); b.dLat = p.lat; b.dLon = p.lon; }
      }

      for (const reg of fleet.keys()) if (!seen.has(reg)) fleet.delete(reg);
      updateStatus();
      syncBadges();
      fitTripOnce();

      if (wantBus && !autoSelected && fleet.has(wantBus)) {
        autoSelected = true;
        selectBus(wantBus);
      }
    }

    document.addEventListener("visibilitychange", () => { if (!document.hidden) poll(); });

    let moveTimer;
    map.on("moveend", () => {
      if (tripMode) return;
      clearTimeout(moveTimer);
      moveTimer = setTimeout(poll, 700);
    });

    /* ================= Trip mode: only buses that really go A -> B ================= */
    function pinEl(letter, cls) {
      const el = document.createElement("div");
      el.className = "pin " + cls;
      el.textContent = letter;
      return el;
    }

    // route badge floating over every trip bus, so buses can be found without zooming in
    const badges = new Map();
    function syncBadges() {
      if (!tripMode) return;
      for (const [reg, o] of badges) if (!fleet.has(reg)) { o.m.remove(); badges.delete(reg); }
      fleet.forEach((b, reg) => {
        if (badges.has(reg)) return;
        const wrap = document.createElement("div");
        const el = document.createElement("div");
        el.className = "bbadge";
        el.textContent = (tripInfo.get(reg) && tripInfo.get(reg).route) || "Bus";
        wrap.appendChild(el);
        wrap.addEventListener("click", (e) => { e.stopPropagation(); selectBus(reg); });
        const m = new maplibregl.Marker({ element: wrap, anchor: "bottom", offset: [0, -22] })
          .setLngLat([b.dLon, b.dLat]).addTo(map);
        badges.set(reg, { m, el, wrap });
      });
    }

    function drawTripSegments(segs) {
      const feats = (segs || []).map(s => ({ type: "Feature", properties: {}, geometry: { type: "LineString", coordinates: s.coords } }));
      const src = map.getSource("trip-seg");
      if (src) src.setData({ type: "FeatureCollection", features: feats });
    }

    async function refreshTrip() {
      const t = await getTripBuses(tripFrom, tripTo);
      tripRes = t;
      tripRegs = new Set(t.buses.map(b => b.reg));
      tripInfo = new Map(t.buses.map(b => [b.reg, b]));
      if (wantBus) tripRegs.add(wantBus);
      for (const reg of fleet.keys()) if (!tripRegs.has(reg) && reg !== selectedReg) fleet.delete(reg);
      drawTripSegments(t.segments);
      updateStatus();
      return t;
    }

    function fitTripOnce() {
      if (fitted || !tripMode || wantBus || !tripRes) return;
      fitted = true;
      const bnd = new maplibregl.LngLatBounds();
      const A = tripRes.A, B = tripRes.B;
      if (A) bnd.extend([A.lon, A.lat]);
      if (B) bnd.extend([B.lon, B.lat]);
      fleet.forEach(b => {
        if (!A || distM(A.lat, A.lon, b.dLat, b.dLon) < 10000) bnd.extend([b.dLon, b.dLat]);
      });
      if (!bnd.isEmpty()) map.fitBounds(bnd, { padding: 70, maxZoom: 15, pitch: 50, duration: 1200 });
    }

    async function initTrip() {
      $("infoChip").style.display = "none";
      $("tripChip").style.display = "block";
      $("tripTitle").textContent = `${fromLabel} → ${toLabel}`;
      statusEl.textContent = "Finding the buses that take you there...";

      const t = await refreshTrip();
      if (t.A) new maplibregl.Marker({ element: pinEl("A", "a") }).setLngLat([t.A.lon, t.A.lat]).addTo(map);
      if (t.B) new maplibregl.Marker({ element: pinEl("B", "b") }).setLngLat([t.B.lon, t.B.lat]).addTo(map);
      setInterval(async () => { await refreshTrip(); poll(); }, TRIP_REFRESH_MS);
    }

    /* ---------- User location ---------- */
    function setUser(lat, lon) {
      userLoc = { lat, lon };
      if (!userMarker) {
        const el = document.createElement("div");
        el.className = "user-dot";
        userMarker = new maplibregl.Marker({ element: el }).setLngLat([lon, lat]).addTo(map);
      } else userMarker.setLngLat([lon, lat]);

      if (firstFix) {
        firstFix = false;
        if (!tripMode && !selectedReg) map.flyTo({ center: [lon, lat], zoom: 16, pitch: 62, duration: 1500 });
      }
    }
    function startLocation() {
      if (!navigator.geolocation) return;
      navigator.geolocation.watchPosition(
        (p) => setUser(p.coords.latitude, p.coords.longitude),
        () => {},
        { enableHighAccuracy: true, maximumAge: 5000, timeout: 15000 }
      );
    }
    $("locateBtn").onclick = () => {
      stopFollow(); clearTimeout(autoTimer);
      const p = refPoint();
      map.flyTo({ center: [p.lon, p.lat], zoom: 16, pitch: 62, duration: 1000 });
    };

    /* ================= Draggable bottom sheet (side panel on desktop) ================= */
    const sheet = $("sheet"), sheetTop = $("sheetTop"), mapWrap = $("mapWrap");
    let sheetH = 0;

    function sheetLimits() {
      const H = mapWrap.clientHeight;
      return { peek: 150, mid: Math.round(H * 0.5), max: Math.round(H * 0.88) };
    }
    function applyMapPadding() {
      if (!sheet.classList.contains("open")) { map.setPadding({ top: 0, left: 0, right: 0, bottom: 0 }); return; }
      if (isDesk()) map.setPadding({ top: 0, bottom: 0, right: 0, left: 404 });
      else map.setPadding({ top: 40, left: 0, right: 0, bottom: sheetH });
    }
    function setSheetH(h) {
      if (isDesk()) {
        sheet.style.height = "";
        mapWrap.style.setProperty("--sheet-h", "0px");
      } else {
        const L = sheetLimits();
        sheetH = Math.max(L.peek, Math.min(L.max, h));
        sheet.style.height = sheetH + "px";
        mapWrap.style.setProperty("--sheet-h", sheetH + "px");
      }
      applyMapPadding();
    }

    let drag = null;
    sheetTop.addEventListener("pointerdown", (e) => {
      if (isDesk() || e.target.closest("button")) return;
      drag = { y: e.clientY, h: sheetH };
      sheet.classList.remove("snapping");
      sheetTop.setPointerCapture(e.pointerId);
    });
    sheetTop.addEventListener("pointermove", (e) => { if (drag) setSheetH(drag.h + (drag.y - e.clientY)); });
    function endDrag() {
      if (!drag) return;
      drag = null;
      const L = sheetLimits();
      const nearest = [L.peek, L.mid, L.max].reduce((a, b) => Math.abs(b - sheetH) < Math.abs(a - sheetH) ? b : a);
      sheet.classList.add("snapping");
      setSheetH(nearest);
    }
    sheetTop.addEventListener("pointerup", endDrag);
    sheetTop.addEventListener("pointercancel", endDrag);

    function openSheet() {
      sheet.classList.add("open");
      mapWrap.classList.add("sheet-open");
      document.body.classList.add("bus-open");
      setSheetH(sheetH || sheetLimits().peek);
    }
    desk.addEventListener("change", () => { if (sheet.classList.contains("open")) { sheetH = sheetLimits().peek; setSheetH(sheetH); } });
    window.addEventListener("resize", () => { if (sheet.classList.contains("open")) setSheetH(sheetH); });

    /* ================= Selected bus: follow, auto-recenter, beacon, stop line ================= */
    let selectedReg = null, selToken = 0;
    let following = false, followFrom = 0, routeBounds = null, autoTimer = null;
    let selMeta = { route: "", ac: false, ev: false, next: "" };
    let cands = [], curCand = -1, stopEls = [], lastCur = -1, lastUserScroll = 0, lastAutoScroll = 0;
    let showReturn = false;

    // bouncing light + ripples on the pressed bus
    const beaconEl = document.createElement("div");
    beaconEl.className = "beacon";
    beaconEl.innerHTML = `<span class="rip"></span><span class="rip r2"></span><span class="beam"></span><span class="lamp"></span>`;
    const selMarker = new maplibregl.Marker({ element: beaconEl });

    const bubbleEl = document.createElement("div");
    const bubbleMarker = new maplibregl.Marker({ element: bubbleEl, anchor: "bottom", offset: [0, -88] });

    function refreshBubble() {
      if (!selectedReg) return;
      const b = fleet.get(selectedReg);
      const kmh = b && b.speed ? Math.round(b.speed * 3.6) : 0;
      bubbleEl.innerHTML =
        `<div class="bubble"><div class="b-row">${selMeta.route ? `<span class="b-tag">${esc(selMeta.route)}</span>` : ""}<b>${esc(selectedReg)}</b></div>` +
        `<div class="b-sub">${kmh ? kmh + " km/h" : "Stopped"}${selMeta.next ? " · next: " + esc(selMeta.next) : ""}</div></div>`;
    }

    function updateRecenter() { $("recenterBtn").style.display = (selectedReg && !following) ? "flex" : "none"; }
    function startFollow() { following = true; followFrom = performance.now(); updateRecenter(); }
    function stopFollow() { if (!following) return; following = false; updateRecenter(); }

    function recenter() {
      const b = fleet.get(selectedReg);
      if (!b) return;
      clearTimeout(autoTimer);
      map.flyTo({ center: [b.dLon, b.dLat], zoom: Math.max(map.getZoom(), FOLLOW_ZOOM), duration: 700 });
      followFrom = performance.now() + 750;
      startFollow();
    }
    $("recenterBtn").onclick = recenter;

    // dragging the map pauses following; a few seconds later the map comes back to the bus by itself
    map.on("dragstart", () => { stopFollow(); clearTimeout(autoTimer); });
    map.on("dragend", () => {
      clearTimeout(autoTimer);
      if (selectedReg) autoTimer = setTimeout(() => { if (selectedReg && !following) recenter(); }, AUTO_RECENTER_MS);
    });

    // every frame: move buses, keep the camera on the followed bus, repaint
    (function mainLoop() {
      const now = performance.now();
      if (fleet.size) {
        stepFleet(now);
        if (selectedReg) {
          const b = fleet.get(selectedReg);
          if (b) {
            selMarker.setLngLat([b.dLon, b.dLat]);
            bubbleMarker.setLngLat([b.dLon, b.dLat]);
            if (following && now >= followFrom) map.jumpTo({ center: [b.dLon, b.dLat] });
          }
        }
        badges.forEach((o, reg) => {
          const b = fleet.get(reg);
          if (b) o.m.setLngLat([b.dLon, b.dLat]);
          o.wrap.style.display = reg === selectedReg ? "none" : "";
          o.el.classList.toggle("dim", !!selectedReg && reg !== selectedReg);
        });
        map.triggerRepaint();
      }
      requestAnimationFrame(mainLoop);
    })();

    $("routeBtn").onclick = () => {
      if (!routeBounds) return;
      stopFollow(); clearTimeout(autoTimer);
      map.fitBounds(routeBounds, { padding: { top: 40, bottom: 30, left: 30, right: 30 }, maxZoom: 15, duration: 1000 });
    };

    /* ---- the bus's own direction on the map (opposite direction hidden unless you ask) ---- */
    const emptyFC = { type: "FeatureCollection", features: [] };

    function drawRoute() {
      if (curCand < 0 || !cands[curCand]) return;
      const main = cands[curCand], other = cands[curCand === 0 ? 1 : 0];
      const line = (coords, i) => ({ type: "Feature", properties: { i }, geometry: { type: "LineString", coordinates: coords } });
      const dot = (c, i) => ({ type: "Feature", properties: { i }, geometry: { type: "Point", coordinates: c } });

      map.getSource("bus-route-line").setData({ type: "FeatureCollection", features: [line(main.stops.map(s => s.c), 0)] });
      map.getSource("bus-route-stops").setData({ type: "FeatureCollection", features: main.stops.map(s => dot(s.c, 0)) });
      map.getSource("bus-route-return").setData(
        showReturn && other ? { type: "FeatureCollection", features: [line(other.stops.map(s => s.c), 1)] } : emptyFC);

      routeBounds = new maplibregl.LngLatBounds();
      main.stops.forEach(s => routeBounds.extend(s.c));
      if (showReturn && other) other.stops.forEach(s => routeBounds.extend(s.c));
    }
    function clearRouteDrawing() {
      ["bus-route-line", "bus-route-stops", "bus-route-return"].forEach(id => map.getSource(id) && map.getSource(id).setData(emptyFC));
    }

    /* ---- where is the bus on its route? which way is it going? ---- */
    function chooseCandidate(b) {
      const moving = (b.speed || 0) > 0.7;
      if (!moving && curCand >= 0) return curCand;
      const scores = cands.map(c => {
        const p = projectOnStops(c.stops, b.dLat, b.dLon);
        if (!p) return 1e9;
        return p.d + (moving ? angDiff(p.brg, b.h) * 0.5 : 0);
      });
      let best = 0;
      scores.forEach((s, i) => { if (s < scores[best]) best = i; });
      if (curCand >= 0 && curCand !== best && scores[curCand] - scores[best] < 40) best = curCand;
      return best;
    }

    function buildStopList() {
      const c = cands[curCand];
      const other = cands[curCand === 0 ? 1 : 0];
      $("sheetBody").innerHTML =
        `<ol class="line">${c.stops.map(s =>
          `<li class="stop"><span class="dot"></span><span class="seg"><i></i><i></i><i></i></span>` +
          `<span class="nm">${esc(s.name || "Stop")}</span><span class="tg"></span></li>`).join("")}</ol>` +
        (other ? `<details class="ret"><summary>Return trip (opposite way) · ${other.stops.length} stops</summary>` +
          `<button class="retbtn" id="retBtn">${showReturn ? "Hide return trip on map" : "Show return trip on map"}</button>` +
          `<ol>${other.stops.map(s => `<li>${esc(s.name || "Stop")}</li>`).join("")}</ol></details>` : "");
      stopEls = [...$("sheetBody").querySelectorAll("li.stop")];
      lastCur = -1;

      const ti = tripInfo.get(selectedReg);
      if (ti && ti.dir === curCand) {
        if (stopEls[ti.boardIdx]) stopEls[ti.boardIdx].classList.add("board");
        if (stopEls[ti.alightIdx]) stopEls[ti.alightIdx].classList.add("alight");
      }

      const rb = $("retBtn");
      if (rb) rb.onclick = () => {
        showReturn = !showReturn;
        rb.textContent = showReturn ? "Hide return trip on map" : "Show return trip on map";
        drawRoute();
      };

      const first = c.stops[0].name || "Start", last = c.stops[c.stops.length - 1].name || "End";
      $("hdDir").innerHTML = `${esc(first)}<span class="arr">→</span>${esc(last)}`;
    }

    function updateProgress() {
      if (!selectedReg) return;
      const b = fleet.get(selectedReg);
      const kmh = b && b.speed ? Math.round(b.speed * 3.6) : 0;

      if (!b || !cands.length) {
        if (b && !cands.length) $("hdNow").innerHTML = `<span class="live"></span>${kmh ? kmh + " km/h" : "Stopped"}`;
        return;
      }

      const ti = tripInfo.get(selectedReg);
      const k = (ti && ti.dir != null && ti.dir < cands.length) ? ti.dir : chooseCandidate(b);
      if (k !== curCand) { curCand = k; buildStopList(); drawRoute(); }

      const stops = cands[curCand].stops;
      const p = projectOnStops(stops, b.dLat, b.dLon);
      if (!p) return;
      const da = distM(b.dLat, b.dLon, stops[p.i].c[1], stops[p.i].c[0]);
      const db = distM(b.dLat, b.dLon, stops[p.i + 1].c[1], stops[p.i + 1].c[0]);

      let cur, next, at = false;
      if (Math.min(da, db) < AT_STOP_M) { at = true; cur = da <= db ? p.i : p.i + 1; next = Math.min(cur + 1, stops.length - 1); }
      else { cur = p.i; next = p.i + 1; }

      stopEls.forEach((el, idx) => {
        el.classList.toggle("passed", idx < cur);
        el.classList.toggle("current", idx === cur);
        el.classList.toggle("next", idx === next && next !== cur);
      });

      const curName = stops[cur].name || "stop", nextName = stops[next].name || "";
      selMeta.next = next !== cur ? nextName : "";
      refreshBubble();

      let extra = "";
      if (ti && ti.dir === curCand) {
        if (cur < ti.boardIdx) extra = ` · ${ti.boardIdx - cur} stops to ${ti.boardStop || "your stop"}`;
        else if (cur < ti.alightIdx) extra = ` · ${ti.alightIdx - cur} stops to ${ti.alightStop || "destination"}`;
      } else if (stops.length - 1 - cur > 0) extra = ` · ${stops.length - 1 - cur} to go`;

      $("hdNow").innerHTML =
        `<span class="live"></span>${at ? "At" : "Near"} ${esc(curName)}` +
        `${nextName && next !== cur ? " · Next: " + esc(nextName) : ""}` +
        `${kmh ? " · " + kmh + " km/h" : ""}${esc(extra)}`;

      if (cur !== lastCur) {
        lastCur = cur;
        if (performance.now() - lastUserScroll > 8000) {
          lastAutoScroll = performance.now();
          $("sheetBody").scrollTo({ top: Math.max(0, stopEls[cur].offsetTop - 50), behavior: "smooth" });
        }
      }
    }
    setInterval(updateProgress, 1000);
    $("sheetBody").addEventListener("scroll", () => {
      if (performance.now() - lastAutoScroll > 900) lastUserScroll = performance.now();
    });

    function pickBus(pt) {
      const { lengthM, mpp } = busSize();
      const thr = Math.max(32, (lengthM / mpp) * 0.6);
      let best = null, bd = thr;
      fleet.forEach((b, reg) => {
        const s = map.project([b.dLon, b.dLat]);
        const d = Math.hypot(s.x - pt.x, s.y - pt.y);
        if (d < bd) { bd = d; best = reg; }
      });
      return best;
    }

    function closeSheet() {
      selToken++;
      clearTimeout(autoTimer);
      sheet.classList.remove("open");
      mapWrap.classList.remove("sheet-open");
      document.body.classList.remove("bus-open");
      mapWrap.style.setProperty("--sheet-h", "0px");
      selectedReg = null; following = false; routeBounds = null; showReturn = false;
      cands = []; curCand = -1; stopEls = [];
      selMarker.remove(); bubbleMarker.remove();
      clearRouteDrawing();
      applyMapPadding();
      updateRecenter();
    }
    $("sheetClose").onclick = closeSheet;

    async function selectBus(reg) {
      const token = ++selToken;
      clearTimeout(autoTimer);
      selectedReg = reg;
      routeBounds = null; cands = []; curCand = -1; stopEls = []; lastCur = -1; showReturn = false;
      selMeta = { route: "", ac: false, ev: false, next: "" };
      clearRouteDrawing();

      selMarker.setLngLat([0, 0]).addTo(map);
      bubbleMarker.setLngLat([0, 0]).addTo(map);
      refreshBubble();
      openSheet();

      const b = fleet.get(reg);
      if (b) {
        selMarker.setLngLat([b.dLon, b.dLat]);
        bubbleMarker.setLngLat([b.dLon, b.dLat]);
        map.flyTo({ center: [b.dLon, b.dLat], zoom: Math.max(map.getZoom(), FOLLOW_ZOOM), pitch: 62, duration: 900, essential: true });
        followFrom = performance.now() + 950;
        startFollow();
      }

      $("hdMain").innerHTML = `<b>${esc(reg)}</b>`;
      $("hdDir").textContent = "";
      $("hdNow").innerHTML = `<span class="live"></span>Loading route...`;
      $("sheetBody").innerHTML = `<div class="muted">Loading stops...</div>`;

      await loadVehInfo();
      const info = getVehInfo().get(reg) || {};
      let routeNo = (tripInfo.get(reg) && tripInfo.get(reg).route) || routeOf(info);

      if (!routeNo) {
        try {
          const d = await getJSON(`${API}/buses?system=bengaluru&bus=${encodeURIComponent(reg)}`);
          console.log("bus info:", d);
          routeNo = findRouteNo(d);
        } catch (e) { console.warn("bus lookup failed:", e.message || e); }
      }
      if (token !== selToken) return;

      selMeta = { route: routeNo || "", ac: !!info.ac, ev: !!info.electric, next: "" };
      refreshBubble();

      $("hdMain").innerHTML =
        (routeNo ? `<span class="tag">${esc(routeNo)}</span>` : "") + `<b>${esc(reg)}</b>` +
        (info.ac ? '<span class="badge">AC</span>' : "") + (info.electric ? '<span class="badge">EV</span>' : "");

      if (!routeNo) {
        $("sheetBody").innerHTML = `<div class="muted">The route of this bus is not available right now.</div>`;
        updateProgress();
        return;
      }

      const data = await getRouteData(routeNo);
      if (token !== selToken) return;
      if (!data) {
        $("sheetBody").innerHTML = `<div class="muted">Could not load the stops of route ${esc(routeNo)}.</div>`;
        return;
      }

      cands = data.cands;
      curCand = -1;
      updateProgress();          // picks this bus's direction, builds the list and draws only that direction
    }

    map.on("click", (e) => {
      if (e.originalEvent && e.originalEvent.target.closest && e.originalEvent.target.closest(".maplibregl-marker")) return;
      const reg = pickBus(e.point);
      if (reg) selectBus(reg);
    });

    /* ---------- 3D bus layer ---------- */
    function makeGrayClone(root) {
      const g = root.clone(true);
      const toGray = (m) => {
        const c = m.clone();
        c.onBeforeCompile = (shader) => {
          shader.fragmentShader = shader.fragmentShader.replace(
            "#include <dithering_fragment>",
            `#include <dithering_fragment>
             float grayV = dot(gl_FragColor.rgb, vec3(0.299, 0.587, 0.114));
             gl_FragColor.rgb = vec3(grayV);`
          );
        };
        c.customProgramCacheKey = () => "vrs-gray";
        c.needsUpdate = true;
        return c;
      };
      g.traverse((o) => {
        if (o.isMesh) o.material = Array.isArray(o.material) ? o.material.map(toGray) : toGray(o.material);
      });
      return g;
    }

    function createBusLayer() {
      return {
        id: "three-dimensional-buses",
        type: "custom",
        renderingMode: "3d",

        onAdd(mapInstance, gl) {
          scene = new THREE.Scene();
          camera = new THREE.Camera();

          scene.add(new THREE.AmbientLight(0xffffff, 1.8));
          const sun = new THREE.DirectionalLight(0xffffff, 2);
          sun.position.set(0, -70, 100);
          scene.add(sun);

          renderer = new THREE.WebGLRenderer({ canvas: mapInstance.getCanvas(), context: gl, antialias: true });
          renderer.autoClear = false;

          new GLTFLoader().load(
            "./city-transit-bus.glb",
            (gltf) => {
              busModel = gltf.scene;
              const box = new THREE.Box3().setFromObject(busModel);
              const size = new THREE.Vector3(), center = new THREE.Vector3();
              box.getSize(size); box.getCenter(center);
              const largest = Math.max(size.x, size.y, size.z);
              if (!largest) { statusEl.textContent = "Bus model has no size."; return; }

              const f = 1 / largest;
              busModel.scale.setScalar(f);
              busModel.position.set(-center.x * f, -box.min.y * f, -center.z * f);

              grayModel = makeGrayClone(busModel);
              scene.add(busModel);
              scene.add(grayModel);
              modelReady = true;
              mapInstance.triggerRepaint();
            },
            undefined,
            (error) => {
              console.error("GLB loading error:", error);
              statusEl.textContent = "Could not load city-transit-bus.glb (keep it next to map.html, open via GitHub Pages).";
            }
          );
        },

        render(gl, args) {
          if (!renderer || !modelReady || !busModel || fleet.size === 0) return;

          const projection = new THREE.Matrix4().fromArray(args.defaultProjectionData.mainMatrix);
          const { lengthM } = busSize();

          const bnd = map.getBounds(), pad = 0.01;
          const west = bnd.getWest() - pad, east = bnd.getEast() + pad;
          const south = bnd.getSouth() - pad, north = bnd.getNorth() + pad;

          const hasSelection = !!(selectedReg && fleet.has(selectedReg));
          renderer.resetState();

          fleet.forEach((b, reg) => {
            if (b.dLon < west || b.dLon > east || b.dLat < south || b.dLat > north) return;

            const gray = hasSelection && reg !== selectedReg;      // other buses black & white
            busModel.visible = !gray;
            grayModel.visible = gray;

            const merc = maplibregl.MercatorCoordinate.fromLngLat([b.dLon, b.dLat], 0);
            const s = merc.meterInMercatorCoordinateUnits() * lengthM;

            const translation = new THREE.Matrix4().makeTranslation(merc.x, merc.y, merc.z);
            const yaw = new THREE.Matrix4().makeRotationZ(THREE.MathUtils.degToRad(b.h + 180 + MODEL_YAW_OFFSET_DEG));
            const scale = new THREE.Matrix4().makeScale(s, -s, s);
            const toMapUp = new THREE.Matrix4().makeRotationX(Math.PI / 2);

            const modelMatrix = new THREE.Matrix4()
              .multiplyMatrices(translation, yaw).multiply(scale).multiply(toMapUp);

            camera.projectionMatrix.copy(projection).multiply(modelMatrix);
            renderer.render(scene, camera);
          });

          renderer.resetState();
        }
      };
    }

    /* ---------- Start ---------- */
    map.on("load", async () => {
      findRoadLayers();

      ["trip-seg", "bus-route-line", "bus-route-stops", "bus-route-return"].forEach(id =>
        map.addSource(id, { type: "geojson", data: emptyFC }));

      const colour = ["match", ["get", "i"], 0, "#1c64f2", 1, "#f59e0b", "#1c64f2"];

      // the part of the route between your start and destination
      map.addLayer({
        id: "trip-seg", type: "line", source: "trip-seg",
        layout: { "line-cap": "round", "line-join": "round" },
        paint: { "line-color": "#12b886", "line-width": 9, "line-opacity": 0.4 }
      });
      map.addLayer({
        id: "bus-route-return", type: "line", source: "bus-route-return",
        layout: { "line-cap": "round", "line-join": "round" },
        paint: { "line-color": "#f59e0b", "line-width": 4, "line-opacity": 0.8, "line-dasharray": [2, 2] }
      });
      map.addLayer({
        id: "bus-route-line", type: "line", source: "bus-route-line",
        layout: { "line-cap": "round", "line-join": "round" },
        paint: { "line-color": colour, "line-width": 5, "line-opacity": 0.85 }
      });
      map.addLayer({
        id: "bus-route-arrows", type: "symbol", source: "bus-route-line",
        layout: {
          "symbol-placement": "line", "symbol-spacing": 90,
          "text-field": ">", "text-size": 22, "text-font": ["Noto Sans Bold"],
          "text-keep-upright": false, "text-allow-overlap": true, "text-ignore-placement": true
        },
        paint: { "text-color": "#ffffff", "text-halo-color": colour, "text-halo-width": 2 }
      });
      map.addLayer({
        id: "bus-route-stops", type: "circle", source: "bus-route-stops",
        paint: { "circle-radius": 4, "circle-color": "#ffffff", "circle-stroke-width": 2, "circle-stroke-color": colour }
      });

      map.addLayer(createBusLayer());
      startLocation();
      if (tripMode) await initTrip();
      poll();
      setInterval(poll, POLL_MS);
    });

    map.on("error", (e) => console.error("Map error:", e.error));
  </script>
</body>
</html>
