import React, { useState, useRef, useEffect, useLayoutEffect } from "react";

/* =================================================================== */

const CIRCLES = [
  { id: "faves", label: "My favourites", count: 18, on: true, tone: "#CFC5B6" },
  { id: "paris", label: "Paris stylists", count: 34, on: true, tone: "#C6CACD" },
  { id: "beauty", label: "Beauty", count: 57, on: true, tone: "#D8CFC6" },
  { id: "menswear", label: "Menswear obsessives", count: 68, on: true, tone: "#C4C8C4" },
  { id: "interiors", label: "Interiors people", count: 41, on: false, tone: "#D3CEC4" },
  { id: "vintage", label: "Vintage sellers", count: 29, on: false, tone: "#C9C4BA" },
  { id: "hotels", label: "Hotels + travel", count: 23, on: false, tone: "#CBD0CE" },
  { id: "kitchen", label: "Food + kitchen", count: 16, on: false, tone: "#D0C9BE" },
  { id: "nyc", label: "NYC downtown", count: 45, on: false, tone: "#C2C7C9" },
  { id: "discover", label: "Beyond your circle", count: 70, on: false, tone: "#D8D2C6", hint: "People your circle follows" },
];

const PEOPLE = [
  { handle: "marguerite", tone: "#CFC5B6" },
  { handle: "kenji.w", tone: "#C6CACD" },
  { handle: "soph", tone: "#D3CEC4" },
  { handle: "andres", tone: "#C9C4BA" },
  { handle: "ivy.k", tone: "#D8D2C6" },
  { handle: "tomas", tone: "#C4C8C4" },
  { handle: "noor", tone: "#D0C9BE" },
  { handle: "elias", tone: "#C2C7C9" },
];

const NOTES = ["Worn 4x this month", "Saved to “Work”", "Top pick", "New this week", "Most-clicked", "Worn daily", "Saved to “Summer”", "Best value", "Restocked", "Worn 2x this month"];
const SIZES = ["44", "46", "48", "50", "52"];

/* =================================================================== */

const CATS = {
  pants: {
    title: "White pants",
    forms: ["Wide-leg trouser", "Pleated chino", "Carpenter pant", "Linen drawstring", "Cropped twill", "Tailored trouser", "Utility pant", "Straight jean", "Flat-front chino", "Pinstripe trouser", "Cargo pant", "Drawcord trouser"],
    brands: ["Studio Nicholson", "Drake's", "Auralee", "Toteme", "Agolde", "The Row", "Arpenteur", "Officine Générale", "Kardo", "Séfr", "Lemaire", "Our Legacy", "Margaret Howell", "Camiel Fortgens"],
    tones: ["#E6E3DC", "#E1DED6", "#E4E1DA", "#DEDBD3", "#E8E5DE", "#DAD7CF", "#E3E0D8", "#DCD9D1"],
    range: [95, 620],
  },
  jacket: {
    title: "Leather jacket",
    forms: ["Café racer", "Suede bomber", "Cropped moto", "Shearling flight", "Lambskin shirt", "Rider, black", "Trucker", "Blouson", "A-2 flight", "Double rider", "Overshirt", "Chore jacket"],
    brands: ["Schott", "Valstar", "Acne Studios", "Chapal", "Séfr", "Lewis Leathers", "Aero", "The Real McCoy's", "Stoffa", "Berluti", "Loewe", "Margaret Howell"],
    tones: ["#C3BDB3", "#CFC5B6", "#C7C2B8", "#CAC4BA", "#BFB9AF", "#C9C3B9", "#B9B3A9", "#CCC6BC"],
    range: [420, 2400],
  },
  bag: {
    title: "Everyday bag",
    forms: ["Canvas tote", "Leather shoulder", "Nylon sling", "Top-handle", "Woven market", "Waxed backpack", "Weekender", "Bucket bag", "Messenger", "Camera bag", "Folio", "Duffel"],
    brands: ["Postalco", "Lemaire", "Porter-Yoshida", "Savette", "Dragon Diffusion", "Filson", "Bellroy", "Ally Capellino", "Mismo", "Hender Scheme", "Toteme", "Cuyana"],
    tones: ["#D4D0C7", "#CBC6BC", "#C8CCCE", "#D2CDC3", "#D7D1C4", "#CDC7BB", "#C6C0B6", "#D0CAC0"],
    range: [110, 1900],
  },
  shoes: {
    title: "White sneakers",
    forms: ["Achilles low", "GAT trainer", "Court classic", "Canvas low", "Leather runner", "Suede trainer", "Tennis shoe", "Slip-on", "Low-top", "Retro runner", "Plimsoll", "Court mid"],
    brands: ["Common Projects", "Novesta", "Adidas", "Zespà", "Hoka", "Reproduction of Found", "Veja", "Autry", "Diemme", "Salomon", "Asics", "Doek"],
    tones: ["#E6E3DC", "#E1DED6", "#E4E1DA", "#DFDCD4", "#E3E0D8", "#DDDAD2", "#E7E4DD", "#DBD8D0"],
    range: [85, 480],
  },
  loafers: {
    title: "Slip-on loafers",
    forms: ["Slip-on loafer", "Penny loafer", "Piped loafer", "Square-toe mule", "Leather slipper", "Woven loafer", "Tassel loafer", "Backless loafer", "Suede loafer", "Lug-sole loafer", "Padded mule", "Croc-embossed loafer"],
    brands: ["Lemaire", "The Row", "Hereu", "Le Monde Béryl", "Martiniano", "Bottega Veneta", "Alden", "Paraboot", "Toteme", "Sagan", "Baudoin & Lange", "Marsèll"],
    tones: ["#C0BAB0", "#CFC5B6", "#B9B3A9", "#C7C2B8", "#D2CDC3", "#BFB9AF", "#CAC4BA", "#C4BEB4"],
    range: [280, 1150],
  },
  knit: {
    title: "Knitwear",
    forms: ["Merino crew", "Fine-gauge knit", "Roll-neck", "Cardigan", "Cable crew", "Mock-neck", "Shetland crew", "Zip-neck", "Vest", "Mohair crew", "Polo knit", "Cashmere crew"],
    brands: ["Colhay's", "Auralee", "Asket", "Andersen-Andersen", "Jamieson's", "Inis Meáin", "Sunspel", "Beams Plus", "The Elder Statesman", "Corridor"],
    tones: ["#CDCFD2", "#C6CACD", "#D2CEC6", "#C9CDC7", "#D6D2CB", "#C4C8CB", "#CFCBC3", "#C8C4BC"],
    range: [95, 890],
  },
  home: {
    title: "For the apartment",
    forms: ["Stoneware bowl", "Paper lantern", "Task lamp", "Linen curtain", "Teak stool", "Ceramic vase", "Wool throw", "Glass tumbler", "Cutting board", "Floor mirror", "Side table", "Storage box"],
    brands: ["Hasami", "Noguchi", "Anglepoise", "Ferm Living", "Hay", "Frama", "Tekla", "Iittala", "Vitra", "Menu", "Kinto", "Karimoku"],
    tones: ["#D2CEC6", "#DEDACF", "#C6C8C9", "#D8D4CB", "#CFC5B6", "#D5D1C8", "#C9CDC7", "#DAD6CD"],
    range: [28, 940],
    nosize: true,
  },
  resort: {
    title: "Beach weekend",
    forms: ["Camp collar shirt", "Swim short", "Linen trouser", "Woven sandal", "Straw hat", "Terry polo", "Cotton short", "Silk shirt", "Espadrille", "Beach towel", "Sunglasses", "Linen shirt"],
    brands: ["Séfr", "Bode", "Orlebar Brown", "La Paz", "Hereu", "Loro Piana", "Alex Mill", "Sunspel", "Ancient Greek Sandals", "Baserange", "Jacquemus", "Corridor"],
    tones: ["#E4E1DA", "#DEDBD3", "#D8D4CB", "#E1DED6", "#D2CEC6", "#E6E3DC", "#CFCBC3", "#DAD7CF"],
    range: [60, 780],
  },
  workwear: {
    title: "Work trip",
    forms: ["Wool suit", "Poplin shirt", "Pleated trouser", "Fine-gauge knit", "Wool overcoat", "Derby shoe", "Oxford shirt", "Roll-neck", "Chelsea boot", "Blazer", "Merino crew", "Packable shell", "Leather belt", "Dopp kit"],
    brands: ["Husbands", "Officine Générale", "Studio Nicholson", "Auralee", "De Bonne Facture", "Paraboot", "Drake's", "Colhay's", "Viberg", "Stoffa", "Asket", "Veilance"],
    tones: ["#C4C6CA", "#E4E1DA", "#C9C4BA", "#CDCFD2", "#C7C2B8", "#C0BAB0", "#DEDBD3", "#C6CACD"],
    range: [95, 1900],
  },
};

function pickCat(text) {
  const p = text.toLowerCase();
  if (/loafer|slip.?on|mule|slipper/.test(p)) return CATS.loafers;
  if (/beach|miami|resort|summer weekend|island|tulum|ibiza/.test(p)) return CATS.resort;
  if (/trip|travel|packing|work|office|conference|interview|london|tokyo|paris|milan|copenhagen/.test(p)) return CATS.workwear;
  if (/pant|trouser|jean|chino|slack|short/.test(p)) return CATS.pants;
  if (/jacket|coat|blazer|outer|leather/.test(p)) return CATS.jacket;
  if (/bag|tote|backpack|purse|luggage/.test(p)) return CATS.bag;
  if (/shoe|sneaker|boot|trainer/.test(p)) return CATS.shoes;
  if (/knit|sweater|jumper|cardigan|wool/.test(p)) return CATS.knit;
  if (/apartment|home|kitchen|lamp|chair|desk|room|vase|bowl/.test(p)) return CATS.home;
  return CATS.knit;
}

/* how many results — a named item is narrow, an occasion or a mood is wide */
const BRAND_WORDS = Array.from(
  new Set(Object.values(CATS).flatMap((c) => c.brands.map((b) => b.toLowerCase().split(" ")[0])))
).filter((w) => w.length > 4);

const WIDE = /trip|weekend|wedding|packing|holiday|vacation|interview|season|fall|autumn|winter|summer|spring|bohemian|aesthetic|vibe|era|mood|wardrobe|capsule|everything/;
const NARROW = /pant|trouser|jean|chino|loafer|sneaker|shoe|boot|jacket|coat|bag|tote|knit|sweater|shirt|belt|hat|lamp|vase|bowl|chair/;

function resultCount(q) {
  const p = q.toLowerCase();
  let n = 72;
  if (WIDE.test(p)) n += 30;
  if (NARROW.test(p)) n -= 20;
  if (BRAND_WORDS.some((b) => p.includes(b))) n -= 28;
  return Math.max(22, Math.min(112, n));
}

const lcg = (seed) => {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0), s / 4294967296);
};

function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.max(0, Math.min(255, Math.round(v + amt))));
  return "#" + c.map((v) => v.toString(16).padStart(2, "0")).join("");
}

let UID = 0;
function makeItem(r, cat, handles) {
  const price = Math.round((cat.range[0] + r() * (cat.range[1] - cat.range[0])) / 5) * 5;
  const tone = cat.tones[Math.floor(r() * cat.tones.length)];
  return {
    uid: ++UID,
    name: cat.forms[Math.floor(r() * cat.forms.length)],
    brand: cat.brands[Math.floor(r() * cat.brands.length)],
    price: "$" + price.toLocaleString(),
    tone,
    shots: [tone, shade(tone, -14), shade(tone, 12), shade(tone, -26)],
    via: handles[Math.floor(r() * handles.length)],
    note: NOTES[Math.floor(r() * NOTES.length)],
    sizes: cat.nosize ? null : SIZES.slice(0, 3 + Math.floor(r() * 3)),
  };
}

/* =================================================================== */

const CITIES = {
  london: { label: "London", weather: "48–56°F, rain 3 of 4 days", extra: "Damp. Nothing suede." },
  tokyo: { label: "Tokyo", weather: "61–70°F, clear", extra: "Lots of walking. Shoes matter." },
  paris: { label: "Paris", weather: "52–61°F, overcast", extra: "Dressier by default." },
  miami: { label: "Miami", weather: "79–88°F, humid", extra: "Everything breathable." },
  copenhagen: { label: "Copenhagen", weather: "43–50°F, wind", extra: "Layers over bulk." },
  milan: { label: "Milan", weather: "58–72°F, sun", extra: "Sharper tailoring reads local." },
};

const FONT = '"SF Pro Display", -apple-system, BlinkMacSystemFont, "Helvetica Neue", Inter, sans-serif';

const SUGGESTIONS = [
  { label: "White pants", tone: "#E4E1DA" },
  { label: "90s bohemian, for fall", tone: "#C0BAB0" },
  { label: "Miami beach weekend", tone: "#DEDBD3" },
];

const PLACEHOLDERS = [
  "What are you looking for?",
  "Describe a vibe",
  "Name an occasion",
  "Something you keep meaning to buy",
  "A colour you can't stop thinking about",
];

const SAVED_COLLECTIONS = [
  { label: "Everything in my apartment", who: "marguerite", count: 22, tone: "#CFC5B6" },
  { label: "Ten days, one bag", who: "kenji.w", count: 9, tone: "#C6CACD" },
  { label: "Under $100, all winter", who: "soph", count: 14, tone: "#D3CEC4" },
  { label: "The grey edit", who: "ivy.k", count: 31, tone: "#D8D2C6" },
  { label: "Shoes I'd buy again", who: "tomas", count: 11, tone: "#C0BAB0" },
  { label: "Desk setup, finally done", who: "elias", count: 17, tone: "#C2C7C9" },
  { label: "Nothing over $60", who: "noor", count: 26, tone: "#D0C9BE" },
  { label: "Wedding guest, no black tie", who: "andres", count: 8, tone: "#C9C4BA" },
  { label: "The linen list", who: "soph", count: 19, tone: "#E1DED6" },
  { label: "Bought after 6 months of looking", who: "marguerite", count: 5, tone: "#C7C2B8" },
  { label: "Kitchen, slowly", who: "kenji.w", count: 24, tone: "#D2CEC6" },
];

const classify = (t) => {
  const p = t.toLowerCase().trim();
  const w = p.split(/\s+/).filter(Boolean).length;
  return /trip|travel|going to|wedding|interview|packing|week in|days in|weekend|vacation|conference|need .*(outfit|for)/.test(p) || w >= 5 ? "agent" : "hunt";
};

const cityFrom = (t) => {
  const p = t.toLowerCase();
  const k = Object.keys(CITIES).find((c) => p.includes(c));
  return k ? CITIES[k] : null;
};

const person = (h) => PEOPLE.find((p) => p.handle === h) || PEOPLE[0];

const VIEWS = [
  { cols: 5, gap: 5, radius: 7 },
  { cols: 2, gap: 10, radius: 14 },
  { cols: 1, gap: 16, radius: 20 },
];

/* =================================================================== */

export default function CircleSearch() {
  const [stage, setStage] = useState("entry");
  const [prompt, setPrompt] = useState("");
  const [circles, setCircles] = useState(CIRCLES);
  const [filterOpen, setFilterOpen] = useState(false);
  const [addOpen, setAddOpen] = useState(false);
  const [addMode, setAddMode] = useState("root");
  const [attach, setAttach] = useState(null);
  const [phIdx, setPhIdx] = useState(0);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [recents, setRecents] = useState([
    "aspen ski trip",
    "vitrines full of small ceramics",
    "wide leg denim, ecru",
    "something to wear to a spring wedding",
    "kitchen shelf, open storage",
  ]);

  const [threads, setThreads] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [pendingThread, setPendingThread] = useState(null);
  const [taskStep, setTaskStep] = useState(0);

  const [revealed, setRevealed] = useState(0);
  const [view, setView] = useState(0);
  const [collection, setCollection] = useState([]);
  const [hidden, setHidden] = useState([]);
  const [removing, setRemoving] = useState([]);
  const [pdp, setPdp] = useState(null);
  const [pdpMode, setPdpMode] = useState("grid");
  const [editView, setEditView] = useState("list");
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [copied, setCopied] = useState(false);
  const [drag, setDrag] = useState(null);
  const [float, setFloat] = useState(null);

  const rngs = useRef({});
  const cats = useRef({});
  const gridRef = useRef(null);
  const tileRefs = useRef({});
  const rowRefs = useRef({});
  const cellRefs = useRef({});
  const pending = useRef(null);
  const timers = useRef([]);
  const taRef = useRef(null);
  const press = useRef(null);
  const dragRef = useRef(null);
  const chatEnd = useRef(null);

  const activeLabels = circles.filter((c) => c.on);
  const activeCount = activeLabels.reduce((a, c) => a + c.count, 0);
  const wideCircle = circles.find((c) => c.id === "discover")?.on;
  const handles = () => PEOPLE.map((p) => p.handle).slice(0, wideCircle ? 8 : 6);

  const thread = threads.find((t) => t.id === activeId) || null;
  const items = thread?.items || [];
  const visible = collection.filter((x) => !hidden.includes(x.uid));
  const hiddenItems = collection.filter((x) => hidden.includes(x.uid));

  const clear = () => { timers.current.forEach(clearTimeout); timers.current = []; };
  useEffect(() => clear, []);

  useEffect(() => {
    if (stage !== "entry" || prompt) return;
    const id = setInterval(() => setPhIdx((i) => (i + 1) % PLACEHOLDERS.length), 3200);
    return () => clearInterval(id);
  }, [stage, prompt]);

  useEffect(() => {
    if (stage === "chat" && chatEnd.current) chatEnd.current.scrollIntoView({ block: "end" });
  }, [stage, threads.length]);

  const grow = () => {
    const el = taRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 120) + "px";
  };

  const updateThread = (id, fn) => setThreads((ts) => ts.map((t) => (t.id === id ? { ...t, ...fn(t) } : t)));

  /* ---------- density zoom ---------- */
  const changeView = (next) => {
    if (next === view) return;
    let anchor = null;
    for (const it of items) {
      const node = tileRefs.current[it.uid];
      if (!node) continue;
      const r = node.getBoundingClientRect();
      if (r.bottom > 150) { anchor = { uid: it.uid, top: r.top }; break; }
    }
    pending.current = { anchor, from: VIEWS[view].cols, to: VIEWS[next].cols };
    setView(next);
  };

  useLayoutEffect(() => {
    const p = pending.current;
    if (!p) return;
    pending.current = null;
    const grid = gridRef.current;
    if (!grid) return;
    grid.style.transition = "none";
    grid.style.transform = "none";
    let ox = 0, oy = 0;
    const node = p.anchor && tileRefs.current[p.anchor.uid];
    if (node) {
      const r = node.getBoundingClientRect();
      window.scrollBy(0, r.top - p.anchor.top);
      ox = node.offsetLeft; oy = node.offsetTop;
    }
    grid.style.transformOrigin = `${ox}px ${oy}px`;
    grid.style.transform = `scale(${p.to / p.from})`;
    grid.style.willChange = "transform";
    const raf = requestAnimationFrame(() => requestAnimationFrame(() => {
      grid.style.transition = "transform .42s cubic-bezier(.22,.75,.28,1)";
      grid.style.transform = "scale(1)";
    }));
    const done = setTimeout(() => { grid.style.transition = ""; grid.style.willChange = ""; }, 480);
    return () => { cancelAnimationFrame(raf); clearTimeout(done); };
  }, [view]);

  /* ---------- search ---------- */
  const submit = (text) => {
    const q = (text ?? prompt).trim() || (attach ? attach.label : "");
    if (!q) return;
    clear();
    setPrompt(""); setAttach(null); setRevealed(0); setTaskStep(0); setPdp(null); setHistoryOpen(false);
    setRecents((r) => [q, ...r.filter((x) => x.toLowerCase() !== q.toLowerCase())].slice(0, 24));

    const cat = pickCat(q);
    let seed = Date.now() % 100000;
    for (let i = 0; i < q.length; i++) seed = (seed * 31 + q.charCodeAt(i)) >>> 0;
    const r = lcg(seed);
    const id = "t" + Date.now();
    rngs.current[id] = r;
    cats.current[id] = cat;

    const n = resultCount(q);
    const list = Array.from({ length: n }, () => makeItem(r, cat, handles()));
    const mode = classify(q);
    const city = mode === "agent" ? cityFrom(q) : null;

    const t = {
      id, query: q, items: list, size: n,
      meta: mode === "agent"
        ? { title: city ? `${city.label}, four days` : cat.title, sub: city ? `${city.weather}. ${city.extra}` : "Packing for range." }
        : { title: cat.title, sub: null },
      tasks: mode === "agent"
        ? [
            { label: "Checking your calendar", result: "Mar 4–8 · four days" },
            { label: city ? `${city.label} forecast` : "Forecast", result: city ? city.weather : "Mixed, 50–65°F" },
            { label: "Reading your saved edits", result: "Tailored, neutral, no logos" },
            { label: "Checking what you already own", result: "Overcoat and derbies covered" },
            { label: `Pulling from ${activeCount} people you follow`, result: `${n} pieces matched your brief` },
          ]
        : [
            { label: `Reading ${activeCount} people across ${activeLabels.length} circles`, result: activeLabels.map((c) => c.label).join(", ") || "No circles selected" },
            { label: "Matching saves and wears", result: "312 items touched in the last 90 days" },
            { label: "Ranking by your circle", result: `${n} shown, closest first` },
          ],
    };

    setThreads((ts) => [...ts, t]);
    setActiveId(id);
    setPendingThread(t);
    setStage("working");

    const c = t.tasks.length;
    const step = c > 3 ? 1350 : 900;
    for (let i = 1; i <= c; i++) timers.current.push(setTimeout(() => setTaskStep(i), step * i));
    timers.current.push(setTimeout(() => { setPendingThread(null); setStage("grid"); }, step * c + 900));
  };

  useEffect(() => {
    if (stage !== "grid") return;
    for (let i = 0; i < 60; i++) timers.current.push(setTimeout(() => setRevealed(i + 1), 16 * i));
  }, [stage, activeId]);

  /* ---------- grid ---------- */
  const take = (uid) => {
    const chosen = items.find((x) => x.uid === uid);
    if (!chosen || removing.includes(uid)) return;
    setCollection((c) => (c.some((x) => x.uid === uid) ? c : [...c, chosen]));
    setRemoving((r) => [...r, uid]);
    timers.current.push(setTimeout(() => {
      updateThread(activeId, (t) => ({ items: t.items.filter((x) => x.uid !== uid) }));
      setRemoving((r) => r.filter((u) => u !== uid));
    }, 230));
  };

  const startPress = (e, item) => {
    const pt = { x: e.clientX, y: e.clientY };
    const timer = setTimeout(() => {
      if (press.current && press.current.uid === item.uid) {
        press.current.long = true;
        if (navigator.vibrate) navigator.vibrate(8);
        setPdpMode("grid");
        setPdp(item);
      }
    }, 400);
    press.current = { uid: item.uid, pt, long: false, timer };
  };
  const movePress = (e) => {
    const p = press.current;
    if (!p || p.long) return;
    if (Math.abs(e.clientY - p.pt.y) > 9 || Math.abs(e.clientX - p.pt.x) > 9) { clearTimeout(p.timer); press.current = null; }
  };
  const endPress = () => {
    const p = press.current;
    press.current = null;
    if (!p) return;
    clearTimeout(p.timer);
    if (!p.long) take(p.uid);
  };

  const refresh = () => {
    setRemoving([]);
    const r = rngs.current[activeId];
    const cat = cats.current[activeId];
    if (!r || !cat) return;
    updateThread(activeId, (t) => ({ items: Array.from({ length: t.size }, () => makeItem(r, cat, handles())) }));
    setRevealed(999);
  };

  /* ---------- editor ---------- */
  const openEditor = () => {
    if (!title) setTitle(thread?.meta?.title || "New collection");
    setStage("edit");
    window.scrollTo(0, 0);
  };

  const dropItem = (uid) => {
    setCollection((c) => c.filter((x) => x.uid !== uid));
    setHidden((h) => h.filter((u) => u !== uid));
  };

  const toggleHide = (uid) => {
    const nowHidden = hidden.includes(uid);
    const nextHidden = nowHidden ? hidden.filter((u) => u !== uid) : [...hidden, uid];
    setHidden(nextHidden);
    setCollection((c) => {
      const it = c.find((x) => x.uid === uid);
      const rest = c.filter((x) => x.uid !== uid);
      const vis = rest.filter((x) => !nextHidden.includes(x.uid));
      const hid = rest.filter((x) => nextHidden.includes(x.uid));
      return nowHidden ? [...vis, it, ...hid] : [...vis, ...hid, it];
    });
  };

  /* while dragging, block native touch scrolling — touch-action alone is
     decided at touchstart, so it can't stop a scroll that already began */
  useEffect(() => {
    if (!drag && !float) return;
    const prevent = (e) => e.preventDefault();
    document.addEventListener("touchmove", prevent, { passive: false });
    return () => document.removeEventListener("touchmove", prevent);
  }, [drag, float]);

  /* ---------- unified press: tap = PDP, hold = drag ---------- */
  const editDown = (e, uid, index) => {
    if (e.target.closest("[data-nodrag]")) return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    const startY = e.clientY, startX = e.clientX;
    const timer = setTimeout(() => {
      if (!dragRef.current || dragRef.current.uid !== uid) return;
      if (navigator.vibrate) navigator.vibrate(8);
      if (editView === "list") {
        const rows = visible.map((it) => {
          const n = rowRefs.current[it.uid];
          const r = n ? n.getBoundingClientRect() : { top: 0, height: 0 };
          return { uid: it.uid, top: r.top, height: r.height };
        });
        const step = rows.length > 1 ? rows[1].top - rows[0].top : rows[0]?.height || 0;
        dragRef.current = { mode: "list", uid, index, startY, rows, step, active: true, to: index };
        setDrag({ uid, dy: 0, from: index, to: index, step });
      } else {
        const node = cellRefs.current[uid];
        const r = node?.getBoundingClientRect();
        dragRef.current = { mode: "gallery", uid, index, active: true, ox: startX - (r?.left || 0), oy: startY - (r?.top || 0) };
        setFloat({ uid, x: r?.left || 0, y: r?.top || 0, w: r?.width || 0, h: r?.height || 0 });
      }
    }, 220);
    dragRef.current = { uid, index, startY, startX, timer, active: false, moved: false };
  };

  const editMove = (e) => {
    const d = dragRef.current;
    if (!d) return;
    if (!d.active) {
      if (Math.abs(e.clientY - d.startY) > 11 || Math.abs(e.clientX - d.startX) > 11) {
        clearTimeout(d.timer);
        d.moved = true;
        dragRef.current = null;
      }
      return;
    }
    if (e.cancelable) e.preventDefault();

    if (d.mode === "list") {
      const dy = e.clientY - d.startY;
      const row = d.rows[d.index];
      const center = row.top + dy + row.height / 2;
      let to = d.index;
      d.rows.forEach((r, i) => {
        const mid = r.top + r.height / 2;
        if (i < d.index && center < mid) to = Math.min(to, i);
        if (i > d.index && center > mid) to = Math.max(to, i);
      });
      d.to = to;
      setDrag({ uid: d.uid, dy, from: d.index, to, step: d.step });
    } else {
      setFloat((f) => (f ? { ...f, x: e.clientX - d.ox, y: e.clientY - d.oy } : f));
      const idx = visible.findIndex((x) => x.uid === d.uid);
      let target = -1;
      visible.forEach((it, i) => {
        if (it.uid === d.uid) return;
        const n = cellRefs.current[it.uid];
        if (!n) return;
        const r = n.getBoundingClientRect();
        if (e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom) target = i;
      });
      if (target >= 0 && target !== idx) {
        setCollection(() => {
          const next = [...visible];
          const [m] = next.splice(idx, 1);
          next.splice(target, 0, m);
          return [...next, ...hiddenItems];
        });
      }
    }
  };

  const editUp = (uid) => {
    const d = dragRef.current;
    dragRef.current = null;
    if (!d) return;
    if (!d.active) {
      clearTimeout(d.timer);
      if (!d.moved) {
        const it = collection.find((x) => x.uid === uid);
        if (it) { setPdpMode("edit"); setPdp(it); }
      }
      setDrag(null); setFloat(null);
      return;
    }
    if (d.mode === "list" && d.index !== d.to) {
      setCollection(() => {
        const next = [...visible];
        const [m] = next.splice(d.index, 1);
        next.splice(d.to, 0, m);
        return [...next, ...hiddenItems];
      });
    }
    setDrag(null); setFloat(null);
  };

  const editCancel = (uid) => {
    const d = dragRef.current;
    if (d?.active) return; // a live drag shouldn't be killed by a stray cancel
    editUp(uid);
  };

  const shiftFor = (i) => {
    if (!drag) return 0;
    const { from, to, step } = drag;
    if (from < to && i > from && i <= to) return -step;
    if (from > to && i >= to && i < from) return step;
    return 0;
  };

  /* ---------- publish ---------- */
  const publish = () => {
    setSlug((title || "collection").toLowerCase().replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-").slice(0, 28));
    setStage("published");
    window.scrollTo(0, 0);
  };

  const copyLink = async () => {
    const url = `shopmy.us/tim/${slug}`;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = url;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch {}
      document.body.removeChild(ta);
    }
    setCopied(true);
    timers.current.push(setTimeout(() => setCopied(false), 1700));
  };

  const reset = () => {
    clear();
    setStage("entry"); setThreads([]); setActiveId(null);
    setCollection([]); setHidden([]); setTitle(""); setPdp(null);
  };

  const V = VIEWS[view];

  return (
    <div style={{ fontFamily: FONT }} className="app-shell w-full min-h-screen flex justify-center">
      <style>{`
        @keyframes rise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
        @keyframes up{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:none}}
        @keyframes pop{from{opacity:0;transform:scale(.9)}to{opacity:1;transform:none}}
        @keyframes zoomin{from{opacity:0;transform:scale(.88)}to{opacity:1;transform:none}}
        @keyframes slideleft{from{transform:translateX(-100%)}to{transform:none}}
        @keyframes spin{to{transform:rotate(360deg)}}
        @keyframes shim{0%,100%{opacity:.3}50%{opacity:.75}}
        .rise{animation:rise .5s cubic-bezier(.2,.7,.3,1) both}
        .up{animation:up .34s cubic-bezier(.2,.8,.3,1) both}
        .pop{animation:pop .34s cubic-bezier(.2,.8,.3,1) both}
        .zoomin{animation:zoomin .28s cubic-bezier(.2,.8,.3,1) both}
        .slideleft{animation:slideleft .3s cubic-bezier(.25,.8,.3,1) both}
        .spin{animation:spin .9s linear infinite}
        .shim{animation:shim 1.3s ease-in-out infinite}
        .tap{transition:transform .18s cubic-bezier(.2,.7,.3,1),background .18s ease}
        .tap:active{transform:scale(.97)}
        textarea::placeholder,input::placeholder{color:#A8A49C}
        textarea:focus,input:focus{outline:none}
        textarea{resize:none}
        .fr:focus-visible{outline:2px solid #1A1917;outline-offset:2px}
        .snap{scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;scrollbar-width:none}
        .snap::-webkit-scrollbar{display:none}
        .snap>*{scroll-snap-align:center}
        .noscrollbar::-webkit-scrollbar{display:none}
        .noscrollbar{scrollbar-width:none}
        .app-shell{ background:#F7F6F3; }
        .app-frame{ width:100%; max-width:420px; min-height:100dvh; }
        @media (min-width:560px){
          .app-shell{ align-items:center; padding:40px 16px; background:radial-gradient(120% 120% at 50% 0%,#F0EEE9 0%,#DEDAD1 100%); }
          .app-frame{ height:min(852px,92vh); min-height:0; border-radius:44px; box-shadow:0 30px 70px rgba(26,25,23,.30),0 0 0 1px rgba(26,25,23,.06); overflow-y:auto; -webkit-overflow-scrolling:touch; }
        }
        @media (prefers-reduced-motion:reduce){.rise,.up,.pop,.zoomin,.spin,.shim,.slideleft{animation:none!important}.tap{transition:none}}
      `}</style>

      <div className="app-frame relative flex flex-col noscrollbar">

        {/* ============ ENTRY ============ */}
        {stage === "entry" && (
          <div className="flex flex-col flex-1 px-5 pb-7">
            <div className="pt-6">
              <button onClick={() => setHistoryOpen(true)} aria-label="Recent searches" className="tap fr w-8 h-8 rounded-full flex items-center justify-center rise" style={{ background: "#EDEBE6", border: "none" }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#57544D" strokeWidth="1.9" strokeLinecap="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
              </button>
            </div>
            <div className="flex-1" />
            <h1 className="rise" style={{ animationDelay: "60ms", fontSize: 44, lineHeight: 1.02, letterSpacing: "-0.035em", fontWeight: 600, color: "#1A1917", marginBottom: 24 }}>
              Build your<br />collection
            </h1>
            <div className="flex flex-col items-start gap-2 mb-3.5">
              {SUGGESTIONS.map((s, i) => (
                <button key={s.label} onClick={() => submit(s.label)} className="tap fr rise text-left flex items-center gap-3"
                  style={{ animationDelay: `${140 + i * 70}ms`, background: "#FFF", border: "1px solid #EAE7E1", borderRadius: 16, padding: "8px 16px 8px 8px", boxShadow: "0 1px 2px rgba(26,25,23,.03)", fontFamily: FONT }}>
                  <div className="shrink-0" style={{ width: 36, height: 36, borderRadius: 10, background: s.tone }} />
                  <span style={{ fontSize: 15.5, fontWeight: 550, letterSpacing: "-0.015em", color: "#1A1917" }}>{s.label}</span>
                </button>
              ))}
            </div>
            <Composer {...{ prompt, setPrompt, submit, taRef, grow, activeLabels, attach, setAttach, phIdx, onFilter: () => setFilterOpen(true), onAdd: () => { setAddMode("root"); setAddOpen(true); }, delay: "380ms" }} />
          </div>
        )}

        {/* ============ CHAT ============ */}
        {stage === "chat" && (
          <div className="flex flex-col flex-1">
            <div className="flex items-center justify-between px-5 pt-6 pb-2">
              <button onClick={() => setHistoryOpen(true)} aria-label="Recent searches" className="tap fr w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "#EDEBE6", border: "none" }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#57544D" strokeWidth="1.9" strokeLinecap="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
              </button>
              {collection.length > 0 && (
                <button onClick={openEditor} className="tap fr flex items-center gap-2" style={{ padding: "6px 13px 6px 6px", borderRadius: 999, background: "#1A1917", border: "none", fontFamily: FONT }}>
                  <div className="flex items-center">
                    {collection.slice(-2).map((c, i) => (
                      <div key={c.uid} style={{ width: 22, height: 22, borderRadius: 999, background: c.tone, border: "2px solid #1A1917", marginLeft: i ? -9 : 0 }} />
                    ))}
                  </div>
                  <span style={{ fontSize: 13.5, fontWeight: 550, color: "#F7F6F3", letterSpacing: "-0.012em" }}>Edit · {collection.length}</span>
                </button>
              )}
            </div>

            <div className="px-5 pt-2 flex flex-col gap-6" style={{ paddingBottom: 170 }}>
              {threads.map((t) => (
                <div key={t.id}>
                  <div className="flex justify-end mb-3">
                    <div style={{ background: "#EDEBE6", borderRadius: 18, padding: "10px 15px", fontSize: 15.5, letterSpacing: "-0.015em", color: "#1A1917", maxWidth: "85%", lineHeight: 1.35 }}>{t.query}</div>
                  </div>
                  <div style={{ fontSize: 15.5, letterSpacing: "-0.012em", color: "#57544D", lineHeight: 1.4, marginBottom: 10 }}>
                    {t.meta.sub ? `${t.meta.sub} ` : ""}{t.items.length} pieces from {activeCount} people you follow.
                  </div>
                  <button onClick={() => { setActiveId(t.id); setRevealed(0); setStage("grid"); window.scrollTo(0, 0); }} className="tap fr w-full text-left"
                    style={{ background: "#FFF", border: "1px solid #EAE7E1", borderRadius: 18, padding: 12 }}>
                    <div className="flex gap-1.5 mb-3">
                      {t.items.slice(0, 6).map((it) => (
                        <div key={it.uid} className="flex-1" style={{ background: it.tone, borderRadius: 8, aspectRatio: "3/4" }} />
                      ))}
                    </div>
                    <div className="flex items-center justify-between">
                      <span style={{ fontSize: 15, fontWeight: 550, letterSpacing: "-0.015em", color: "#1A1917" }}>{t.meta.title}</span>
                      <span className="flex items-center gap-1" style={{ fontSize: 13.5, color: "#A29E96", letterSpacing: "-0.01em" }}>
                        Open<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#A29E96" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l6 6-6 6" /></svg>
                      </span>
                    </div>
                  </button>
                </div>
              ))}
              <div ref={chatEnd} />
            </div>

            <div className="sticky bottom-0 w-full px-5 pb-6 pt-6" style={{ background: "linear-gradient(to top,#F7F6F3 68%,rgba(247,246,243,0))" }}>
              <Composer {...{ prompt, setPrompt, submit, taRef, grow, activeLabels, attach, setAttach, phIdx, onFilter: () => setFilterOpen(true), onAdd: () => { setAddMode("root"); setAddOpen(true); }, delay: "0ms" }} />
            </div>
          </div>
        )}

        {/* ============ WORKING ============ */}
        {stage === "working" && pendingThread && (
          <div className="flex flex-col flex-1 px-5 pb-7">
            <div className="pt-7 pb-1 flex justify-end">
              <div className="rise" style={{ background: "#EDEBE6", borderRadius: 18, padding: "10px 15px", fontSize: 15.5, letterSpacing: "-0.015em", color: "#1A1917", maxWidth: "85%", lineHeight: 1.35 }}>{pendingThread.query}</div>
            </div>
            <div className="flex-1 flex items-end pb-8">
              <div className="w-full">
                <TaskList tasks={pendingThread.tasks} step={taskStep} />
                <div className="flex items-center gap-1.5 mt-5 pl-0.5">
                  {PEOPLE.slice(0, 6).map((c, i) => (
                    <div key={c.handle} className="shim" style={{ width: 26, height: 26, borderRadius: 999, background: c.tone, animationDelay: `${i * 0.12}s`, border: "1.5px solid #F7F6F3", marginLeft: i ? -8 : 0 }} />
                  ))}
                  <span style={{ fontSize: 14, color: "#A29E96", marginLeft: 6, letterSpacing: "-0.01em" }}>and more</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ============ GRID ============ */}
        {stage === "grid" && thread && (
          <div className="flex flex-col flex-1">
            <div className="px-5 pt-6 pb-3" style={{ position: "sticky", top: 0, zIndex: 20, background: "#F7F6F3" }}>
              <div className="flex items-center justify-between">
                <button onClick={() => setStage("chat")} aria-label="Back" className="tap fr flex items-center justify-center" style={{ width: 34, height: 34, borderRadius: 999, background: "#EDEBE6", border: "none" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#57544D" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H6M12 5l-7 7 7 7" /></svg>
                </button>
                <ViewSwitch view={view} setView={changeView} flat />
              </div>
            </div>
            <div className="px-5 pt-2">
              <h2 style={{ fontSize: 30, lineHeight: 1.06, letterSpacing: "-0.03em", fontWeight: 600, color: "#1A1917" }}>{thread.meta.title}</h2>
              {thread.meta.sub && <p style={{ fontSize: 15.5, lineHeight: 1.42, letterSpacing: "-0.012em", color: "#6E6A62", marginTop: 8 }}>{thread.meta.sub}</p>}
              <div className="flex items-center gap-2 mt-3 mb-4">
                <div className="flex items-center">
                  {PEOPLE.slice(0, 4).map((c, i) => (
                    <div key={c.handle} style={{ width: 20, height: 20, borderRadius: 999, background: c.tone, border: "1.5px solid #F7F6F3", marginLeft: i ? -6 : 0 }} />
                  ))}
                </div>
                <span style={{ fontSize: 14.5, color: "#6E6A62", letterSpacing: "-0.012em" }}>{items.length} from your circle{wideCircle ? " and beyond" : ""}</span>
              </div>
            </div>

            <div ref={gridRef} className="px-5" style={{ position: "relative", display: "grid", gridTemplateColumns: `repeat(${V.cols},1fr)`, gap: V.gap, paddingBottom: 170 }}>
              {items.map((item, i) => {
                const p = person(item.via);
                const going = removing.includes(item.uid);
                const shown = (i < 60 ? revealed > i : true) && !going;
                return (
                  <div key={item.uid} ref={(n) => { if (n) tileRefs.current[item.uid] = n; else delete tileRefs.current[item.uid]; }}
                    onPointerDown={(e) => startPress(e, item)} onPointerMove={movePress} onPointerUp={endPress} onPointerCancel={() => (press.current = null)}
                    role="button" tabIndex={0} className="fr pop"
                    style={{ opacity: shown ? 1 : 0, transform: going ? "scale(.88)" : "none", transition: "opacity .23s ease, transform .23s cubic-bezier(.3,.7,.4,1)", cursor: "pointer", userSelect: "none", WebkitUserSelect: "none", WebkitTouchCallout: "none" }}>
                    <div style={{ position: "relative", background: item.tone, borderRadius: V.radius, aspectRatio: V.cols === 1 ? "4/3" : "3/4" }}>
                      <div style={{ position: "absolute", bottom: V.cols === 5 ? 3 : 6, left: V.cols === 5 ? 3 : 6, width: V.cols === 5 ? 11 : 17, height: V.cols === 5 ? 11 : 17, borderRadius: 999, background: p.tone, border: "1.5px solid rgba(255,255,255,.85)" }} />
                    </div>
                    {V.cols === 2 && (
                      <div className="mt-2">
                        <div style={{ fontSize: 11, letterSpacing: "0.05em", textTransform: "uppercase", color: "#A29E96" }}>{item.brand}</div>
                        <div style={{ fontSize: 13.5, fontWeight: 550, letterSpacing: "-0.014em", color: "#1A1917", lineHeight: 1.2 }}>{item.name}</div>
                        <div style={{ fontSize: 13, color: "#57544D", marginTop: 2 }}>{item.price}</div>
                      </div>
                    )}
                    {V.cols === 1 && (
                      <div className="mt-3">
                        <div className="flex items-center gap-2 mb-2">
                          <div style={{ width: 22, height: 22, borderRadius: 999, background: p.tone }} />
                          <span style={{ fontSize: 13.5, color: "#57544D", letterSpacing: "-0.01em", fontWeight: 500 }}>@{p.handle}</span>
                          <span style={{ fontSize: 13, color: "#A29E96" }}>· {item.note}</span>
                        </div>
                        <div style={{ fontSize: 11.5, letterSpacing: "0.06em", textTransform: "uppercase", color: "#A29E96", marginBottom: 3 }}>{item.brand}</div>
                        <div style={{ fontSize: 20, fontWeight: 600, letterSpacing: "-0.022em", color: "#1A1917", lineHeight: 1.15 }}>{item.name}</div>
                        <div style={{ fontSize: 16, fontWeight: 550, color: "#1A1917", marginTop: 5 }}>{item.price}</div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* bottom bar: refresh above · composer left · edit right */}
            <div className="sticky bottom-0 w-full px-5 pb-7 pt-10 pointer-events-none" style={{ background: "linear-gradient(to top,#F7F6F3 56%,rgba(247,246,243,0))" }}>
              <div className="flex flex-col items-end gap-2.5">
                <button onClick={refresh} aria-label="Refresh items" className="tap fr pointer-events-auto flex items-center justify-center"
                  style={{ width: 46, height: 46, borderRadius: 999, background: "#FFF", border: "1px solid #E4E0D9", boxShadow: "0 3px 14px rgba(26,25,23,.10)" }}>
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#1A1917" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-2.6-6.4" /><path d="M21 3v6h-6" /></svg>
                </button>

                <div className="relative w-full flex items-end" style={{ minHeight: 46 }}>
                  <button onClick={() => setStage("chat")} className="tap fr pointer-events-auto flex items-center gap-2 text-left"
                    style={{
                      width: collection.length ? "calc(100% - 134px)" : "100%",
                      transition: "width .38s cubic-bezier(.3,.8,.35,1)",
                      background: "#FFF", border: "1px solid #E4E0D9", borderRadius: 22,
                      padding: "10px 10px 10px 15px", boxShadow: "0 3px 14px rgba(26,25,23,.10)", fontFamily: FONT,
                    }}>
                    <span className="truncate flex-1" style={{ fontSize: 15.5, letterSpacing: "-0.015em", color: "#A8A49C" }}>
                      {collection.length ? "Describe more…" : "Ask for something else"}
                    </span>
                    <span className="shrink-0 flex items-center justify-center" style={{ width: 30, height: 30, borderRadius: 999, background: "#EDEBE6" }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#A8A49C" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
                    </span>
                  </button>

                  {collection.length > 0 && (
                    <button onClick={openEditor} className="tap fr pop pointer-events-auto absolute right-0 bottom-0 flex items-center gap-2" style={{ height: 46, padding: "0 15px 0 8px", borderRadius: 999, background: "#1A1917", border: "none", fontFamily: FONT }}>
                      <div className="flex items-center shrink-0">
                        {collection.slice(-2).map((c, i) => (
                          <div key={c.uid} style={{ width: 26, height: 26, borderRadius: 999, background: c.tone, border: "2px solid #1A1917", marginLeft: i ? -10 : 0 }} />
                        ))}
                      </div>
                      <span style={{ fontSize: 14.5, fontWeight: 550, letterSpacing: "-0.015em", color: "#F7F6F3" }}>Edit · {collection.length}</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ============ EDIT ============ */}
        {stage === "edit" && (
          <div className="flex flex-col flex-1">
            <div style={{ position: "sticky", top: 0, zIndex: 20, background: "#F7F6F3", borderBottom: "1px solid #ECE9E3" }}>
              <div className="flex items-center justify-between px-5 pt-6 pb-1">
                <button onClick={() => setStage(thread ? "grid" : "chat")} aria-label="Back" className="tap fr flex items-center justify-center" style={{ width: 34, height: 34, borderRadius: 999, background: "#EDEBE6", border: "none" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#57544D" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H6M12 5l-7 7 7 7" /></svg>
                </button>
                <div style={{ fontSize: 13, color: "#A29E96", letterSpacing: "-0.01em" }}>Draft</div>
              </div>
              <div className="px-5 pt-3 pb-3">
                <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Name this collection"
                  style={{ fontFamily: FONT, fontSize: 28, lineHeight: 1.08, letterSpacing: "-0.03em", fontWeight: 600, color: "#1A1917", background: "transparent", border: "none", width: "100%" }} />
                <div className="flex items-center justify-between gap-3 mt-2.5">
                  <span style={{ fontSize: 14, color: "#A29E96", letterSpacing: "-0.01em" }}>
                    {visible.length} live{hiddenItems.length ? ` · ${hiddenItems.length} hidden` : ""} · hold to reorder
                  </span>
                  <div className="flex items-center relative shrink-0" style={{ background: "#FFF", border: "1px solid #EAE7E1", borderRadius: 999, padding: 3 }}>
                    <div style={{ position: "absolute", top: 3, left: 3, width: 38, height: 28, borderRadius: 999, background: "#1A1917", transform: `translateX(${editView === "list" ? 0 : 38}px)`, transition: "transform .26s cubic-bezier(.3,.8,.35,1)" }} />
                    {["list", "gallery"].map((m) => (
                      <button key={m} onClick={() => setEditView(m)} aria-label={m} className="fr flex items-center justify-center relative" style={{ width: 38, height: 28, borderRadius: 999, background: "transparent", border: "none", cursor: "pointer" }}>
                        {m === "list" ? (
                          <svg width="15" height="15" viewBox="0 0 16 16" fill={editView === "list" ? "#F7F6F3" : "#57544D"}><rect x="2" y="3" width="12" height="3.4" rx="1" /><rect x="2" y="9.6" width="12" height="3.4" rx="1" /></svg>
                        ) : (
                          <svg width="15" height="15" viewBox="0 0 16 16" fill={editView === "gallery" ? "#F7F6F3" : "#57544D"}>
                            <rect x="2" y="2" width="5.4" height="5.4" rx="1" /><rect x="8.6" y="2" width="5.4" height="5.4" rx="1" />
                            <rect x="2" y="8.6" width="5.4" height="5.4" rx="1" /><rect x="8.6" y="8.6" width="5.4" height="5.4" rx="1" />
                          </svg>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* list */}
            {editView === "list" && (
              <div className="px-5 pt-4 flex flex-col gap-2.5" style={{ paddingBottom: 8, touchAction: drag ? "none" : "auto" }}>
                {visible.map((item, i) => {
                  const p = person(item.via);
                  const isDragging = drag?.uid === item.uid;
                  const shift = isDragging ? 0 : shiftFor(i);
                  return (
                    <div key={item.uid} ref={(n) => { if (n) rowRefs.current[item.uid] = n; else delete rowRefs.current[item.uid]; }}
                      onPointerDown={(e) => editDown(e, item.uid, i)} onPointerMove={editMove} onPointerUp={() => editUp(item.uid)} onPointerCancel={() => editCancel(item.uid)}
                      style={{
                        background: "#FFF", border: `1px solid ${isDragging ? "#D3CDC3" : "#EAE7E1"}`, borderRadius: 18, padding: 12,
                        display: "flex", alignItems: "center", gap: 12,
                        transform: isDragging ? `translateY(${drag.dy}px) scale(1.02)` : `translateY(${shift}px)`,
                        boxShadow: isDragging ? "0 14px 34px rgba(26,25,23,.18)" : "none",
                        zIndex: isDragging ? 30 : 1, position: "relative",
                        transition: isDragging ? "none" : "transform .2s cubic-bezier(.2,.8,.3,1), box-shadow .2s ease",
                        userSelect: "none", WebkitUserSelect: "none", WebkitTouchCallout: "none", cursor: "grab",
                      }}>
                      <div className="shrink-0" style={{ position: "relative", width: 58, height: 72, borderRadius: 12, background: item.tone }}>
                        {i === 0 && <div style={{ position: "absolute", top: 5, left: 5, background: "#1A1917", color: "#F7F6F3", fontSize: 9, letterSpacing: "0.05em", textTransform: "uppercase", padding: "3px 6px", borderRadius: 999, fontWeight: 600 }}>Cover</div>}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div style={{ fontSize: 11, letterSpacing: "0.06em", textTransform: "uppercase", color: "#A29E96", marginBottom: 2 }}>{item.brand}</div>
                        <div style={{ fontSize: 16, fontWeight: 550, letterSpacing: "-0.018em", color: "#1A1917", lineHeight: 1.2 }}>{item.name}</div>
                        <div className="flex items-center gap-1.5 mt-1.5">
                          <div style={{ width: 14, height: 14, borderRadius: 999, background: p.tone }} />
                          <span style={{ fontSize: 12.5, color: "#A29E96" }}>@{p.handle} · {item.price}</span>
                        </div>
                      </div>
                      <div className="shrink-0 flex items-center gap-1.5">
                        <IconBtn data-nodrag label="Delete" onClick={() => dropItem(item.uid)}><Trash /></IconBtn>
                        <IconBtn data-nodrag label="Hide" onClick={() => toggleHide(item.uid)}><EyeOff /></IconBtn>
                      </div>
                    </div>
                  );
                })}

                {hiddenItems.length > 0 && <div style={{ fontSize: 13, color: "#BFBAB1", letterSpacing: "0.05em", textTransform: "uppercase", marginTop: 10, marginBottom: 2 }}>Hidden</div>}
                {hiddenItems.map((item) => (
                  <div key={item.uid} style={{ background: "transparent", border: "1px dashed #DDD8CF", borderRadius: 18, padding: 12, display: "flex", alignItems: "center", gap: 12, opacity: 0.5 }}>
                    <div className="shrink-0" style={{ width: 44, height: 54, borderRadius: 10, background: item.tone, filter: "saturate(.5)" }} />
                    <div className="min-w-0 flex-1">
                      <div style={{ fontSize: 11, letterSpacing: "0.06em", textTransform: "uppercase", color: "#A29E96" }}>{item.brand}</div>
                      <div style={{ fontSize: 15, fontWeight: 550, letterSpacing: "-0.016em", color: "#57544D" }}>{item.name}</div>
                    </div>
                    <div className="shrink-0 flex items-center gap-1.5">
                      <IconBtn label="Delete" onClick={() => dropItem(item.uid)}><Trash /></IconBtn>
                      <IconBtn label="Show" onClick={() => toggleHide(item.uid)}><Eye /></IconBtn>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* gallery */}
            {editView === "gallery" && (
              <div className="px-5 pt-4" style={{ paddingBottom: 8, touchAction: float ? "none" : "auto" }}>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 10 }}>
                  {visible.map((item, i) => {
                    const lifted = float?.uid === item.uid;
                    return (
                      <div key={item.uid} ref={(n) => { if (n) cellRefs.current[item.uid] = n; else delete cellRefs.current[item.uid]; }}
                        onPointerDown={(e) => editDown(e, item.uid, i)} onPointerMove={editMove} onPointerUp={() => editUp(item.uid)} onPointerCancel={() => editCancel(item.uid)}
                        style={{ opacity: lifted ? 0.25 : 1, userSelect: "none", WebkitUserSelect: "none", WebkitTouchCallout: "none", cursor: "grab" }}>
                        <div style={{ position: "relative", background: item.tone, borderRadius: 14, aspectRatio: "3/4" }}>
                          {i === 0 && <div style={{ position: "absolute", top: 7, left: 7, background: "#1A1917", color: "#F7F6F3", fontSize: 9, letterSpacing: "0.05em", textTransform: "uppercase", padding: "3px 6px", borderRadius: 999, fontWeight: 600 }}>Cover</div>}
                          <div className="flex gap-1" style={{ position: "absolute", top: 7, right: 7 }}>
                            <OverlayBtn label="Delete" onClick={() => dropItem(item.uid)}><Trash /></OverlayBtn>
                            <OverlayBtn label="Hide" onClick={() => toggleHide(item.uid)}><EyeOff /></OverlayBtn>
                          </div>
                        </div>
                        <div className="mt-2">
                          <div style={{ fontSize: 11, letterSpacing: "0.05em", textTransform: "uppercase", color: "#A29E96" }}>{item.brand}</div>
                          <div style={{ fontSize: 13.5, fontWeight: 550, letterSpacing: "-0.014em", color: "#1A1917", lineHeight: 1.2 }}>{item.name}</div>
                          <div style={{ fontSize: 13, color: "#57544D", marginTop: 2 }}>{item.price}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {hiddenItems.length > 0 && (
                  <>
                    <div style={{ fontSize: 13, color: "#BFBAB1", letterSpacing: "0.05em", textTransform: "uppercase", margin: "18px 0 8px" }}>Hidden</div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8 }}>
                      {hiddenItems.map((item) => (
                        <div key={item.uid} style={{ opacity: 0.5, position: "relative" }}>
                          <div style={{ background: item.tone, borderRadius: 11, aspectRatio: "3/4", filter: "saturate(.5)" }} />
                          <div className="flex gap-1" style={{ position: "absolute", top: 5, right: 5 }}>
                            <OverlayBtn label="Show" onClick={() => toggleHide(item.uid)}><Eye /></OverlayBtn>
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            )}

            {collection.length === 0 && (
              <div className="text-center py-14 px-5">
                <div style={{ fontSize: 16, color: "#A29E96", letterSpacing: "-0.012em" }}>Nothing in this collection yet.</div>
                <button onClick={() => setStage(thread ? "grid" : "chat")} className="tap fr mt-4" style={{ padding: "12px 20px", borderRadius: 999, background: "#FFF", border: "1px solid #EAE7E1", fontSize: 15, fontWeight: 550, color: "#1A1917", fontFamily: FONT }}>Back to the catalog</button>
              </div>
            )}

            {collection.length > 0 && (
              <div className="px-5 pt-2 pb-10">
                <div className="flex gap-2.5">
                  <button onClick={() => setStage(thread ? "grid" : "chat")} className="tap fr" style={{ flex: "0 0 auto", padding: "15px 20px", borderRadius: 999, background: "#FFF", border: "1px solid #EAE7E1", fontSize: 16, fontWeight: 550, color: "#1A1917", fontFamily: FONT, letterSpacing: "-0.015em" }}>Add more</button>
                  <button onClick={publish} className="tap fr flex-1" style={{ padding: "15px 20px", borderRadius: 999, background: "#1A1917", border: "none", fontSize: 16, fontWeight: 550, color: "#F7F6F3", fontFamily: FONT, letterSpacing: "-0.015em" }}>Publish</button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ============ PUBLISHED ============ */}
        {stage === "published" && (
          <div className="flex flex-col flex-1 px-5 pb-8">
            <div className="flex-1" />
            <div className="rise">
              <div className="flex items-center mb-6">
                {visible.slice(0, 5).map((c, i) => (
                  <div key={c.uid} style={{ width: 58, height: 74, borderRadius: 12, background: c.tone, border: "3px solid #F7F6F3", marginLeft: i ? -20 : 0, transform: `rotate(${(i - 2) * 3}deg)` }} />
                ))}
              </div>
              <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Name this collection"
                style={{ fontFamily: FONT, fontSize: 32, lineHeight: 1.06, letterSpacing: "-0.032em", fontWeight: 600, color: "#1A1917", background: "transparent", border: "none", width: "100%" }} />
              <p style={{ fontSize: 15.5, lineHeight: 1.42, letterSpacing: "-0.012em", color: "#6E6A62", marginTop: 8 }}>
                {visible.length} pieces live{hiddenItems.length ? `, ${hiddenItems.length} hidden` : ""}. Everyone who follows you gets it in their feed.
              </p>

              <button onClick={copyLink} className="tap fr w-full flex items-center gap-2.5 mt-5 text-left"
                style={{ background: "#FFF", border: "1px solid #EAE7E1", borderRadius: 14, padding: "13px 15px", fontFamily: FONT }}>
                <span className="truncate flex-1" style={{ fontSize: 14.5, color: "#57544D", letterSpacing: "-0.01em" }}>shopmy.us/tim/{slug}</span>
                <span className="shrink-0 flex items-center justify-center" style={{ width: 28, height: 28 }}>
                  {copied ? (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#1A1917" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg>
                  ) : (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#A29E96" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="12" height="12" rx="2.5" /><path d="M5 15V5.5A2.5 2.5 0 0 1 7.5 3H15" /></svg>
                  )}
                </span>
              </button>

              <div className="flex gap-2.5 mt-3">
                <button onClick={() => setStage("edit")} className="tap fr" style={{ flex: "0 0 auto", padding: "15px 20px", borderRadius: 999, background: "#FFF", border: "1px solid #EAE7E1", fontSize: 16, fontWeight: 550, color: "#1A1917", fontFamily: FONT, letterSpacing: "-0.015em" }}>Keep editing</button>
                <button onClick={reset} className="tap fr flex-1" style={{ padding: "15px 20px", borderRadius: 999, background: "#1A1917", border: "none", fontSize: 16, fontWeight: 550, color: "#F7F6F3", fontFamily: FONT, letterSpacing: "-0.015em" }}>Done</button>
              </div>
            </div>
          </div>
        )}

        {/* floating gallery drag clone */}
        {float && (() => {
          const it = collection.find((x) => x.uid === float.uid);
          if (!it) return null;
          return (
            <div className="pointer-events-none" style={{ position: "fixed", left: float.x, top: float.y, width: float.w, zIndex: 60 }}>
              <div style={{ background: it.tone, borderRadius: 14, aspectRatio: "3/4", transform: "scale(1.05)", boxShadow: "0 18px 40px rgba(26,25,23,.24)" }} />
            </div>
          );
        })()}

        {/* ============ HISTORY ============ */}
        {historyOpen && (
          <div className="absolute inset-0 z-50 flex" onClick={() => setHistoryOpen(false)}>
            <div className="slideleft flex flex-col" onClick={(e) => e.stopPropagation()} style={{ width: "78%", maxWidth: 320, height: "100%", background: "#F0EEE9", boxShadow: "12px 0 40px rgba(26,25,23,.16)" }}>
              <div className="flex items-end justify-between px-5 pt-16 pb-4">
                <div style={{ fontSize: 26, fontWeight: 600, letterSpacing: "-0.028em", color: "#1A1917" }}>Recents</div>
                {recents.length > 0 && (
                  <button onClick={() => setRecents([])} className="tap fr" style={{ background: "transparent", border: "none", fontSize: 15, color: "#A29E96", fontFamily: FONT, letterSpacing: "-0.012em", padding: 0 }}>Clear</button>
                )}
              </div>
              <div className="px-5 flex flex-col gap-2 noscrollbar" style={{ overflowY: "auto", paddingBottom: 28 }}>
                {recents.map((q) => {
                  const existing = threads.find((t) => t.query.toLowerCase() === q.toLowerCase());
                  return (
                    <div key={q} className="flex items-center gap-2 shrink-0" style={{ background: "#FFF", border: "1px solid #EAE7E1", borderRadius: 16, padding: "8px 10px 8px 8px" }}>
                      <button onClick={() => {
                        setHistoryOpen(false);
                        if (existing) { setActiveId(existing.id); setRevealed(0); setStage("grid"); window.scrollTo(0, 0); }
                        else submit(q);
                      }} className="fr flex items-center gap-2.5 min-w-0 flex-1 text-left" style={{ background: "transparent", border: "none", padding: 0, cursor: "pointer" }}>
                        <div className="shrink-0 flex items-center justify-center" style={{ width: 32, height: 32, borderRadius: 999, background: "#F4F2EE" }}>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#57544D" strokeWidth="2.2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4.5-4.5" /></svg>
                        </div>
                        <span className="truncate" style={{ fontSize: 15, fontWeight: 500, letterSpacing: "-0.014em", color: "#1A1917" }}>{q}</span>
                      </button>
                      <button onClick={() => setRecents((r) => r.filter((x) => x !== q))} aria-label="Remove" className="tap fr shrink-0 flex items-center justify-center" style={{ width: 26, height: 26, borderRadius: 999, background: "transparent", border: "none" }}>
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#BFBAB1" strokeWidth="2.6" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
                      </button>
                    </div>
                  );
                })}
                {recents.length === 0 && <div style={{ fontSize: 15, color: "#A29E96", letterSpacing: "-0.012em", paddingTop: 8 }}>Nothing here yet.</div>}
              </div>
            </div>
            <div className="flex-1" style={{ background: "rgba(26,25,23,.22)" }} />
          </div>
        )}

        {/* ============ PDP ============ */}
        {pdp && (
          <Pdp item={pdp} mode={pdpMode} hidden={hidden.includes(pdp.uid)}
            onClose={() => setPdp(null)}
            onAdd={() => { take(pdp.uid); setPdp(null); }}
            onHide={() => { toggleHide(pdp.uid); setPdp(null); }}
            onDelete={() => { dropItem(pdp.uid); setPdp(null); }} />
        )}

        {/* ============ ADD SHEET ============ */}
        {addOpen && (
          <Sheet onClose={() => setAddOpen(false)}>
            {addMode === "root" ? (
              <>
                <div style={{ fontSize: 21, fontWeight: 600, letterSpacing: "-0.025em", color: "#1A1917", marginBottom: 14 }}>Start from something</div>
                <div className="flex flex-col gap-2">
                  <button onClick={() => { setAttach({ label: "IMG_4417.HEIC", sub: "Find pieces that match this", tone: "#CFC5B6" }); setAddOpen(false); }} className="tap fr flex items-center gap-3 text-left" style={{ background: "#FFF", border: "1px solid #EAE7E1", borderRadius: 15, padding: "13px 14px" }}>
                    <div className="shrink-0 flex items-center justify-center" style={{ width: 38, height: 38, borderRadius: 11, background: "#F4F2EE" }}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#57544D" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="16" rx="2.5" /><circle cx="8.5" cy="9.5" r="1.6" /><path d="M21 16l-5.5-5L3.5 20" /></svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div style={{ fontSize: 15.5, fontWeight: 550, letterSpacing: "-0.015em", color: "#1A1917" }}>Add a photo</div>
                      <div style={{ fontSize: 13.5, color: "#A29E96", letterSpacing: "-0.01em" }}>Match something you already own</div>
                    </div>
                  </button>
                  <button onClick={() => setAddMode("collections")} className="tap fr flex items-center gap-3 text-left" style={{ background: "#FFF", border: "1px solid #EAE7E1", borderRadius: 15, padding: "13px 14px" }}>
                    <div className="shrink-0 flex items-center justify-center" style={{ width: 38, height: 38, borderRadius: 11, background: "#F4F2EE" }}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#57544D" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="7" width="13" height="14" rx="2.2" /><path d="M8 4h10a3 3 0 0 1 3 3v10" /></svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div style={{ fontSize: 15.5, fontWeight: 550, letterSpacing: "-0.015em", color: "#1A1917" }}>Someone's collection</div>
                      <div style={{ fontSize: 13.5, color: "#A29E96", letterSpacing: "-0.01em" }}>Build off an edit you already like</div>
                    </div>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#BFBAB1" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d="M9 6l6 6-6 6" /></svg>
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="flex items-center gap-2 mb-4">
                  <button onClick={() => setAddMode("root")} aria-label="Back" className="tap fr flex items-center justify-center" style={{ width: 28, height: 28, borderRadius: 999, background: "#EDEBE6", border: "none" }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#57544D" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H6M12 5l-7 7 7 7" /></svg>
                  </button>
                  <div style={{ fontSize: 21, fontWeight: 600, letterSpacing: "-0.025em", color: "#1A1917" }}>Saved collections</div>
                </div>
                <div className="flex flex-col gap-2 noscrollbar" style={{ maxHeight: "56vh", overflowY: "auto", paddingBottom: 2 }}>
                  {SAVED_COLLECTIONS.map((c) => (
                    <button key={c.label} onClick={() => { setAttach({ label: c.label, sub: `@${c.who} · ${c.count} pieces`, tone: c.tone }); setAddOpen(false); }} className="tap fr flex items-center gap-3 text-left shrink-0" style={{ background: "#FFF", border: "1px solid #EAE7E1", borderRadius: 15, padding: "11px 13px" }}>
                      <div className="shrink-0" style={{ width: 38, height: 38, borderRadius: 11, background: c.tone }} />
                      <div className="flex-1 min-w-0">
                        <div className="truncate" style={{ fontSize: 15.5, fontWeight: 550, letterSpacing: "-0.015em", color: "#1A1917" }}>{c.label}</div>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <div style={{ width: 13, height: 13, borderRadius: 999, background: person(c.who).tone }} />
                          <span style={{ fontSize: 13, color: "#A29E96", letterSpacing: "-0.01em" }}>@{c.who} · {c.count} pieces</span>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </>
            )}
          </Sheet>
        )}

        {/* ============ CIRCLES SHEET ============ */}
        {filterOpen && (
          <Sheet onClose={() => setFilterOpen(false)}>
            <div style={{ fontSize: 21, fontWeight: 600, letterSpacing: "-0.025em", color: "#1A1917" }}>Search within</div>
            <div style={{ fontSize: 14.5, color: "#6E6A62", marginTop: 4, marginBottom: 16, letterSpacing: "-0.012em" }}>{activeCount} people selected</div>
            <div className="flex flex-col gap-2 noscrollbar" style={{ maxHeight: "46vh", overflowY: "auto", paddingBottom: 2 }}>
              {circles.map((c) => (
                <button key={c.id} onClick={() => setCircles(circles.map((x) => (x.id === c.id ? { ...x, on: !x.on } : x)))} className="tap fr flex items-center gap-3 text-left shrink-0"
                  style={{ background: c.on ? "#FFF" : "transparent", border: `1px solid ${c.on ? "#DDD8CF" : "#EAE7E1"}`, borderRadius: 15, padding: "12px 14px" }}>
                  <div style={{ width: 32, height: 32, borderRadius: 999, background: c.tone, opacity: c.on ? 1 : 0.4 }} />
                  <div className="flex-1 min-w-0">
                    <div style={{ fontSize: 15.5, fontWeight: 550, letterSpacing: "-0.015em", color: c.on ? "#1A1917" : "#A29E96" }}>{c.label}</div>
                    <div style={{ fontSize: 13.5, color: "#A29E96", letterSpacing: "-0.01em" }}>{c.hint || `${c.count} people`}</div>
                  </div>
                  <div className="shrink-0 flex items-center justify-center" style={{ width: 22, height: 22, borderRadius: 999, background: c.on ? "#1A1917" : "transparent", border: c.on ? "none" : "1.5px solid #DDD8CF" }}>
                    {c.on && <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#F7F6F3" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg>}
                  </div>
                </button>
              ))}
            </div>
            <button onClick={() => setFilterOpen(false)} className="tap fr w-full mt-4" style={{ padding: 15, borderRadius: 999, background: "#1A1917", border: "none", fontSize: 16, fontWeight: 550, letterSpacing: "-0.015em", color: "#F7F6F3", fontFamily: FONT }}>Done</button>
          </Sheet>
        )}
      </div>
    </div>
  );
}

/* =================== PDP =================== */

function Pdp({ item, mode, hidden, onClose, onAdd, onHide, onDelete }) {
  const [shot, setShot] = useState(0);
  const scroller = useRef(null);
  const p = person(item.via);
  const onScroll = () => {
    const el = scroller.current;
    if (!el) return;
    setShot(Math.round(el.scrollLeft / el.clientWidth));
  };

  return (
    <div className="absolute inset-0 z-50 flex justify-center items-center px-5" onClick={onClose} style={{ background: "rgba(26,25,23,.34)", backdropFilter: "blur(3px)" }}>
      <div className="zoomin w-full" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 340, background: "#F7F6F3", borderRadius: 26, overflow: "hidden", boxShadow: "0 24px 60px rgba(26,25,23,.28)" }}>
        <div style={{ position: "relative" }}>
          <div ref={scroller} onScroll={onScroll} className="snap flex" style={{ overflowX: "auto", width: "100%" }}>
            {item.shots.map((t, i) => <div key={i} style={{ minWidth: "100%", aspectRatio: "4/5", background: t }} />)}
          </div>
          <button onClick={onClose} aria-label="Close" className="tap fr flex items-center justify-center" style={{ position: "absolute", top: 12, right: 12, width: 30, height: 30, borderRadius: 999, background: "rgba(247,246,243,.92)", border: "none" }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#1A1917" strokeWidth="3" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
          <div className="flex items-center justify-center gap-1.5" style={{ position: "absolute", bottom: 12, left: 0, right: 0 }}>
            {item.shots.map((_, i) => (
              <div key={i} style={{ width: shot === i ? 16 : 5, height: 5, borderRadius: 999, background: shot === i ? "#1A1917" : "rgba(26,25,23,.28)", transition: "width .22s ease, background .22s ease" }} />
            ))}
          </div>
        </div>

        <div style={{ padding: "14px 18px 18px" }}>
          <div className="flex items-start justify-between gap-3 mb-3">
            <div className="flex items-center gap-2 min-w-0">
              <div className="shrink-0" style={{ width: 22, height: 22, borderRadius: 999, background: p.tone }} />
              <span className="truncate" style={{ fontSize: 13.5, fontWeight: 550, color: "#1A1917", letterSpacing: "-0.012em" }}>@{p.handle}</span>
              <span className="truncate" style={{ fontSize: 13, color: "#A29E96", letterSpacing: "-0.01em" }}>· {item.note}</span>
            </div>
            {mode === "edit" && (
              <div className="shrink-0 flex items-center gap-1.5">
                <IconBtn label="Delete" onClick={onDelete}><Trash /></IconBtn>
                <IconBtn label={hidden ? "Show" : "Hide"} onClick={onHide}>{hidden ? <Eye /> : <EyeOff />}</IconBtn>
              </div>
            )}
          </div>

          <div style={{ fontSize: 11.5, letterSpacing: "0.06em", textTransform: "uppercase", color: "#A29E96", marginBottom: 3 }}>{item.brand}</div>
          <div style={{ fontSize: 22, fontWeight: 600, letterSpacing: "-0.024em", color: "#1A1917", lineHeight: 1.15 }}>{item.name}</div>
          <div style={{ fontSize: 17, fontWeight: 550, color: "#1A1917", marginTop: 6 }}>{item.price}</div>

          {item.sizes && (
            <div className="flex items-center gap-1.5 mt-4">
              {item.sizes.map((s) => (
                <div key={s} style={{ fontSize: 13, color: "#57544D", background: "#FFF", border: "1px solid #EAE7E1", borderRadius: 9, padding: "6px 11px", letterSpacing: "-0.01em" }}>{s}</div>
              ))}
            </div>
          )}

          <div className="flex gap-2 mt-5">
            {mode === "grid" ? (
              <>
                <button className="tap fr" style={{ flex: "0 0 auto", padding: "14px 20px", borderRadius: 999, background: "#FFF", border: "1px solid #E4E0D9", fontSize: 15.5, fontWeight: 550, color: "#1A1917", fontFamily: FONT, letterSpacing: "-0.015em" }}>Buy</button>
                <button onClick={onAdd} className="tap fr flex-1" style={{ padding: "14px 16px", borderRadius: 999, background: "#1A1917", border: "none", fontSize: 15.5, fontWeight: 550, color: "#F7F6F3", fontFamily: FONT, letterSpacing: "-0.015em" }}>Add to collection</button>
              </>
            ) : (
              <button className="tap fr flex-1" style={{ padding: "14px 16px", borderRadius: 999, background: "#1A1917", border: "none", fontSize: 15.5, fontWeight: 550, color: "#F7F6F3", fontFamily: FONT, letterSpacing: "-0.015em" }}>Buy</button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* =================== shared =================== */

function IconBtn({ label, onClick, children, ...rest }) {
  return (
    <button {...rest} onClick={onClick} aria-label={label} className="tap fr flex items-center justify-center"
      style={{ width: 28, height: 28, borderRadius: 999, background: "#F4F2EE", border: "1px solid #EAE7E1" }}>
      {children}
    </button>
  );
}

function OverlayBtn({ label, onClick, children }) {
  return (
    <span data-nodrag role="button" aria-label={label} onPointerDown={(e) => e.stopPropagation()} onClick={(e) => { e.stopPropagation(); onClick(); }}
      className="tap flex items-center justify-center" style={{ width: 26, height: 26, borderRadius: 999, background: "rgba(247,246,243,.94)", cursor: "pointer" }}>
      {children}
    </span>
  );
}

function EyeOff() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#57544D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12s3.6-6.5 10-6.5c1.7 0 3.2.4 4.5 1M22 12s-3.6 6.5-10 6.5c-1.7 0-3.2-.4-4.5-1" /><path d="M4 4l16 16" />
    </svg>
  );
}

function Eye() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#57544D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z" /><circle cx="12" cy="12" r="2.6" />
    </svg>
  );
}

function Trash() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#57544D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 7h16M10 4h4M9 7v11M15 7v11M6 7l1 13h10l1-13" />
    </svg>
  );
}

function ViewSwitch({ view, setView, flat }) {
  const W = 40;
  return (
    <div className="flex items-center relative" style={{ background: "#FFF", border: "1px solid #E4E0D9", borderRadius: 999, padding: 4, boxShadow: flat ? "none" : "0 3px 14px rgba(26,25,23,.10)" }}>
      <div style={{ position: "absolute", top: 4, left: 4, width: W, height: 34, borderRadius: 999, background: "#1A1917", transform: `translateX(${view * W}px)`, transition: "transform .26s cubic-bezier(.3,.8,.35,1)" }} />
      {VIEWS.map((v, i) => (
        <button key={i} onClick={() => setView(i)} aria-label={`${v.cols} across`} className="fr flex items-center justify-center relative" style={{ width: W, height: 34, borderRadius: 999, background: "transparent", border: "none", cursor: "pointer" }}>
          <ViewIcon cols={v.cols} active={view === i} />
        </button>
      ))}
    </div>
  );
}

function ViewIcon({ cols, active }) {
  const c = active ? "#F7F6F3" : "#57544D";
  if (cols === 5)
    return <svg width="16" height="16" viewBox="0 0 16 16" fill={c}>{[0, 1, 2].map((r) => [0, 1, 2].map((k) => <rect key={`${r}${k}`} x={2 + k * 4.4} y={2 + r * 4.4} width="3" height="3" rx=".7" />))}</svg>;
  if (cols === 2)
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" fill={c}>
        <rect x="2" y="2" width="5.4" height="5.4" rx="1" /><rect x="8.6" y="2" width="5.4" height="5.4" rx="1" />
        <rect x="2" y="8.6" width="5.4" height="5.4" rx="1" /><rect x="8.6" y="8.6" width="5.4" height="5.4" rx="1" />
      </svg>
    );
  return <svg width="16" height="16" viewBox="0 0 16 16" fill={c}><rect x="2" y="2.4" width="12" height="5" rx="1.2" /><rect x="2" y="8.8" width="12" height="5" rx="1.2" /></svg>;
}

function Composer({ prompt, setPrompt, submit, taRef, grow, activeLabels, attach, setAttach, phIdx, onFilter, onAdd, delay }) {
  return (
    <div className="rise" style={{ animationDelay: delay, background: "#FFF", border: "1px solid #EAE7E1", borderRadius: 24, padding: 13, boxShadow: "0 2px 10px rgba(26,25,23,.045)" }}>
      {attach && (
        <div className="pop flex items-center gap-2.5 mb-2.5" style={{ background: "#F4F2EE", border: "1px solid #EAE7E1", borderRadius: 14, padding: "7px 10px 7px 7px" }}>
          <div className="shrink-0" style={{ width: 32, height: 32, borderRadius: 9, background: attach.tone }} />
          <div className="min-w-0 flex-1">
            <div className="truncate" style={{ fontSize: 13.5, fontWeight: 550, letterSpacing: "-0.012em", color: "#1A1917" }}>{attach.label}</div>
            <div style={{ fontSize: 12.5, color: "#A29E96", letterSpacing: "-0.01em" }}>{attach.sub}</div>
          </div>
          <button onClick={() => setAttach(null)} aria-label="Remove attachment" className="tap fr shrink-0 flex items-center justify-center" style={{ width: 22, height: 22, borderRadius: 999, background: "#E4E0D9", border: "none" }}>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#57544D" strokeWidth="3.2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </div>
      )}

      <div style={{ position: "relative", paddingLeft: 4 }}>
        <textarea ref={taRef} rows={1} value={prompt}
          onChange={(e) => { setPrompt(e.target.value); grow(); }}
          onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); submit(); } }}
          style={{ fontFamily: FONT, fontSize: 16.5, lineHeight: 1.35, letterSpacing: "-0.015em", color: "#1A1917", background: "transparent", border: "none", width: "100%", maxHeight: 120, position: "relative", zIndex: 1 }} />
        {!prompt && (
          <div className="pointer-events-none" style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
            <span key={phIdx} className="rise" style={{ display: "block", fontSize: 16.5, lineHeight: 1.35, letterSpacing: "-0.015em", color: "#A8A49C" }}>{PLACEHOLDERS[phIdx]}</span>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between mt-2.5 gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <button onClick={onAdd} aria-label="Add a photo or collection" className="tap fr flex items-center justify-center shrink-0" style={{ width: 32, height: 32, borderRadius: 999, background: "#F4F2EE", border: "1px solid #EAE7E1" }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#57544D" strokeWidth="2.4" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
          </button>
          <button onClick={onFilter} className="tap fr flex items-center gap-1.5 min-w-0" style={{ background: "transparent", border: "1px solid #EAE7E1", borderRadius: 999, padding: "6px 10px 6px 7px", fontFamily: FONT }}>
            <div className="flex items-center shrink-0">
              {activeLabels.slice(0, 3).map((c, i) => (
                <div key={c.id} style={{ width: 16, height: 16, borderRadius: 999, background: c.tone, border: "1.5px solid #FFF", marginLeft: i ? -5 : 0 }} />
              ))}
            </div>
            <span className="truncate" style={{ fontSize: 13.5, color: "#57544D", letterSpacing: "-0.01em", fontWeight: 500 }}>
              {activeLabels.length === 0 ? "No circles" : activeLabels.length === 1 ? activeLabels[0].label : `${activeLabels.length} circles`}
            </span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#A29E96" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d="M6 9l6 6 6-6" /></svg>
          </button>
        </div>
        <button onClick={() => submit()} aria-label="Search" className="tap fr flex items-center justify-center shrink-0" style={{ width: 34, height: 34, borderRadius: 999, background: prompt.trim() || attach ? "#1A1917" : "#EDEBE6", border: "none" }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={prompt.trim() || attach ? "#F7F6F3" : "#A8A49C"} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
        </button>
      </div>
    </div>
  );
}

function TaskList({ tasks, step }) {
  return (
    <div className="flex flex-col gap-3.5">
      {tasks.map((t, i) => {
        const state = step > i ? "done" : step === i ? "active" : "idle";
        if (state === "idle") return null;
        return (
          <div key={t.label} className="rise flex items-start gap-2.5">
            <div style={{ marginTop: 2 }}>
              {state === "done" ? <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#57544D" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg> : <Spinner size={14} />}
            </div>
            <div className="min-w-0">
              <div style={{ fontSize: 16, letterSpacing: "-0.015em", fontWeight: 500, color: state === "done" ? "#A29E96" : "#1A1917" }}>{t.label}</div>
              {state === "done" && <div style={{ fontSize: 15, letterSpacing: "-0.012em", color: "#57544D", marginTop: 2 }}>{t.result}</div>}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function Spinner({ size = 16 }) {
  return (
    <svg className="spin" width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke="#E0DCD5" strokeWidth="2.6" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="#1A1917" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

function Sheet({ children, onClose }) {
  return (
    <div className="absolute inset-0 z-50 flex justify-center items-end" onClick={onClose} style={{ background: "rgba(26,25,23,.28)" }}>
      <div className="up w-full" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 420, background: "#F7F6F3", borderTopLeftRadius: 26, borderTopRightRadius: 26, padding: "22px 20px 30px" }}>
        <div style={{ width: 38, height: 4, borderRadius: 999, background: "#DDD8CF", margin: "0 auto 18px" }} />
        {children}
      </div>
    </div>
  );
}
