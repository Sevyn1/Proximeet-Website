(() => {
const reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

const CITY_DB = {
  "Lagos": ["Yaba", "Ikeja", "Lekki", "Surulere"],
  "Nairobi": ["Westlands", "Kilimani", "Karen", "Parklands"],
  "Accra": ["Osu", "Labone", "Airport City", "East Legon"],
  "Johannesburg": ["Sandton", "Melville", "Rosebank", "Maboneng"],
  "Cairo": ["Zamalek", "Maadi", "Heliopolis", "Downtown"],
  "London": ["Shoreditch", "Camden", "Brixton", "Soho"],
  "New York": ["Williamsburg", "Chelsea", "Harlem", "SoHo"],
  "Toronto": ["The Annex", "Kensington", "Leslieville", "Yorkville"],
  "Chicago": ["Wicker Park", "The Loop", "Lincoln Park", "Pilsen"],
  "Los Angeles": ["Silver Lake", "Venice", "Koreatown", "Downtown"],
  "Dubai": ["Marina", "Deira", "Jumeirah", "Business Bay"]
};
const CITY_ALIAS = { "Calcutta": "Kolkata", "Saigon": "Ho Chi Minh City", "Kiev": "Kyiv", "Rangoon": "Yangon", "Detroit": "Toronto" };
const detectCity = () => {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    if (!tz.includes("/") || tz.startsWith("Etc")) return "";
    const c = tz.split("/").pop().replace(/_/g, " ");
    return CITY_ALIAS[c] || c;
  } catch (e) { return ""; }
};
const LOC = { auto: detectCity(), pick: "" };
try { LOC.pick = localStorage.getItem("pm-city") || ""; } catch (e) { LOC.pick = ""; }
const cityNow = () => (LOC.pick === "generic" ? "" : LOC.pick || LOC.auto);
const districtNames = () => CITY_DB[cityNow()] || ["City centre", "Old town", "Riverside", "Market district"];
const DIST_POS = [[236, 214], [24, 356], [130, 712], [250, 622]];
const districtHtml = () => districtNames().map((d, i) => `<span class="dist" style="left:${DIST_POS[i][0]}px;top:${DIST_POS[i][1]}px">${d}</span>`).join("");
const clockText = () => {
  try {
    return new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }).replace(/\s?[AP]M$/i, "");
  } catch (e) { return "9:41"; }
};

const P = {
  home: '<path d="M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
  chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.5A8 8 0 1 1 21 12z"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/>',
  bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 21h4"/>',
  sliders: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  shieldh: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9 2h6"/>',
  send: '<path d="M21 3L3 11l7 2 2 7z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  chev: '<path d="M9 6l6 6-6 6"/>',
  back: '<path d="M15 6l-6 6 6 6"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  pin: '<path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  cup: '<path d="M5 9h11v5a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM16 10h2a2 2 0 0 1 0 4h-2"/>',
  dumb: '<path d="M4 9v6M7 7v10M17 7v10M20 9v6M7 12h10"/>',
  bag: '<path d="M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2"/>',
  eyeoff: '<path d="M3 3l18 18M10.6 6.2A9.5 9.5 0 0 1 12 6c5 0 8.5 4 9.5 6a14 14 0 0 1-3 3.7M6.5 7.7A14 14 0 0 0 2.5 12c1 2 4.5 6 9.5 6 1.5 0 2.8-.3 4-.9"/>',
  bolt: '<path d="M13.5 2.5L5 13.5h6.5l-1 8L19 10h-6.5z"/>',
  home2: '<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><circle cx="12" cy="14" r="2.5"/>',
  loc: '<path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  ban: '<circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/>',
  alert: '<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17.5v.01"/>',
  pencil: '<path d="M4 20l4-1 11-11-3-3L5 16z"/>'
};
const ic = (n, s = 22, w = 2) =>
  `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;

const HAIR = {
  short: (c) => `<path d="M12.2 17 C11.4 8.5 15.6 5.6 20 5.6 C24.4 5.6 28.6 8.5 27.8 17 C26.8 12.6 23.6 11.2 20 11.2 C16.4 11.2 13.2 12.6 12.2 17Z" fill="${c}"/>`,
  long: (c) => `<path d="M11 17 C10.4 7.5 15.4 4.6 20 4.6 C24.6 4.6 29.6 7.5 29 17 L30 31 L10 31Z" fill="${c}"/>`,
  bun: (c) => `<circle cx="20" cy="5.4" r="3.6" fill="${c}"/><path d="M12.4 16.5 C12 8.8 15.8 6.8 20 6.8 C24.2 6.8 28 8.8 27.6 16.5 C26.4 12.4 23.4 11.4 20 11.4 C16.6 11.4 13.6 12.4 12.4 16.5Z" fill="${c}"/>`,
  curly: (c) => `<g fill="${c}"><circle cx="13.4" cy="12.4" r="3.8"/><circle cx="17" cy="8.4" r="4"/><circle cx="23" cy="8.4" r="4"/><circle cx="26.6" cy="12.4" r="3.8"/><circle cx="20" cy="10" r="4"/></g>`,
  cap: (c) => `<path d="M12.2 15.6 C12 8.6 15.6 6 20 6 C24.4 6 28 8.6 27.8 15.6 Z" fill="${c}"/><path d="M12 15.4 H30 C30 16.6 28.6 17 27.6 17 H12.2 Z" fill="${c}"/>`,
  bald: () => ""
};
const face = (o) => `<svg class="face" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" fill="${o.bg}"/>${o.hs === "long" ? HAIR.long(o.hair) : ""}<path d="M3 40 C4.6 31 12 27.6 20 27.6 C28 27.6 35.4 31 37 40Z" fill="${o.shirt}"/><rect x="17" y="21.5" width="6" height="8" rx="2" fill="${o.skin}"/><ellipse cx="20" cy="17" rx="7" ry="8" fill="${o.skin}"/>${o.hs === "long" ? "" : HAIR[o.hs](o.hair)}${o.hs === "long" ? `<path d="M13 15.6 C14.6 11.8 17.4 11 20 11 C22.6 11 25.4 11.8 27 15.6 C25 13.8 22.6 13.6 20 13.6 C17.4 13.6 15 13.8 13 15.6Z" fill="${o.hair}"/>` : ""}<circle cx="17.2" cy="17.4" r="0.8" fill="#2b1d16"/><circle cx="22.8" cy="17.4" r="0.8" fill="#2b1d16"/><path d="M17.6 21 Q20 22.6 22.4 21" stroke="#7a3d33" stroke-width="0.9" fill="none" stroke-linecap="round"/></svg>`;

const FACES = {
  me: { bg: "#cfe5d6", skin: "#8d5a3b", hair: "#1c1410", hs: "short", shirt: "#1f6a46" },
  Maya: { bg: "#f7c9d6", skin: "#c68a63", hair: "#2a1a14", hs: "long", shirt: "#c0527a" },
  Kemi: { bg: "#ffe0ad", skin: "#7a4a2f", hair: "#17100c", hs: "bun", shirt: "#e0922f" },
  Tunde: { bg: "#bcd9f6", skin: "#5e3822", hair: "#120d0a", hs: "cap", shirt: "#3b78c9" },
  Sam: { bg: "#cdeed6", skin: "#e8b895", hair: "#6a4a2a", hs: "short", shirt: "#3e9a62" },
  Zoe: { bg: "#e3d0fa", skin: "#f1c9a8", hair: "#b0612b", hs: "long", shirt: "#8a55d1" },
  Ife: { bg: "#ffd0bd", skin: "#a8694a", hair: "#1c1410", hs: "curly", shirt: "#d6603f" },
  Leo: { bg: "#c6efe9", skin: "#d9a67e", hair: "#3a2a1c", hs: "short", shirt: "#1f8f85" },
  Nia: { bg: "#f6d3ec", skin: "#6a3f27", hair: "#120d0a", hs: "curly", shirt: "#b04d9a" },
  Chris: { bg: "#dde3ea", skin: "#f0c8a6", hair: "#8a8f96", hs: "bald", shirt: "#5d6f82" },
  Ola: { bg: "#ffe4c2", skin: "#6e432a", hair: "#15100c", hs: "short", shirt: "#d18a2c" },
  Dami: { bg: "#d4e8ff", skin: "#b57a56", hair: "#1c1410", hs: "long", shirt: "#4a7fd0" },
  Efe: { bg: "#e8dcf7", skin: "#8d5a3b", hair: "#120d0a", hs: "bun", shirt: "#7a52b8" },
  Tari: { bg: "#d2f0e2", skin: "#5e3822", hair: "#120d0a", hs: "curly", shirt: "#2f9a73" },
  Bayo: { bg: "#ffd9d2", skin: "#a8694a", hair: "#1c1410", hs: "cap", shirt: "#c8503f" },
  Rita: { bg: "#fbe3f0", skin: "#f1c9a8", hair: "#3a2a1c", hs: "bun", shirt: "#c4579b" },
  Jon: { bg: "#dfe7d6", skin: "#e8b895", hair: "#7a5a32", hs: "short", shirt: "#5f8a4a" },
  Lola: { bg: "#ffe8cf", skin: "#7a4a2f", hair: "#17100c", hs: "long", shirt: "#e07a3a" },
  Femi: { bg: "#d6e4f4", skin: "#6e432a", hair: "#15100c", hs: "bald", shirt: "#3c5f8f" },
  Aisha: { bg: "#e2f3ee", skin: "#9a6342", hair: "#1c1410", hs: "curly", shirt: "#2c8c84" },
  Noah: { bg: "#e9e6f5", skin: "#d9a67e", hair: "#2a1a14", hs: "short", shirt: "#6a5db0" }
};
const pic = n => face(FACES[n]);

const statusBar = () => `<div class="island"></div><div class="sb" aria-hidden="true"><span class="tm">${clockText()}</span><span class="r"><span class="sig"><i style="height:5px"></i><i style="height:7px"></i><i style="height:9.5px"></i><i style="height:12px"></i></span><svg width="19" height="14" viewBox="0 0 19 14" fill="currentColor"><path d="M9.5 3.2c2.5 0 4.8 1 6.5 2.6l1.3-1.4A11.4 11.4 0 0 0 9.5 1.2C6.5 1.2 3.8 2.4 1.7 4.4L3 5.8A9.4 9.4 0 0 1 9.5 3.200Zm0 4c1.4 0 2.700.5 3.700 1.400l1.300-1.400a7.500 7.500 0 0 0-10 0l1.300 1.400c1-.9 2.300-1.400 3.700-1.400Zm0 3.600c-.8 0-1.500.3-2 .8L9.500 13l2-2.200c-.5-.5-1.200-.8-2-.8Z"/></svg><span class="bat"></span></span></div><div class="homebar"></div>`;

const PEOPLE = [
  { n: "Maya", dx: 62, dy: -96, r: "Networking · Coffee", d: 0 },
  { n: "Kemi", dx: -54, dy: -78, r: "Networking · Running", d: 1.2 },
  { n: "Tunde", dx: 106, dy: -22, r: "Gym · Networking", d: 2.1 },
  { n: "Sam", dx: -100, dy: 14, r: "Coffee · Study", d: 0.6 },
  { n: "Zoe", dx: 22, dy: 100, r: "Networking · Art", d: 1.7 },
  { n: "Ife", dx: -46, dy: 108, r: "Running · Gym", d: 2.6 },
  { n: "Leo", dx: 120, dy: -138, r: "Networking", d: 0.3 },
  { n: "Nia", dx: -122, dy: -52, r: "Study · Coffee", d: 1.9 },
  { n: "Chris", dx: 88, dy: 116, r: "Gym", d: 1.4 }
].map(p => ({ ...p, x: 196 + p.dx, y: 430 + p.dy }));

const mapSvg = () => `<svg class="mapsvg" viewBox="0 0 393 852" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g transform="scale(1.404 1.42)">
<rect class="m-base" width="280" height="600"/>
<rect class="m-block" x="14" y="150" width="70" height="64" rx="5"/><rect class="m-block" x="100" y="136" width="56" height="48" rx="5"/>
<rect class="m-block" x="172" y="150" width="94" height="52" rx="5"/><rect class="m-block" x="14" y="228" width="40" height="52" rx="5"/>
<rect class="m-block" x="220" y="218" width="46" height="62" rx="5"/><rect class="m-block" x="70" y="330" width="52" height="40" rx="5"/>
<rect class="m-block" x="150" y="340" width="70" height="44" rx="5"/><rect class="m-block" x="14" y="420" width="82" height="54" rx="5"/>
<rect class="m-block" x="120" y="430" width="70" height="46" rx="5"/><rect class="m-block" x="210" y="410" width="56" height="70" rx="5"/>
<rect class="m-block" x="14" y="40" width="70" height="60" rx="5"/><rect class="m-block" x="104" y="30" width="90" height="70" rx="5"/>
<path class="m-park" d="M0 500 Q60 470 110 500 T230 510 L280 500 L280 600 L0 600 Z"/>
<path class="m-water" d="M200 0 Q240 50 280 40 L280 0 Z"/>
<path class="m-road" stroke-width="9" d="M0 120 L280 126"/><path class="m-road" stroke-width="9" d="M0 296 L280 310"/>
<path class="m-road" stroke-width="9" d="M0 408 L280 398"/><path class="m-road" stroke-width="9" d="M92 0 L100 600"/>
<path class="m-road" stroke-width="9" d="M214 0 L206 600"/><path class="m-road" stroke-width="5" d="M0 214 L280 220"/>
<path class="m-road" stroke-width="5" d="M152 120 L158 600"/><path class="m-road" stroke-width="5" d="M0 480 L280 470"/>
</g></svg>`;

const peopleHtml = (list = PEOPLE) =>
  list.map(p => `<button class="av" tabindex="-1" type="button" data-n="${p.n}" aria-label="${p.n}, ${p.r}" style="left:${p.x}px;top:${p.y}px;--dl:${p.d}s">${pic(p.n)}<i class="dot"></i></button>`).join("");

const youHtml = `<div class="pmt-you"><div class="ph">${pic("me")}</div></div>`;
const ringsHtml = `<svg class="rings" viewBox="0 0 393 852" aria-hidden="true"><circle class="f" cx="196" cy="430" r="132"/><circle cx="196" cy="430" r="88"/><circle cx="196" cy="430" r="132"/><circle class="pulse" cx="196" cy="430" r="132"/></svg>`;
const poiHtml = `<span class="poi" style="left:26px;top:296px"><i>${ic("cup", 13, 2.4)}</i>Café Lumen</span><span class="poi t" style="left:20px;top:438px"><i>${ic("dumb", 13, 2.4)}</i>Orbit Fitness</span><span class="poi" style="left:236px;top:560px"><i>${ic("bag", 13, 2.4)}</i>Eastgate Market</span><span class="poi" style="left:168px;top:244px"><i>${ic("cup", 13, 2.4)}</i>Bean &amp; Co</span><span class="poi g" style="left:150px;top:530px"><i>${ic("bag", 13, 2.4)}</i>HomeSense</span><span class="poi" style="left:22px;top:640px"><i>${ic("bag", 13, 2.4)}</i>Fortinos</span><span class="poi t" style="left:252px;top:660px"><i>${ic("dumb", 13, 2.4)}</i>Stride</span>`;
const hudHtml = `<button class="fab p" style="left:14px" type="button" aria-label="Filters">${ic("sliders", 24)}</button><button class="fab g" style="left:70px" type="button" aria-label="Safety centre">${ic("shield", 24)}</button><button class="fab p" style="right:14px" type="button" aria-label="Notifications">${ic("bell", 24)}<span class="badge">2</span></button>`;
const pillHtml = `<div class="pill"><i></i>Networking${ic("pencil", 16, 2.2)}</div>`;
const tabHtml = `<div class="tabbar" aria-hidden="true"><span class="on">${ic("home", 30)}</span>${ic("chat", 30)}${ic("cal", 30)}<span class="me">${pic("me")}</span></div>`;

const mapScene = (o = {}) => `${mapSvg()}${ringsHtml}${poiHtml}${districtHtml()}${o.people === false ? "" : peopleHtml()}${youHtml}${o.hud === false ? "" : hudHtml + pillHtml}${o.tag === false ? "" : '<div class="tag"><i></i>12 people nearby</div>'}${o.nav === false ? "" : tabHtml}`;

const sec = (label, body, foot) => `<div><div class="sc-label">${label}</div><div class="card">${body}</div>${foot ? `<div class="foot">${foot}</div>` : ""}</div>`;
const fmtClock = s => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

const screensA = {
  map: c => ({
    html: `<div class="map">${mapScene({ people: false })}<div class="feed" id="feed" aria-hidden="true"></div></div>`,
    aside: `<strong>Live around you</strong><ul class="pmt-log" id="log" aria-live="polite"></ul><span class="pmt-fine">Illustration of live presence: people arrive, walk out of range and go offline in real time.</span>`,
    mount(el, aside, ctx) {
      const map = el.querySelector(".map");
      const feed = el.querySelector("#feed");
      const log = aside.querySelector("#log");
      const tag = map.querySelector(".tag");
      const CX = 196, CY = 430, R = 132;
      const ORDER = ["Maya", "Kemi", "Tunde", "Sam", "Zoe", "Ife", "Leo", "Nia", "Chris", "Ola", "Dami", "Efe", "Tari", "Bayo", "Rita", "Jon", "Lola", "Femi", "Aisha", "Noah"];
      const REASONS = ["Networking · Coffee", "Networking · Running", "Gym · Networking", "Coffee · Study", "Networking · Art", "Running · Gym", "Networking", "Study · Coffee", "Gym", "Walk · Coffee", "Networking · Study", "Language swap", "Running"];
      const INITIAL = 13;
      const crowd = ORDER.map((n, i) => {
        const el2 = document.createElement("button");
        el2.type = "button";
        el2.tabIndex = -1;
        el2.className = "av walk";
        el2.dataset.n = n;
        el2.setAttribute("aria-label", n);
        el2.style.left = "0px";
        el2.style.top = "0px";
        el2.style.opacity = "0";
        el2.style.pointerEvents = "none";
        el2.innerHTML = `${pic(n)}<i class="dot"></i>`;
        map.insertBefore(el2, map.querySelector(".fab") || null);
        return {
          n, el: el2, r: REASONS[i % REASONS.length], state: i < INITIAL ? "in" : "off",
          ang: i * 2.399 + 0.4, rad: 66 + ((i * 47) % 62), target: 0, walkIn: false,
          ax: 8 + ((i * 7) % 12), ay: 7 + ((i * 5) % 10),
          wx: 0.42 + ((i * 3) % 5) * 0.06, wy: 0.36 + ((i * 2) % 5) * 0.07,
          px: i * 1.7, py: i * 2.3, cx: CX, cy: CY
        };
      });
      crowd.forEach(p => { if (p.state === "in") { p.el.style.opacity = "1"; p.el.style.pointerEvents = ""; } });

      let current = null;
      const byName = n => crowd.find(p => p.n === n);
      const dist = p => Math.round(Math.hypot(p.cx - CX, p.cy - CY) * 1.4 / 10) * 10;
      const boxPos = (box, p) => {
        box.style.left = Math.min(Math.max(p.cx - 112, 12), 157) + "px";
        box.style.top = (p.cy > 250 ? p.cy - 160 : p.cy + 34) + "px";
      };
      const show = btn => {
        const old = map.querySelector(".callout");
        if (old) old.remove();
        crowd.forEach(p => p.el.classList.remove("sel"));
        current = null;
        if (!btn) return;
        const p = byName(btn.dataset.n);
        btn.classList.add("sel");
        const box = document.createElement("div");
        box.className = "callout";
        box.innerHTML = `<strong>${p.n}</strong><span>${p.r}</span><span class="dd">${dist(p)} m away · online now</span><button type="button">Say hi</button>`;
        box.querySelector("button").addEventListener("click", () => c.tour.go("connect"));
        boxPos(box, p);
        map.appendChild(box);
        current = p.n;
      };
      map.addEventListener("click", e => {
        const b = e.target.closest(".av");
        if (b) show(b.dataset.n === current ? null : b);
      });

      const events = [];
      const note = (kind, p) => {
        const text = kind === "arrive" ? `${p.n} is nearby · ${p.r}` : kind === "leave" ? `${p.n} moved out of range` : `${p.n} went offline`;
        const pill = document.createElement("div");
        pill.className = "evt " + kind;
        pill.innerHTML = `<i></i>${text}`;
        feed.appendChild(pill);
        while (feed.children.length > 2) feed.removeChild(feed.firstChild);
        ctx.later(() => { pill.classList.add("bye"); ctx.later(() => pill.remove(), 500); }, 3200);
        events.unshift({ kind, text, at: Date.now() });
        events.length = Math.min(events.length, 6);
        renderLog();
      };
      const renderLog = () => {
        const now = Date.now();
        log.innerHTML = events.map(e => {
          const sec = Math.max(0, Math.round((now - e.at) / 1000));
          return `<li class="${e.kind}"><i></i><span>${e.text}</span><time>${sec < 3 ? "now" : sec + "s"}</time></li>`;
        }).join("") || '<li class="wait"><i></i><span>Watching for activity</span></li>';
      };
      renderLog();

      const blip = p => {
        const b = document.createElement("span");
        b.className = "blip";
        b.style.left = p.cx + "px";
        b.style.top = p.cy + "px";
        map.appendChild(b);
        ctx.later(() => b.remove(), 1300);
      };
      const pick = arr => arr[Math.floor(Math.random() * arr.length)];
      const arrive = () => {
        const p = pick(crowd.filter(x => x.state === "off"));
        if (!p) return;
        p.ang = Math.random() * Math.PI * 2;
        p.rad = R + 4;
        p.target = 66 + Math.random() * 58;
        p.walkIn = true;
        p.state = "in";
        p.el.classList.remove("off", "out", "arrive");
        void p.el.offsetWidth;
        p.el.classList.add("arrive");
        p.el.style.opacity = "1";
        p.el.style.pointerEvents = "";
        p.cx = CX + p.rad * Math.cos(p.ang);
        p.cy = CY + p.rad * Math.sin(p.ang);
        blip(p);
        note("arrive", p);
      };
      const leave = () => {
        const p = pick(crowd.filter(x => x.state === "in" && !x.walkIn));
        if (!p) return;
        p.state = "leaving";
        note("leave", p);
      };
      const drop = () => {
        const p = pick(crowd.filter(x => x.state === "in" && !x.walkIn));
        if (!p) return;
        p.state = "dropping";
        p.el.classList.add("off");
        note("drop", p);
        ctx.later(() => {
          p.state = "off";
          p.el.style.opacity = "0";
          p.el.style.pointerEvents = "none";
          p.el.classList.remove("off");
          if (current === p.n) show(null);
        }, 1500);
      };
      const countIn = () => crowd.filter(p => (p.state === "in" || p.state === "leaving") && p.rad <= R).length;
      const tick = () => {
        const n = countIn();
        const roll = Math.random();
        if (n <= 11) arrive();
        else if (n >= 19) (roll < 0.5 ? leave : drop)();
        else if (roll < 0.46) arrive();
        else if (roll < 0.74) leave();
        else drop();
        ctx.later(tick, 1800 + Math.random() * 1600);
      };
      ctx.later(tick, 1500);
      ctx.later(() => show(byName("Maya").el), 900);

      let last = 0;
      let lastCount = -1;
      let lastLog = 0;
      const frame = s => {
        const dt = Math.min(0.1, Math.max(0, s - last));
        last = s;
        crowd.forEach(p => {
          if (p.state === "off") return;
          if (p.walkIn) {
            p.rad = Math.max(p.target, p.rad - 16 * dt);
            if (p.rad <= p.target) p.walkIn = false;
          }
          if (p.state === "leaving") {
            p.rad += 26 * dt;
            if (p.rad > R) p.el.classList.add("out");
            if (p.rad > R + 52) {
              p.state = "off";
              p.el.style.opacity = "0";
              p.el.style.pointerEvents = "none";
              p.el.classList.remove("out");
              if (current === p.n) show(null);
              return;
            }
          }
          const amp = p.walkIn || p.state === "leaving" ? 0.4 : 1;
          const x = CX + p.rad * Math.cos(p.ang) + amp * p.ax * Math.sin(p.wx * s + p.px);
          const y = CY + p.rad * Math.sin(p.ang) + amp * p.ay * Math.sin(p.wy * s + p.py);
          p.cx = x;
          p.cy = y;
          p.el.style.translate = `${x}px ${y}px`;
        });
        const n = countIn();
        if (n !== lastCount && tag) {
          lastCount = n;
          tag.innerHTML = `<i></i>${n} people nearby`;
          tag.classList.remove("bump");
          void tag.offsetWidth;
          tag.classList.add("bump");
        }
        const box = map.querySelector(".callout");
        if (box && current) {
          const p = byName(current);
          boxPos(box, p);
          const dd = box.querySelector(".dd");
          if (dd) dd.textContent = p.state === "leaving" ? `${dist(p)} m · moving out of range` : p.state === "dropping" ? "Went offline" : `${dist(p)} m away · online now`;
        }
        if (s - lastLog > 1) { lastLog = s; renderLog(); }
      };
      ctx.anim(1e9, t => frame(t * 1e6));
    }
  }),

  connect: c => ({
    html: `<div class="map">${mapScene({ hud: false, tag: false, nav: false })}</div><div class="dim"></div>
<div class="sheet">
<div class="grab"></div>
<div class="pmt-peer"><div class="ph">${pic("Maya")}<i class="on"></i></div><div><b>Maya</b><span>120 m away · online now</span></div></div>
<div><div class="sc-label" style="padding-left:0">You both want</div><div class="row-wrap"><span class="chipx hit">Networking</span><span class="chipx hit">Coffee</span><span class="chipx">Also: Running</span></div></div>
<button class="btn" id="cbtn" type="button">${ic("send", 22)}Send request</button>
<div class="foot" style="text-align:center;padding:0">Every connection starts with a choice. People you block can't see you or message you.</div>
</div>`,
    aside: `<strong>Both of you opt in</strong><span>A request does nothing until Maya accepts it, and people you block can't send one.</span>`,
    mount(el, aside, ctx) {
      const btn = el.querySelector("#cbtn");
      let state = 0;
      const press = () => {
        if (state === 0) {
          state = 1;
          btn.disabled = true;
          btn.innerHTML = `${ic("check", 22)}Request sent`;
          ctx.later(() => {
            state = 2;
            btn.disabled = false;
            btn.className = "btn teal";
            btn.innerHTML = `${ic("check", 22)}Maya accepted. Plan a meet-up`;
          }, 1300);
        } else if (state === 2) {
          ctx.tour.go("plan");
        }
      };
      btn.addEventListener("click", press);
      ctx.later(press, 1800);
    }
  }),

  plan: c => ({
    html: `<div class="navbar"><span class="round">${ic("back", 22)}</span><h4>Plan a meet-up with Maya</h4><span style="width:44px"></span></div>
<div class="scroll">
<div><div class="sc-label">Choose a public place to meet</div>
<button class="venue" type="button" aria-pressed="true" data-v="0"><span class="ico te">${ic("cup", 22)}</span><span class="t"><b>Café Lumen</b><span>Café · 140 m</span></span><span class="chipx ok">Safe zone</span></button>
<button class="venue" type="button" aria-pressed="false" data-v="1"><span class="ico te">${ic("bag", 22)}</span><span class="t"><b>Eastgate Market</b><span>Market · 210 m</span></span><span class="chipx ok">Safe zone</span></button>
<button class="venue bad" type="button" aria-pressed="false" data-v="x"><span class="ico co">${ic("shieldh", 22)}</span><span class="t"><b>Old Rail Yard</b><span>Avoid this area</span></span><span class="chipx bad">Danger zone</span></button>
<div class="foot" id="vnote">Verified by ProxiMeet. Both of you see the same place.</div></div>
<div><div class="sc-label">How long</div><div class="seg" id="len"><button type="button" aria-pressed="false">30 min</button><button type="button" aria-pressed="true">1 hr</button><button type="button" aria-pressed="false">90 min</button><button type="button" aria-pressed="false">2 hr</button></div></div>
<div><div class="sc-label">Note (optional)</div><div class="field" id="note"></div></div>
<button class="btn" id="send" type="button">Send proposal</button>
</div>`,
    aside: `<strong>Meet-ups happen in public places</strong><span>Safe zones are verified by ProxiMeet and danger zones are flagged so you steer clear. Maya confirms the proposal before the meet is on.</span>`,
    mount(el, aside, ctx) {
      const venues = [...el.querySelectorAll(".venue")];
      const note = el.querySelector("#note");
      const vnote = el.querySelector("#vnote");
      venues.forEach(v => v.addEventListener("click", () => {
        if (v.dataset.v === "x") {
          vnote.textContent = "In a danger zone. Avoid meeting here.";
          vnote.style.color = "var(--a-danger)";
          return;
        }
        vnote.textContent = "Verified by ProxiMeet. Both of you see the same place.";
        vnote.style.color = "";
        venues.forEach(x => x.setAttribute("aria-pressed", String(x === v)));
      }));
      const seg = el.querySelector("#len");
      seg.addEventListener("click", e => {
        const b = e.target.closest("button");
        if (!b) return;
        seg.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
      });
      const text = "I'll be in a red jacket";
      let n = 0;
      note.innerHTML = '<span class="caret"></span>';
      const type = () => {
        n++;
        note.innerHTML = text.slice(0, n) + '<span class="caret"></span>';
        if (n < text.length) ctx.later(type, 70);
      };
      ctx.later(type, 800);
      const send = el.querySelector("#send");
      send.addEventListener("click", () => {
        send.className = "btn teal";
        send.disabled = true;
        send.innerHTML = `${ic("check", 22)}Proposal sent`;
        ctx.toast(`<span class="appic">${ic("cal", 20)}</span><span><b>Waiting for Maya</b>Once she confirms, the meet is on.</span>`);
      });
      ctx.later(() => { if (!send.disabled) send.click(); }, 5200);
    }
  }),

  track: c => ({
    html: `<div class="map" id="tm">${mapSvg()}
<svg class="mapsvg" viewBox="0 0 393 852" aria-hidden="true"><path id="p1" d="M70 590 C92 520 150 440 192 392" fill="none" stroke="#9b59b6" stroke-width="5" stroke-dasharray="1 11" stroke-linecap="round" opacity="0.85"/><path id="p2" d="M322 190 C308 250 262 318 212 366" fill="none" stroke="#ff6b6b" stroke-width="5" stroke-dasharray="1 11" stroke-linecap="round" opacity="0.85"/></svg>
<span class="mk pn" style="left:202px;top:384px">${ic("cup", 20, 2.4)}</span>
<span class="mk me" id="m1">${pic("me")}</span><span class="mk" id="m2">${pic("Maya")}</span>
<div class="status"><div><b id="st">Meeting Maya</b><span id="ds">Maya is 320 m away</span></div><span class="ico" style="background:#2faa50;color:#fff">${ic("shield", 22)}</span></div>
<div class="bottomcard"><div style="display:flex;gap:13px;align-items:center"><span class="ico te">${ic("timer", 22)}</span><div class="t" style="flex:1"><b style="font-size:17px;font-weight:600">Safe Meet is ready</b><div style="font-size:15px;color:var(--a-muted)" id="sub">Starts when you find each other</div></div></div><button class="btn ghost" type="button">Suggest 60 min</button></div>
</div>`,
    aside: `<strong>Live only with both yes's</strong><span>Tracking only starts once both of you agree, and it ends when the meet does.</span>`,
    mount(el, aside, ctx) {
      const p1 = el.querySelector("#p1");
      const p2 = el.querySelector("#p2");
      const L1 = p1.getTotalLength();
      const L2 = p2.getTotalLength();
      const m1 = el.querySelector("#m1");
      const m2 = el.querySelector("#m2");
      const st = el.querySelector("#st");
      const ds = el.querySelector("#ds");
      const sub = el.querySelector("#sub");
      const place = (m, p, L, e) => {
        const pt = p.getPointAtLength(L * e);
        m.style.left = pt.x + "px";
        m.style.top = pt.y + "px";
      };
      const draw = t => {
        const e = 1 - Math.pow(1 - t, 2);
        place(m1, p1, L1, e);
        place(m2, p2, L2, e);
        const rem = Math.round(((1 - e) * (L1 + L2)) * 0.7 / 10) * 10;
        if (t >= 1) {
          st.textContent = "You're with Maya";
          ds.textContent = "You've arrived";
          sub.textContent = "Tap I've found them to start the timer";
        } else {
          st.textContent = "Meeting Maya";
          ds.textContent = `Maya is ${rem} m away`;
          sub.textContent = "Starts when you find each other";
        }
      };
      draw(0);
      ctx.anim(6500, draw, { loop: true, hold: 2200 });
    }
  }),

  spot: c => ({
    night: true,
    html: `<div class="nightwrap"><span class="closebtn">${ic("x", 20)}</span><span class="distance" id="sd">38 m away</span>
<div style="height:36px"></div>
<h4>Hold your phone up</h4>
<p>Maya's screen is flashing this same colour. Both phones show the same colour. When you see it on their screen, tap I've found them.</p>
<div class="orb" style="--orb:#e0922f"><b></b></div>
<div class="words"><small>Say these to each other</small><b>maple · lantern</b></div>
<div class="nightbtns"><button class="btn night" id="buzz" type="button">Buzz Maya</button><button class="btn teal" id="found" type="button"><span class="two">I've found them<small>Starts your Safe Meet timer</small></span></button></div></div>`,
    aside: `<strong>Know it's really them</strong><span>Both phones show the same colour and you each say the same two words. If they don't match, it isn't them.</span>`,
    mount(el, aside, ctx) {
      const sd = el.querySelector("#sd");
      ctx.anim(7000, t => { sd.textContent = `${Math.max(2, Math.round(38 * (1 - t) + 2))} m away`; }, { loop: true, hold: 1500 });
      const buzz = el.querySelector("#buzz");
      buzz.addEventListener("click", () => {
        buzz.textContent = "Buzzed Maya";
        buzz.disabled = true;
        ctx.later(() => { buzz.textContent = "Buzz Maya"; buzz.disabled = false; }, 2500);
      });
      el.querySelector("#found").addEventListener("click", () => {
        ctx.toast(`<span class="appic">${ic("timer", 20)}</span><span><b>Safe Meet timer started</b>1 hr. Someone always has your back.</span>`);
      });
    }
  })
};

const nudgeDelay = [["15 min", 15], ["30 min", 30], ["1 hr", 60], ["2 hr", 120]];
const sheetBehind = `<div class="map">${mapScene({ hud: false, tag: false, nav: false, people: false })}</div><div class="dim"></div>`;

const screensB = {
  centre: c => ({
    html: `${sheetBehind}
<div style="position:absolute;left:0;right:0;top:48px;bottom:0;background:var(--a-bg);border-radius:38px 38px 0 0;z-index:12;overflow:hidden">
<div class="navbar" style="top:0;height:64px;padding:0 20px"><span style="width:76px"></span><h4>Safety centre</h4><span class="done">Done</span></div>
<div class="scroll" id="sc" style="inset:64px 0 0">
<div class="safe-card"><div class="top"><span class="ico">${ic("shieldh", 28)}</span><div><h4>Safe Meet</h4><span>Someone always has your back</span></div></div>
<div class="li"><span class="ico">${ic("timer", 16)}</span>Agree how long your meet will last.</div>
<div class="li"><span class="ico">${ic("lock", 16)}</span>When time's up, check in with your passcode.</div>
<div class="li"><span class="ico">${ic("send", 16)}</span>Miss it, and your SOS contacts get a calm nudge after the delay you choose.</div></div>
${sec("SOS contacts", `<button class="row" type="button"><span class="ico pu" style="font-weight:700;font-size:20px">J</span><span class="t"><b>Jamie Carter</b><span>jamie.carter@example.com</span></span>${ic("chev", 20)}</button><button class="row" type="button"><span class="ico sol">${ic("plus", 22)}</span><span class="t"><b class="lnk">Add another contact</b></span></button>`, "If you press SOS or enter your duress PIN, we email these people your name, who you were meeting and a live location link. We only email them if you miss a check-in or press SOS.")}
${sec("Check-in passcode", `<div class="row"><span class="ico te">${ic("lock", 22)}</span><span class="t"><b>Passcode is set</b><span>You're ready to check in.</span></span></div>`, "You'll enter this when your meet's timer ends so we know you're OK. It's the passcode you set up for your Proximeet account.")}
${sec("If they miss a check-in", `<div class="row" style="flex-direction:column;align-items:stretch;gap:12px"><div class="t"><b>Nudge my SOS contacts after</b></div><div class="seg" id="dl">${nudgeDelay.map(([l, m]) => `<button type="button" aria-pressed="${m === 30}">${l}</button>`).join("")}</div></div>`)}
${sec("Before you meet", `<div class="row"><span class="ico am">${ic("bolt", 22)}</span><span class="t"><b>Safety reminder before meets</b></span><button class="tog" id="rem" role="switch" aria-checked="true" aria-label="Safety reminder before meets" type="button"></button></div>`)}
${sec("Duress PIN", `<div class="row"><span class="ico te">${ic("shieldh", 22)}</span><span class="t"><b>Duress PIN is on</b><span>Only you know it exists.</span></span><span class="done" style="background:var(--a-brand);color:#fff;font-size:16px;padding:9px 16px">Change</span></div><div class="row"><span class="t"><b style="color:var(--a-coral);font-weight:500">Turn off duress PIN</b></span></div>`, "If someone ever forces you to check in, enter this instead.")}
${sec("Safety features", `<div class="row"><span class="ico te">${ic("home2", 22)}</span><span class="t"><b>My safe places</b><span>Get a buzz if you leave somewhere you feel safe</span></span>${ic("chev", 20)}</div><div class="row"><span class="ico pu">${ic("loc", 22)}</span><span class="t"><b>Live location sharing</b><span>Who can see where you are during a live meet-up</span></span>${ic("chev", 20)}</div>`)}
${sec("Privacy", `<div class="row"><span class="ico pu">${ic("eyeoff", 22)}</span><span class="t"><b>Hidden places</b><span>Stay offline automatically</span></span>${ic("chev", 20)}</div><div class="row"><span class="ico co">${ic("ban", 22)}</span><span class="t"><b>Blocked people</b><span>They can't see you or message you</span></span>${ic("chev", 20)}</div>`)}
</div></div>`,
    aside: `<strong>Scroll it, flip the switches</strong><span>This is the real layout of the Safety centre. The delay and the reminder toggle work here too.</span>`,
    mount(el, aside, ctx) {
      const sc = el.querySelector("#sc");
      const dl = el.querySelector("#dl");
      dl.addEventListener("click", e => {
        const b = e.target.closest("button");
        if (b) dl.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
      });
      const rem = el.querySelector("#rem");
      rem.addEventListener("click", () => rem.setAttribute("aria-checked", String(rem.getAttribute("aria-checked") !== "true")));
      let touched = false;
      sc.addEventListener("pointerdown", () => { touched = true; });
      sc.addEventListener("wheel", () => { touched = true; }, { passive: true });
      if (!reduce) {
        ctx.anim(14000, t => {
          if (touched) return;
          const m = sc.scrollHeight - sc.clientHeight;
          const k = t < 0.5 ? t * 2 : (1 - t) * 2;
          sc.scrollTop = m * (k * k * (3 - 2 * k));
        }, { loop: true });
      }
    }
  }),

  reminder: c => ({
    html: `${sheetBehind}
<div class="sheet"><div class="grab"></div>
<div style="display:flex;gap:14px;align-items:center"><span class="ico am" style="width:54px;height:54px">${ic("bolt", 26)}</span><div><b style="font-size:22px;font-weight:700;display:block">Before you meet</b><span style="color:var(--a-muted);font-size:15px">A few things that keep every meet-up safe.</span></div></div>
<div class="card"><div class="row"><span class="ico te">${ic("bag", 20)}</span><span class="t"><b>Meet somewhere public</b><span>Green spots on the live map are public places near you both.</span></span></div><div class="row"><span class="ico pu">${ic("send", 20)}</span><span class="t"><b>Tell someone you trust</b><span>Let a friend know where you're going and who you're meeting.</span></span></div><div class="row"><span class="ico te">${ic("timer", 20)}</span><span class="t"><b>We'll check in on you</b><span>When time's up, your passcode confirms you're OK. Your duress PIN silently alerts your SOS contacts.</span></span></div><div class="row"><span class="ico co">${ic("alert", 20)}</span><span class="t"><b>In danger?</b><span>Call your local emergency number straight away.</span></span></div></div>
<button class="btn" type="button">Got it</button><div class="foot" style="text-align:center;padding:0">Don't show this again</div></div>`,
    aside: `<strong>A short reminder, every meet</strong><span>It appears when a meet-up starts. You can turn it off in the Safety centre, and it warns you if you have no SOS contact yet.</span>`
  }),

  checkin: c => ({
    night: true,
    html: `<div class="nightwrap" id="ci"></div>`,
    aside: `<strong>Try it</strong><span>Check in with your passcode, then with your duress PIN. The phone looks identical both times.</span><div class="pmt-tryrow"><button class="pmt-tbtn" id="t1" type="button">Enter my passcode</button><button class="pmt-tbtn" id="t2" type="button">Enter my duress PIN</button></div><div id="who"></div>`,
    mount(el, aside, ctx) {
      const root = el.querySelector("#ci");
      const who = aside.querySelector("#who");
      let secs = 125;
      let phase = "ask";
      let busy = false;
      const ask = () => {
        phase = "ask";
        root.innerHTML = `<span class="ico co" style="background:rgba(255,107,107,0.22);color:#ff8a8a;width:60px;height:60px">${ic("timer", 30)}</span>
<h4>Time's up.<br>Are you OK?</h4><p>Your meet with Maya has reached its time. Extend it or end it. Either way, check in with your passcode.</p>
<div class="pmt-ring"><svg viewBox="0 0 210 210"><circle class="c" cx="105" cy="105" r="94"/><circle class="p" id="arc" cx="105" cy="105" r="94" stroke-dasharray="590.6" stroke-dashoffset="${590.6 * (1 - secs / 125)}"/></svg><div><b id="clk">${fmtClock(secs)}</b><span>to check in</span></div></div>
<div class="nightbtns"><button class="btn teal" id="safe" type="button">${ic("shield", 22)}I'm safe</button>
<div class="seg" style="background:rgba(255,255,255,0.13)"><button type="button" style="color:#fff">+15 min</button><button type="button" style="color:#fff">+30 min</button><button type="button" style="color:#fff">+60 min</button></div>
<div style="font-size:14px;opacity:0.8">You'll confirm with your passcode. <span style="text-decoration:underline">Not OK?</span></div></div>`;
        root.querySelector("#safe").addEventListener("click", () => enter(false));
      };
      const pad = () => {
        phase = "pin";
        root.innerHTML = `<div style="height:24px"></div><h4>Enter your passcode</h4><p>4 digits, so we know you're OK.</p><div class="dots" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
<div class="pad" aria-hidden="true">${[1, 2, 3, 4, 5, 6, 7, 8, 9, "", 0, ""].map(n => `<span data-k="${n}" style="${n === "" ? "background:none" : ""}">${n}</span>`).join("")}</div>`;
      };
      const done = () => {
        phase = "done";
        root.innerHTML = `<span class="okmark">${ic("check", 56, 3)}</span><h4 style="margin-top:14px">You're checked in</h4><p>Thanks for letting us know. Get home safe.</p>`;
      };
      const enter = duress => {
        if (busy || phase !== "ask") return;
        busy = true;
        ctx.later(() => {
          pad();
          const dots = [...root.querySelectorAll(".dots i")];
          const keys = duress ? [4, 8, 1, 6] : [2, 5, 9, 0];
          keys.forEach((k, i) => ctx.later(() => {
            dots[i].classList.add("f");
            const key = root.querySelector(`.pad [data-k="${k}"]`);
            if (key) { key.classList.add("hit"); ctx.later(() => key.classList.remove("hit"), 140); }
          }, 450 + i * 380));
          ctx.later(() => {
            done();
            who.innerHTML = duress
              ? `<div class="pmt-mail"><span class="sub">Ada may need help</span><span>Ada entered a duress PIN while meeting Maya.</span><span class="lk">Live location link</span></div><span>Jamie gets this email straight away. Your screen showed nothing different.</span>`
              : `<span>Nothing is sent. Jamie hears nothing, because the meet ended safely.</span>`;
            busy = false;
            ctx.later(ask, 4500);
          }, 450 + 4 * 380 + 350);
        }, 350);
      };
      ask();
      const countdown = () => {
        if (phase === "ask") {
          secs = Math.max(0, secs - 1);
          const clk = root.querySelector("#clk");
          const arc = root.querySelector("#arc");
          if (clk) clk.textContent = fmtClock(secs);
          if (arc) arc.setAttribute("stroke-dashoffset", String(590.6 * (1 - secs / 125)));
        }
        ctx.later(countdown, 1000);
      };
      ctx.later(countdown, 1000);
      aside.querySelector("#t1").addEventListener("click", () => enter(false));
      aside.querySelector("#t2").addEventListener("click", () => enter(true));
    }
  }),

  live: c => ({
    html: `<div class="map" id="lm">${mapSvg()}
<svg class="mapsvg" viewBox="0 0 393 852" aria-hidden="true"><path id="lpath" d="M110 600 C130 520 170 430 214 340" fill="none" stroke="#00a99d" stroke-width="5" stroke-linecap="round" opacity="0.55"/></svg>
<span class="mk me" id="lme" style="left:110px;top:600px">${pic("me")}</span>
<div class="status"><div><b>Sharing live location</b><span>With Jamie · until your meet ends</span></div><span class="ico te">${ic("loc", 22)}</span></div>
<div class="bottomcard"><div class="sc-label" style="padding:0">Who can see where you are during a live meet-up</div>
<div class="row" style="padding:4px 0;min-height:0"><span class="ico pu" style="font-weight:700;font-size:20px">J</span><span class="t"><b>Jamie Carter</b><span>SOS contact</span></span><button class="tog" role="switch" aria-checked="true" aria-label="Share with Jamie" type="button"></button></div>
<div class="foot" style="padding:0">Only during a meet. It stops the moment you check in.</div></div></div>`,
    aside: `<strong>What Jamie receives</strong><div class="pmt-mail"><span class="sub">Ada's live location</span><span>Ada is meeting Maya at Café Lumen.</span><span class="lk">Open live location link</span></div><span>You choose who can see it. It ends when your meet does.</span>`,
    mount(el, aside, ctx) {
      el.querySelector(".tog").addEventListener("click", e => e.currentTarget.setAttribute("aria-checked", String(e.currentTarget.getAttribute("aria-checked") !== "true")));
      const m = el.querySelector("#lme");
      const path = el.querySelector("#lpath");
      const L = path.getTotalLength();
      ctx.anim(7000, t => {
        const pt = path.getPointAtLength(L * t);
        m.style.left = pt.x + "px";
        m.style.top = pt.y + "px";
      }, { loop: true, hold: 800 });
    }
  }),

  places: c => ({
    html: `<div class="map" id="pm">${mapSvg()}
<span class="geo" style="left:30px;top:520px;width:170px;height:170px">Home</span>
<span class="geo" style="left:230px;top:270px;width:130px;height:130px">Gym</span>
<span class="mk me" id="pme" style="left:115px;top:605px">${pic("me")}</span>
<div class="status"><div><b>My safe places</b><span>Only you can see these</span></div><span class="ico te">${ic("home2", 22)}</span></div>
<div class="bottomcard" style="gap:4px"><div class="row" style="padding:6px 0;min-height:0"><span class="ico te">${ic("home2", 20)}</span><span class="t"><b>Home</b><span>Buzz me if I leave</span></span><button class="tog" role="switch" aria-checked="true" aria-label="Buzz me if I leave Home" type="button"></button></div><div class="row" style="padding:6px 0;min-height:0"><span class="ico te">${ic("dumb", 20)}</span><span class="t"><b>Gym</b><span>Buzz me if I leave</span></span><button class="tog" role="switch" aria-checked="false" aria-label="Buzz me if I leave Gym" type="button"></button></div></div></div>`,
    aside: `<strong>A quiet check on yourself</strong><span>Get a buzz if you leave somewhere you feel safe. Only you can see your places, and nobody else is told.</span>`,
    mount(el, aside, ctx) {
      el.querySelectorAll(".tog").forEach(t => t.addEventListener("click", () => t.setAttribute("aria-checked", String(t.getAttribute("aria-checked") !== "true"))));
      const me = el.querySelector("#pme");
      let shown = false;
      ctx.anim(8000, t => {
        const e = Math.min(1, t * 1.25);
        me.style.left = 115 + e * 140 + "px";
        me.style.top = 605 - e * 130 + "px";
        if (e > 0.62 && !shown) {
          shown = true;
          ctx.toast(`<span class="appic">${ic("home2", 20)}</span><span><b>You left Home</b>Everything OK? Tap to open ProxiMeet.</span>`);
        }
        if (t < 0.02 && shown) { shown = false; const old = el.querySelector(".toast"); if (old) old.remove(); }
      }, { loop: true, hold: 1500 });
    }
  }),

  hidden: c => ({
    html: `<div class="navbar"><span class="round">${ic("back", 22)}</span><h4>Hidden places</h4><span style="width:44px"></span></div>
<div class="scroll">
<div class="seg" id="vw"><button type="button" aria-pressed="true">You see</button><button type="button" aria-pressed="false">Others see</button></div>
<div class="card" style="height:300px;position:relative;flex:none" id="hm">${mapSvg()}
<span class="geo hidden" style="left:90px;top:80px;width:150px;height:150px">${ic("eyeoff", 28)}</span>
<span class="mk me" id="hme" style="left:165px;top:155px">${pic("me")}</span>
<button class="av" tabindex="-1" type="button" style="left:300px;top:70px" aria-label="Maya">${pic("Maya")}<i class="dot"></i></button>
<button class="av" tabindex="-1" type="button" style="left:56px;top:250px" aria-label="Kemi">${pic("Kemi")}<i class="dot"></i></button>
<button class="av" tabindex="-1" type="button" style="left:286px;top:236px" aria-label="Tunde">${pic("Tunde")}<i class="dot"></i></button></div>
<div class="card"><div class="row"><span class="ico pu">${ic("home2", 22)}</span><span class="t"><b>Home</b><span>Stay offline automatically</span></span><span class="chipx hit">Offline here</span></div><div class="row"><span class="ico pu">${ic("bag", 22)}</span><span class="t"><b>Office</b><span>Stay offline automatically</span></span><span class="chipx hit">Offline here</span></div></div>
<div class="foot" id="hnote" style="margin-top:-8px">You can still see everyone around you while you're hidden.</div></div>`,
    aside: `<strong>Offline at the places you choose</strong><span>Save home or the office and ProxiMeet takes you off the map there, automatically. Flip the switch above to see both sides.</span>`,
    mount(el, aside, ctx) {
      const vw = el.querySelector("#vw");
      const me = el.querySelector("#hme");
      const geo = el.querySelector(".geo");
      const note = el.querySelector("#hnote");
      const set = others => {
        vw.querySelectorAll("button").forEach((b, i) => b.setAttribute("aria-pressed", String((i === 1) === others)));
        me.style.display = others ? "none" : "";
        geo.style.opacity = others ? "0" : "1";
        note.textContent = others ? "Others can't see you here. Your spot looks empty to them." : "You can still see everyone around you while you're hidden.";
      };
      vw.addEventListener("click", e => {
        const b = e.target.closest("button");
        if (b) set(b === vw.querySelectorAll("button")[1]);
      });
      let others = false;
      const tick = () => { others = !others; set(others); ctx.later(tick, 3400); };
      ctx.later(tick, 2600);
    }
  })
};

const DUR = { map: 14000, connect: 8000, plan: 10000, track: 9500, spot: 9000, centre: 14000, reminder: 7000, checkin: 14000, live: 8000, places: 9500, hidden: 9000 };

function mount(root, screens) {
  const phone = root.querySelector(".pmt-phone");
  const viewport = root.querySelector(".pmt-viewport");
  const screen = root.querySelector(".pmt-screen");
  const aside = root.querySelector(".pmt-aside");
  const playBtn = root.querySelector(".pmt-play");
  const modeBtn = root.querySelector(".pmt-mode");
  const items = [...root.querySelectorAll("[data-pmt-step]")];
  const steps = items.map(it => ({ screen: it.dataset.pmtStep, dur: DUR[it.dataset.pmtStep] || 8000 }));
  let idx = 0;
  let cleanups = [];
  let auto = !reduce;
  let visible = false;
  let suspended = false;
  let advance = null;

  const fit = () => {
    const w = viewport.getBoundingClientRect().width;
    if (w) phone.style.setProperty("--s", String(w / 393));
  };
  fit();
  if ("ResizeObserver" in window) new ResizeObserver(fit).observe(viewport);
  else window.addEventListener("resize", fit);

  items.forEach((it, i) => {
    const prog = document.createElement("span");
    prog.className = "pmt-prog";
    prog.setAttribute("aria-hidden", "true");
    it.appendChild(prog);
    it.addEventListener("click", () => {
      setAuto(false);
      go(i);
      const r = phone.getBoundingClientRect();
      const seen = Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 0);
      if (seen < r.height * 0.5) phone.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
    });
  });

  const toast = html => {
    const old = screen.querySelector(".toast");
    if (old) old.remove();
    const t = document.createElement("div");
    t.className = "toast";
    t.setAttribute("role", "status");
    t.innerHTML = html;
    screen.appendChild(t);
    return t;
  };

  const ctx = () => ({
    tour: { go: key => go(typeof key === "number" ? key : Math.max(0, steps.findIndex(s => s.screen === key))) },
    toast,
    later(fn, ms) { const t = setTimeout(fn, ms); cleanups.push(() => clearTimeout(t)); return t; },
    anim(dur, fn, opt = {}) {
      let raf; let start = null; let stopped = false;
      const tick = ts => {
        if (stopped) return;
        if (start === null) start = ts;
        const t = (ts - start) / dur;
        if (t >= 1) {
          fn(1);
          if (opt.loop) { start = ts + (opt.hold || 0); raf = requestAnimationFrame(tick); }
          return;
        }
        fn(Math.max(0, t));
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
      cleanups.push(() => { stopped = true; cancelAnimationFrame(raf); });
    }
  });

  const stopAll = () => {
    cleanups.forEach(fn => fn());
    cleanups = [];
    if (advance) { clearTimeout(advance); advance = null; }
  };

  const schedule = () => {
    if (advance) { clearTimeout(advance); advance = null; }
    const on = auto && visible && !suspended;
    items.forEach(it => it.classList.remove("pmt-auto"));
    if (playBtn) playBtn.textContent = auto ? "Pause tour" : "Play tour";
    if (!on) return;
    const cur = items[idx];
    cur.style.setProperty("--dur", steps[idx].dur + "ms");
    void cur.offsetWidth;
    cur.classList.add("pmt-auto");
    advance = setTimeout(() => go((idx + 1) % steps.length), steps[idx].dur);
  };

  const go = i => {
    cleanups.forEach(fn => fn());
    cleanups = [];
    idx = i;
    items.forEach((it, k) => {
      const hit = it.querySelector("button");
      it.classList.toggle("is-active", k === i);
      if (hit) { if (k === i) hit.setAttribute("aria-current", "step"); else hit.removeAttribute("aria-current"); }
    });
    const c = ctx();
    const def = screens[steps[i].screen](c);
    screen.className = "pmt-screen" + (def.night ? " night" : "");
    screen.innerHTML = statusBar() + `<div class="view">${def.html}</div>`;
    aside.innerHTML = def.aside || "";
    aside.hidden = !def.aside;
    if (def.mount) {
      const stop = def.mount(screen, aside, c);
      if (typeof stop === "function") cleanups.push(stop);
    }
    schedule();
  };

  const setAuto = v => { auto = v; schedule(); };

  if (playBtn) playBtn.addEventListener("click", () => setAuto(!auto));
  if (modeBtn) modeBtn.addEventListener("click", () => {
    const dark = phone.dataset.app !== "dark";
    phone.dataset.app = dark ? "dark" : "light";
    modeBtn.setAttribute("aria-pressed", String(dark));
  });
  phone.addEventListener("pointerdown", () => { if (auto) setAuto(false); });

  root.classList.add("pmt-ready");
  go(0);

  const onVisible = v => {
    visible = v;
    if (!v && !suspended) {
      suspended = true;
      stopAll();
      items.forEach(it => it.classList.remove("pmt-auto"));
      phone.classList.add("pmt-paused");
    } else if (v && suspended) {
      suspended = false;
      phone.classList.remove("pmt-paused");
      go(idx);
    } else {
      schedule();
    }
  };
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(es => onVisible(es[0].isIntersecting), { threshold: 0.2 }).observe(phone);
  } else {
    onVisible(true);
  }

  window.addEventListener("pmt-city", () => { if (!suspended) go(idx); });
}

function mountCityPicker(el) {
  const txt = document.createElement("span");
  const sel = document.createElement("select");
  sel.setAttribute("aria-label", "Choose a city for the map preview");
  el.append(txt, sel);
  const cities = Object.keys(CITY_DB);
  const refresh = () => {
    const c = cityNow();
    txt.innerHTML = c ? `Map places shown for <b>${c}</b>${LOC.pick ? "" : ", guessed from your device's time zone"}. Nothing is sent anywhere.` : "Showing generic map places. Nothing is sent anywhere.";
    sel.innerHTML = `<option value="">${LOC.auto ? "Auto: " + LOC.auto : "Auto"}</option>` + cities.map(n => `<option value="${n}">${n}</option>`).join("") + `<option value="generic">Somewhere else</option>`;
    sel.value = LOC.pick;
  };
  sel.addEventListener("change", () => {
    LOC.pick = sel.value;
    try { localStorage.setItem("pm-city", LOC.pick); } catch (e) {}
    refresh();
    window.dispatchEvent(new Event("pmt-city"));
  });
  refresh();
}

const SETS = { app: screensA, safety: screensB };
document.querySelectorAll("[data-pmt]").forEach(root => {
  const set = SETS[root.dataset.pmt];
  if (set && root.querySelector(".pmt-screen")) mount(root, set);
});
document.querySelectorAll("[data-pmt-loc]").forEach(mountCityPicker);
})();
