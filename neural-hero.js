/* =====================================================================
   neural-hero.js — cinematic volumetric particle neural sphere (Canvas 2D).
   Identity network · fine edge-lit particles · assembly intro.
   English-only skill labels (same in both site language modes).
   ===================================================================== */

(() => {
  if (window.__neuralHeroBooted) return;
  window.__neuralHeroBooted = true;

  /* ---------- DOMAINS (visual clustering) ---------- */
  const DOMAINS = {
    expertise: { en: "Technical Expertise" },
    approach: { en: "Interests & Approach" },
    applied: { en: "Applied Domains" },
  };

  /* ---------- CANONICAL NODES (English-only labels) ---------- */
  const NODES = [
    /* A. Technical Expertise */
    {
      id: "ai",
      en: "Artificial Intelligence",
      domain: "expertise",
      links: ["ml", "dl", "cv", "genai", "datasci", "python", "research"],
    },
    {
      id: "ml",
      en: "Machine Learning",
      domain: "expertise",
      links: ["ai", "dl", "cv", "python", "pytorch", "tensorflow"],
    },
    {
      id: "dl",
      en: "Deep Learning",
      domain: "expertise",
      links: ["ml", "cv", "pytorch", "tensorflow", "genai"],
    },
    {
      id: "cv",
      en: "Computer Vision",
      domain: "expertise",
      links: ["dl", "ml", "pytorch", "khotaa", "monitoring"],
    },
    {
      id: "genai",
      en: "Generative AI",
      domain: "expertise",
      links: ["ai", "dl", "python", "ai-apps", "research"],
    },
    {
      id: "datasci",
      en: "Data Science",
      domain: "expertise",
      links: ["ai", "ml", "python", "sql", "data-driven"],
    },
    {
      id: "swe",
      en: "Software Engineering",
      domain: "expertise",
      links: ["fullstack", "frontend", "mobile", "python", "java", "practical"],
    },
    {
      id: "frontend",
      en: "Frontend Development",
      domain: "expertise",
      links: ["angular", "typescript", "fullstack", "digital", "creative"],
    },
    {
      id: "mobile",
      en: "Mobile Development",
      domain: "expertise",
      links: ["flutter", "ionic", "typescript", "digital"],
    },
    {
      id: "fullstack",
      en: "Full-Stack Development",
      domain: "expertise",
      links: ["frontend", "swe", "angular", "sql", "digital", "ai-apps"],
    },
    {
      id: "python",
      en: "Python",
      domain: "expertise",
      links: ["ai", "ml", "dl", "datasci", "pytorch", "tensorflow", "practical"],
    },
    {
      id: "java",
      en: "Java",
      domain: "expertise",
      links: ["swe", "fullstack"],
    },
    {
      id: "angular",
      en: "Angular",
      domain: "expertise",
      links: ["typescript", "frontend", "ionic", "digital", "fullstack"],
    },
    {
      id: "typescript",
      en: "TypeScript",
      domain: "expertise",
      links: ["angular", "frontend", "ionic", "fullstack"],
    },
    {
      id: "ionic",
      en: "Ionic",
      domain: "expertise",
      links: ["angular", "typescript", "mobile", "flutter"],
    },
    {
      id: "flutter",
      en: "Flutter",
      domain: "expertise",
      links: ["mobile", "ionic", "digital"],
    },
    {
      id: "sql",
      en: "SQL",
      domain: "expertise",
      links: ["datasci", "fullstack", "data-driven"],
    },
    {
      id: "pytorch",
      en: "PyTorch",
      domain: "expertise",
      links: ["dl", "ml", "cv", "python", "research"],
    },
    {
      id: "tensorflow",
      en: "TensorFlow",
      domain: "expertise",
      links: ["dl", "ml", "python"],
    },

    /* B. Interests & Approach */
    {
      id: "research",
      en: "Research & Experimentation",
      domain: "approach",
      links: ["ai", "genai", "ml", "explore", "learning"],
    },
    {
      id: "solving",
      en: "Problem Solving",
      domain: "approach",
      links: ["practical", "swe", "ml", "monitoring"],
    },
    {
      id: "learning",
      en: "Continuous Learning",
      domain: "approach",
      links: ["research", "explore", "ai", "genai"],
    },
    {
      id: "creative",
      en: "Creative Development",
      domain: "approach",
      links: ["frontend", "digital", "ai-apps", "explore"],
    },
    {
      id: "explore",
      en: "Technical Exploration",
      domain: "approach",
      links: ["research", "learning", "genai", "cv"],
    },
    {
      id: "practical",
      en: "Building Practical Solutions",
      domain: "approach",
      links: ["solving", "ai-apps", "khotaa", "digital", "swe"],
    },

    /* C. Applied Projects & Domains */
    {
      id: "monitoring",
      en: "Smart Monitoring Systems",
      domain: "applied",
      links: ["cv", "ai-apps", "khotaa", "solving"],
    },
    {
      id: "ai-apps",
      en: "AI-powered Applications",
      domain: "applied",
      links: ["ai", "genai", "fullstack", "practical", "digital"],
    },
    {
      id: "digital",
      en: "Digital Product Development",
      domain: "applied",
      links: ["frontend", "angular", "fullstack", "creative"],
    },
    {
      id: "data-driven",
      en: "Data-driven Solutions",
      domain: "applied",
      links: ["datasci", "sql", "ml", "practical"],
    },
    {
      id: "khotaa",
      en: "KHOTAA",
      domain: "applied",
      links: ["cv", "monitoring", "practical", "ai-apps"],
    },
  ];

  const ROTATE_SPEED = 0.038;
  const FOCAL = 2.85;
  const SIZE = 1.15;
  /* Three quiet labels at a time, drawn from this set only. */
  const CURATED_IDS = ["ai", "ml", "cv", "genai", "datasci"];
  const LABEL_HOLD = 5.6;
  const LABEL_FADE = 1.15;
  const LABEL_ANCHORS = [
    { ax: -1.06, ay: -0.22 },
    { ax: 0.1, ay: -1.0 },
    { ax: 1.04, ay: 0.2 },
  ];
  const INTRO_MS = 2800;
  const INTRO_HOLD = 480; // Stage 1 visible hold before attraction
  const INTRO_ASSEMBLE_END = 1550;
  const INTRO_FORM_END = 2300;
  const CLUSTER_PER_SKILL = 28;
  const SUPPORT_PER_SKILL = 1;

  const DOMAIN_SLOT = {
    expertise: { yaw: -0.45, pitch: 0.28 },
    approach: { yaw: 1.15, pitch: -0.35 },
    applied: { yaw: 2.65, pitch: 0.22 },
  };

  /* Intro phases */
  const PHASE = {
    dispersed: "dispersed",
    assembling: "assembling",
    forming: "forming",
    revealed: "revealed",
    idle: "idle",
  };

  /* ---------- host ---------- */
  const HERO = document.getElementById("hero");
  if (!HERO) return;

  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const INTRO_KEY = "neuralHeroIntroPlayed_v2";
  const forceIntro =
    typeof location !== "undefined" &&
    /(?:^|[?&])(?:clearIntro|forceIntro)=1(?:&|$)/.test(location.search);

  let introPlayed = false;
  if (forceIntro) {
    try {
      sessionStorage.removeItem(INTRO_KEY);
      sessionStorage.removeItem("neuralHeroIntroPlayed");
    } catch (_) {}
    window.__neuralHeroIntroPlayed = false;
  } else {
    try {
      introPlayed = sessionStorage.getItem(INTRO_KEY) === "1";
    } catch (_) {
      introPlayed = Boolean(window.__neuralHeroIntroPlayed);
    }
  }

function isDark() {
    const t = (document.documentElement.getAttribute("data-theme") || "").toLowerCase();
    if (t === "light") return false;
    if (t === "dark") return true;
    return !matchMedia("(prefers-color-scheme: light)").matches;
  }

  /* Sphere labels always use portfolio English typography (Geist), even in AR site mode */
  function readLabelFont() {
    // Always English portfolio face for sphere labels (ignore site AR stack)
    return '"Geist Serif", "Geist Sans", serif';
  }

  function isInteractiveTarget(el) {
    if (!el || el === canvas || el === HERO) return false;
    return Boolean(
      el.closest(
        "a,button,input,textarea,select,label,[role='button'],.theme-toggle,.lang-toggle,.nav-toggle,.anura,.scroll-hint,.hero-actions,.hero-greeting-pill"
      )
    );
  }

/* ---------- canvas ---------- */
  let canvas = document.getElementById("neuralHeroCanvas");
  if (!canvas) {
    canvas = document.createElement("canvas");
    canvas.id = "neuralHeroCanvas";
    canvas.className = "neural-hero-canvas";
    canvas.setAttribute("aria-hidden", "true");
    const bg = HERO.querySelector(".hero-bg");
    if (bg && bg.nextSibling) HERO.insertBefore(canvas, bg.nextSibling);
    else HERO.prepend(canvas);
  }
  const ctx = canvas.getContext("2d", { alpha: true, desynchronized: true });

  let W = 1;
  let H = 1;
  let mobile = false;
function resize() {
    W = HERO.clientWidth;
    H = HERO.clientHeight || innerHeight;
    mobile = W < 720;
  const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, W * dpr);
    canvas.height = Math.max(1, H * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
  const ro = new ResizeObserver(resize);
  ro.observe(HERO);
resize();

  /* ---------- math ---------- */
function mulberry32(a) {
    return () => {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const rand = mulberry32(107);
  const gauss = () => (rand() + rand() + rand() + rand() - 2) * 0.5;
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const smoothstep = (e0, e1, x) => {
    const t = clamp((x - e0) / (e1 - e0), 0, 1);
    return t * t * (3 - 2 * t);
  };
  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
  const easeInOutCubic = (t) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const mix3 = (l, d, t) => [lerp(l[0], d[0], t), lerp(l[1], d[1], t), lerp(l[2], d[2], t)];
  const rgba = (c, a) =>
    `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${Math.max(0, Math.min(1, a))})`;

  function norm3(x, y, z) {
    const L = Math.hypot(x, y, z) || 1;
    return [x / L, y / L, z / L];
  }
  function cross(a, b) {
    return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  }
  function add3(a, b, s = 1) {
    return [a[0] + b[0] * s, a[1] + b[1] * s, a[2] + b[2] * s];
  }
  function scale3(a, s) {
    return [a[0] * s, a[1] * s, a[2] * s];
  }

  function dirFromYawPitch(yaw, pitch) {
    const cp = Math.cos(pitch);
    return norm3(Math.sin(yaw) * cp, Math.sin(pitch), Math.cos(yaw) * cp);
  }

  function orthonormalBasis(axis) {
    const up = Math.abs(axis[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
    let u = cross(axis, up);
    u = norm3(u[0], u[1], u[2]);
    let v = cross(axis, u);
    v = norm3(v[0], v[1], v[2]);
    return { u, v };
  }

  function fibonacciDir(i, n) {
    const y0 = 1 - ((i + 0.5) / n) * 2;
    const rxy = Math.sqrt(Math.max(0, 1 - y0 * y0));
    const a0 = i * 2.399963229728653;
    return norm3(Math.cos(a0) * rxy, y0, Math.sin(a0) * rxy);
  }

  /* ---------- graph ---------- */
  const nodes = [];
  const filaments = [];
  const idIndex = Object.fromEntries(NODES.map((n, i) => [n.id, i]));

  function organicControls(A, B, strength) {
    const mid = [(A[0] + B[0]) * 0.5, (A[1] + B[1]) * 0.5, (A[2] + B[2]) * 0.5];
    const L = Math.hypot(...mid) || 1;
    const onShell = scale3(mid, (0.72 + rand() * 0.28) / L);
    const dir = norm3(B[0] - A[0], B[1] - A[1], B[2] - A[2]);
    const { u, v } = orthonormalBasis(dir);
    const bend = strength * (0.12 + rand() * 0.24) * (rand() < 0.5 ? -1 : 1);
    const p1 = add3(add3(onShell, u, bend), v, gauss() * strength * 0.1);
    const p2 = add3(add3(onShell, u, -bend * 0.65), v, gauss() * strength * 0.1);
    return [p1, p2];
  }

  function sampleCubic(p0, p1, p2, p3, segs) {
    const pts = [];
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const u = 1 - t;
      const uu = u * u;
      const tt = t * t;
      pts.push([
        uu * u * p0[0] + 3 * uu * t * p1[0] + 3 * u * tt * p2[0] + tt * t * p3[0],
        uu * u * p0[1] + 3 * uu * t * p1[1] + 3 * u * tt * p2[1] + tt * t * p3[1],
        uu * u * p0[2] + 3 * uu * t * p1[2] + 3 * u * tt * p2[2] + tt * t * p3[2],
      ]);
    }
    return pts;
  }

  function addFilament(pts, opts) {
    filaments.push({
      pts,
      w: opts.w,
      bright: opts.bright,
      kind: opts.kind,
      from: opts.from,
      to: opts.to,
      domain: opts.domain || null,
    });
  }

  NODES.forEach((s, i) => {
    const N = NODES.length;
    let [x, y, z] = fibonacciDir(i, N);
    const pole = dirFromYawPitch(DOMAIN_SLOT[s.domain].yaw, DOMAIN_SLOT[s.domain].pitch);
    [x, y, z] = norm3(x * 0.6 + pole[0] * 0.4, y * 0.6 + pole[1] * 0.4, z * 0.6 + pole[2] * 0.4);
    const rad = 0.88 + rand() * 0.08;
    nodes[i] = {
      id: s.id,
      en: s.en,
      domain: s.domain,
      tx: x * rad,
      ty: y * rad,
      tz: z * rad,
      x: x * rad,
      y: y * rad,
      z: z * rad,
      skill: true,
      fire: 0,
      parent: -1,
      skillId: i,
      radial: rad,
    };
  });

  NODES.forEach((_, i) => {
    const p = nodes[i];
    const axis = [p.tx, p.ty, p.tz];
    const { u, v } = orthonormalBasis(axis);
    for (let k = 0; k < SUPPORT_PER_SKILL; k++) {
      const ang = (k / SUPPORT_PER_SKILL) * Math.PI * 2 + rand() * 0.4;
      const spread = 0.08 + rand() * 0.05;
      const ca = Math.cos(spread);
      const sa = Math.sin(spread);
      const ox = u[0] * Math.cos(ang) + v[0] * Math.sin(ang);
      const oy = u[1] * Math.cos(ang) + v[1] * Math.sin(ang);
      const oz = u[2] * Math.cos(ang) + v[2] * Math.sin(ang);
      const [x, y, z] = norm3(axis[0] * ca + ox * sa, axis[1] * ca + oy * sa, axis[2] * ca + oz * sa);
      const rad = 0.82 + rand() * 0.1;
      const child = nodes.length;
      nodes.push({
        tx: x * rad,
        ty: y * rad,
        tz: z * rad,
        x: x * rad,
        y: y * rad,
        z: z * rad,
        skill: false,
        fire: 0,
        parent: i,
        domain: NODES[i].domain,
        skillId: i,
        radial: rad,
      });
      const A = [p.tx, p.ty, p.tz];
      const B = [nodes[child].tx, nodes[child].ty, nodes[child].tz];
      const [c1, c2] = organicControls(A, B, 0.55);
      addFilament(sampleCubic(A, c1, c2, B, 5), {
        w: 0.1 + rand() * 0.06,
        bright: 0.16 + rand() * 0.1,
        kind: "support",
        from: i,
        to: child,
        domain: NODES[i].domain,
      });
    }
  });

  const edgeSet = new Set();
  NODES.forEach((s, i) => {
    (s.links || []).forEach((linkId) => {
      const j = idIndex[linkId];
      if (j === undefined) return;
      const key = i < j ? `${i}-${j}` : `${j}-${i}`;
      if (edgeSet.has(key)) return;
      edgeSet.add(key);
      const A = [nodes[i].tx, nodes[i].ty, nodes[i].tz];
      const B = [nodes[j].tx, nodes[j].ty, nodes[j].tz];
      const same = s.domain === NODES[j].domain;
      const [c1, c2] = organicControls(A, B, same ? 0.95 : 0.8);
      addFilament(sampleCubic(A, c1, c2, B, same ? 9 : 11), {
        w: same ? 0.16 + rand() * 0.08 : 0.12 + rand() * 0.06,
        bright: same ? 0.32 + rand() * 0.12 : 0.2 + rand() * 0.1,
        kind: same ? "domain" : "cross",
        from: i,
        to: j,
        domain: same ? s.domain : null,
      });
    });
  });

const adj = nodes.map(() => []);
  filaments.forEach((f, i) => {
    if (f.from >= 0) adj[f.from].push(i);
    if (f.to >= 0) adj[f.to].push(i);
  });

  /* ---------- particles ---------- */
  function particleBudget() {
    const area = W * H;
    const cores = navigator.hardwareConcurrency || 4;
    // Dense microscopic field — volume from count, not particle size
    let n = area > 900000 ? 7200 : area > 500000 ? 5400 : 3600;
    // Light mode: a bit more fine dust for mid-volume depth (size/glow unchanged)
    if (!isDark()) n = Math.floor(n * 1.16);
    if (mobile) n = Math.min(n, !isDark() ? 3000 : 2600);
    if (cores <= 4) n = Math.min(n, mobile ? (!isDark() ? 2300 : 2000) : (!isDark() ? 5400 : 4800));
    if (cores <= 2) n = Math.min(n, !isDark() ? 1850 : 1600);
    return n;
  }

  const particles = [];
  const scratchProj = [];

  function makeParticle(tx, ty, tz, opts) {
    const axis = norm3(tx || 0.001, ty || 0.001, tz || 0.001);
    const { u, v } = orthonormalBasis(axis);
    // Clearly dispersed Stage 1 — around the sphere volume, not already formed
    const scatter = 1.55 + rand() * 1.35;
    const ang = rand() * Math.PI * 2;
    const lift = (rand() - 0.5) * 1.05;
    const swirl = 0.55 + rand() * 1.05;
    const sx = tx * scatter + Math.cos(ang) * swirl + u[0] * lift;
    const sy = ty * scatter + Math.sin(ang) * swirl * 0.9 + v[0] * lift * 0.7;
    const sz = tz * scatter + gauss() * 0.85 + lift * 0.35;
    const delay = rand() * 0.36;
    const speed = 0.72 + rand() * 0.7;
    const bendAmp = 0.22 + rand() * 0.42;
    const bendAng = rand() * Math.PI * 2;
    const radial = Math.hypot(tx, ty, tz);
    return {
      tx,
      ty,
      tz,
      sx,
      sy,
      sz,
      x: sx,
      y: sy,
      z: sz,
      size: opts.size,
      bright: opts.bright,
      skillId: opts.skillId,
      delay,
      speed,
      phase: rand() * Math.PI * 2,
      wobble: 0.003 + rand() * 0.008,
      bendU: Math.cos(bendAng) * bendAmp,
      bendV: Math.sin(bendAng) * bendAmp,
      layer: opts.layer || 0,
      radial,
    };
  }

  function snapAssembled() {
    for (const n of nodes) {
      n.x = n.tx;
      n.y = n.ty;
      n.z = n.tz;
    }
    for (const p of particles) {
      p.x = p.tx;
      p.y = p.ty;
      p.z = p.tz;
    }
  }

  function snapDispersed() {
    for (const n of nodes) {
      n.x = n.sx;
      n.y = n.sy;
      n.z = n.sz;
    }
    for (const p of particles) {
      p.x = p.sx;
      p.y = p.sy;
      p.z = p.sz;
    }
  }

  function rebuildParticles(preserveIntro) {
    const wasAssembled = preserveIntro && (introPhase === PHASE.idle || introPhase === PHASE.revealed);
    particles.length = 0;
    const budget = particleBudget();
    const skillCount = NODES.length;
    const clusterBudget = Math.min(budget * 0.38, skillCount * CLUSTER_PER_SKILL);
    const perSkill = Math.max(8, Math.floor(clusterBudget / skillCount));
    let used = 0;

    for (let i = 0; i < skillCount; i++) {
      const n = nodes[i];
      const axis = [n.tx, n.ty, n.tz];
      const { u, v } = orthonormalBasis(axis);
      for (let k = 0; k < perSkill; k++) {
        const spread = Math.pow(rand(), 0.7) * 0.16;
        const ang = rand() * Math.PI * 2;
        const radial = 0.9 + gauss() * 0.035;
        const ox = u[0] * Math.cos(ang) + v[0] * Math.sin(ang);
        const oy = u[1] * Math.cos(ang) + v[1] * Math.sin(ang);
        const oz = u[2] * Math.cos(ang) + v[2] * Math.sin(ang);
        const ca = Math.cos(spread);
        const sa = Math.sin(spread);
        let [x, y, z] = norm3(
          axis[0] * ca + ox * sa,
          axis[1] * ca + oy * sa,
          axis[2] * ca + oz * sa
        );
        x *= radial;
        y *= radial;
        z *= radial;
        particles.push(
          makeParticle(x, y, z, {
            size: 0.16 + rand() * 0.18,
            bright: 0.42 + rand() * 0.4,
            skillId: i,
            layer: 1,
          })
        );
        used++;
      }
    }

    const remain = Math.max(0, budget - used);
    const lightField = !isDark();
    // Dark: shell-biased silhouette. Light: more mid/inner dust for volumetric depth.
    const shellN = Math.floor(remain * (lightField ? 0.5 : 0.68));
    const rimN = Math.floor(remain * (lightField ? 0.16 : 0.2));
    const midN = lightField ? Math.floor(remain * 0.2) : 0;
    const volumeN = Math.max(0, remain - shellN - rimN - midN);

    for (let i = 0; i < shellN; i++) {
      let [x, y, z] = fibonacciDir(i, shellN);
      const deform = 1 + 0.04 * Math.sin(x * 5.2 + z * 3.4) + 0.03 * Math.cos(y * 6.1);
      // Outer shell band — denser mauve perimeter without a hard ring
      const rad = (0.9 + rand() * 0.08) * deform;
      x *= rad;
      y *= rad;
      z *= rad;
      particles.push(
        makeParticle(x, y, z, {
          size: 0.14 + rand() * 0.16,
          bright: 0.5 + rand() * 0.45,
          skillId: -1,
          layer: 0,
        })
      );
    }

    // Extra outer-rim dust for a recognizable spherical silhouette
    for (let i = 0; i < rimN; i++) {
      let [x, y, z] = fibonacciDir(i * 3 + 7, rimN * 3 + 11);
      const deform = 1 + 0.035 * Math.sin(y * 5.8 + x * 2.4) + 0.025 * Math.cos(z * 4.7);
      const rad = (0.94 + rand() * 0.055) * deform;
      x *= rad;
      y *= rad;
      z *= rad;
      particles.push(
        makeParticle(x, y, z, {
          size: 0.12 + rand() * 0.14,
          bright: 0.55 + rand() * 0.4,
          skillId: -1,
          layer: 0,
        })
      );
    }

    // Light-only middle-depth dust — same fine size, layered opacity
    for (let i = 0; i < midN; i++) {
      let [x, y, z] = fibonacciDir((i * 13 + 5) % (midN + 19), midN + 19);
      const deform = 1 + 0.03 * Math.sin(x * 4.6 + z * 2.8) + 0.02 * Math.cos(y * 5.1);
      const rad = (0.55 + Math.pow(rand(), 0.75) * 0.32) * deform;
      x *= rad;
      y *= rad;
      z *= rad;
      particles.push(
        makeParticle(x, y, z, {
          size: 0.09 + rand() * 0.12,
          bright: 0.22 + rand() * 0.28,
          skillId: -1,
          layer: 2,
        })
      );
    }

    for (let i = 0; i < volumeN; i++) {
      let [x, y, z] = fibonacciDir((i * 17) % (volumeN + 11), volumeN + 11);
      // Quieter core — keep center relatively transparent
      const r = 0.28 + Math.pow(rand(), 0.85) * 0.42;
      const deform = 1 + 0.03 * Math.sin(x * 4.1 + y * 2.2);
      x *= r * deform;
      y *= r * deform;
      z *= r * deform;
      particles.push(
        makeParticle(x, y, z, {
          size: 0.08 + rand() * 0.12,
          bright: lightField ? 0.14 + rand() * 0.2 : 0.1 + rand() * 0.18,
          skillId: -1,
          layer: 2,
        })
      );
    }

    for (const n of nodes) {
      const scatter = 1.6 + rand() * 1.2;
      const ang = rand() * Math.PI * 2;
      n.sx = n.tx * scatter + Math.cos(ang) * (0.55 + rand() * 0.7);
      n.sy = n.ty * scatter + Math.sin(ang) * (0.55 + rand() * 0.7);
      n.sz = n.tz * scatter + gauss() * 0.65;
      n.delay = rand() * 0.3;
      n.speed = 0.8 + rand() * 0.45;
      n.bendU = (rand() - 0.5) * 0.7;
      n.bendV = (rand() - 0.5) * 0.7;
    }

    if (wasAssembled || reduceMotion || introPlayed) snapAssembled();
    else snapDispersed();
  }

  /* ---------- palette ----------
     Light: dusty plum for cream contrast.
     Dark: cream filaments on aubergine — wine-dust accents, no lilac wash. */
const PAL = {
    particle: { l: [36, 18, 29], d: [234, 223, 213] },
    particleSoft: { l: [72, 32, 47], d: [216, 191, 198] },
    particleEdge: { l: [72, 32, 47], d: [243, 235, 227] },
    fiber: { l: [100, 43, 64], d: [234, 223, 213] },
    fiberCore: { l: [72, 32, 47], d: [247, 241, 234] },
    fiberSoft: { l: [138, 90, 102], d: [185, 154, 130] },
    mauve: { l: [100, 43, 64], d: [185, 154, 130] },
    lavender: { l: [72, 32, 47], d: [138, 90, 102] },
    cream: { l: [100, 43, 64], d: [234, 223, 213] },
    glass: { l: [243, 235, 227], d: [36, 18, 29] },
    glassEdge: { l: [72, 32, 47], d: [26, 14, 22] },
    junction: { l: [36, 18, 29], d: [234, 223, 213] },
    pill: { l: [247, 241, 234], d: [36, 18, 29] },
    text: { l: [36, 18, 29], d: [234, 223, 213] },
    accent: { l: [72, 32, 47], d: [185, 154, 130] },
  };

  /* ---------- interaction / intro state ---------- */
const pointer = { x: -999, y: -999 };
  const mouse = { x: 0, y: 0 };
  const mouseS = { x: 0, y: 0 };

  function onPointer(e) {
  const r = canvas.getBoundingClientRect();
    pointer.x = e.clientX - r.left;
    pointer.y = e.clientY - r.top;
    mouse.x = (e.clientX / innerWidth) * 2 - 1;
    mouse.y = (e.clientY / innerHeight) * 2 - 1;
  }
  addEventListener("pointermove", onPointer, { passive: true });

let visible = true;
  const io = new IntersectionObserver(([e]) => {
    visible = Boolean(e && e.isIntersecting);
  });
  io.observe(HERO);

  let darkT = isDark() ? 1 : 0;
  let dark = darkT;
  let lastLightField = !isDark();
  const themeObs = new MutationObserver(() => {
    darkT = isDark() ? 1 : 0;
    // Snap immediately so light palette isn't mixed with champagne dark tones
    dark = darkT;
  });
  themeObs.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme", "data-lang", "class"],
  });

  let fontFam = readLabelFont();
const pulses = [];
  let spawnTimer = 0;
  let hoverTimer = 0;
  let t = 0;
  let last = performance.now();
  let cx = null;
  let sphereCy = 0;
  let sphereR = 0;
  let hover = -1;
  let pinned = -1;

  /* Contextual focus hint — desktop hover, mobile tap */
  const FOCUS_HINT_LEAVE_MS = 120;
  const FOCUS_HINT_HOLD_MS = 2500;
  const focusHint =
    document.getElementById("neuralFocusHint") ||
    (() => {
      const el = document.createElement("p");
      el.className = "neural-focus-hint";
      el.id = "neuralFocusHint";
      el.setAttribute("lang", "en");
      el.setAttribute("aria-hidden", "true");
      el.textContent = "My Technical Focus";
      HERO.appendChild(el);
      return el;
    })();
  const fineHoverMq = matchMedia("(hover: hover) and (pointer: fine)");
  let focusHintVisible = false;
  let focusHintLeaveTimer = 0;
  let focusHintHoldTimer = 0;
  let focusHintPosKey = "";

  /* Floating skill labels: hidden until sphere hover (desktop) / tap (touch) */
  let labelsWanted = false;
  let labelsPinned = false; // touch: stay visible until outside tap
  let labelsRevealT = 0; // 0..1 animated gate (staggered per slot when drawing)
  let heroKeyboardFocus = false;
  let labelsLeaveTimer = 0;
  const LABEL_LEAVE_MS = 140;
  const LABEL_STAGGER = 0.14; // progress offset between the three anchors
  const LABEL_DRIFT_PX = 10;

  function usesFineHover() {
    return fineHoverMq.matches;
  }

  function clearLabelsLeaveTimer() {
    if (labelsLeaveTimer) {
      clearTimeout(labelsLeaveTimer);
      labelsLeaveTimer = 0;
    }
  }

  function setLabelsWanted(show) {
    const next = Boolean(show);
    if (next) clearLabelsLeaveTimer();
    labelsWanted = next;
  }

  function syncLabelsInteraction(overSphere) {
    if (usesFineHover()) {
      const want = Boolean(overSphere) || heroKeyboardFocus;
      if (want) {
        setLabelsWanted(true);
        return;
      }
      if (!labelsWanted || labelsLeaveTimer || heroKeyboardFocus) return;
      labelsLeaveTimer = window.setTimeout(() => {
        labelsLeaveTimer = 0;
        if (!heroKeyboardFocus) labelsWanted = false;
      }, LABEL_LEAVE_MS);
      return;
    }
    // Touch: pinned open after a sphere tap; closed by outside / other UI taps
    setLabelsWanted(labelsPinned);
  }

  function positionFocusHint() {
    if (!focusHint || !sphereR) return;
    const key = `${sphereR | 0}:${cx | 0}:${sphereCy | 0}:${mobile ? 1 : 0}:v2`;
    if (key === focusHintPosKey) return;
    focusHintPosKey = key;
    // Sit under the visible particle mass (projection radius reads larger than the lit core)
    const y = sphereCy + sphereR * (mobile ? 0.58 : 0.62) + (mobile ? 8 : 10);
    focusHint.style.left = `${cx}px`;
    focusHint.style.top = `${y}px`;
  }

  function setFocusHintVisible(show) {
    if (!focusHint) return;
    // Always English — never follow site language
    if (focusHint.textContent !== "My Technical Focus") {
      focusHint.textContent = "My Technical Focus";
    }
    focusHint.setAttribute("lang", "en");
    const next = Boolean(show);
    if (focusHintVisible === next) return;
    focusHintVisible = next;
    focusHint.classList.toggle("is-visible", next);
    focusHint.setAttribute("aria-hidden", next ? "false" : "true");
  }

  function clearFocusHintLeaveTimer() {
    if (focusHintLeaveTimer) {
      clearTimeout(focusHintLeaveTimer);
      focusHintLeaveTimer = 0;
    }
  }

  function clearFocusHintHoldTimer() {
    if (focusHintHoldTimer) {
      clearTimeout(focusHintHoldTimer);
      focusHintHoldTimer = 0;
    }
  }

  function hideFocusHintImmediate() {
    clearFocusHintLeaveTimer();
    clearFocusHintHoldTimer();
    setFocusHintVisible(false);
  }

  function showMobileFocusHint() {
    if (usesFineHover()) return;
    positionFocusHint();
    clearFocusHintLeaveTimer();
    clearFocusHintHoldTimer();
    setFocusHintVisible(true);
    focusHintHoldTimer = window.setTimeout(() => {
      focusHintHoldTimer = 0;
      setFocusHintVisible(false);
    }, FOCUS_HINT_HOLD_MS);
  }

  function syncDesktopFocusHint(over) {
    if (!usesFineHover()) return;
    if (over) {
      clearFocusHintLeaveTimer();
      clearFocusHintHoldTimer();
      positionFocusHint();
      setFocusHintVisible(true);
      return;
    }
    if (!focusHintVisible || focusHintLeaveTimer) return;
    focusHintLeaveTimer = window.setTimeout(() => {
      focusHintLeaveTimer = 0;
      setFocusHintVisible(false);
    }, FOCUS_HINT_LEAVE_MS);
  }

  function hitTestLabels(x, y) {
    for (let i = 0; i < NODES.length; i++) {
      const rect = nodes[i].rect;
      if (!rect) continue;
      if (x >= rect.x && x <= rect.x + rect.w && y >= rect.y && y <= rect.y + rect.h) {
        return true;
      }
    }
    return false;
  }

  function hitTestSphereBody(x, y) {
    if (!sphereR || cx == null) return false;
    return Math.hypot(x - cx, y - sphereCy) <= sphereR * 1.12;
  }

  function pointerOverSphereOrLabels(x, y) {
    return hitTestLabels(x, y) || hitTestSphereBody(x, y);
  }
  const labelSlots = [
    { idx: 0, incoming: -1, fade: 1 },
    { idx: 1, incoming: -1, fade: 1 },
    { idx: 2, incoming: -1, fade: 1 },
  ];
  let labelElapsed = 0;
  let labelSwapSlot = 0;
  let raf = 0;
  let disposed = false;
  let settlePulse = 0;
  let canvasReady = false;

  let introPhase = reduceMotion || introPlayed ? PHASE.idle : PHASE.dispersed;
  let introStart = 0;
  let introT = introPhase === PHASE.idle ? 1 : 0;
  const introLog = [];
  function logPhase(p) {
    if (introLog[introLog.length - 1] !== p) introLog.push(p);
  }
  logPhase(introPhase);

  function markIntroDone() {
    introPlayed = true;
    window.__neuralHeroIntroPlayed = true;
    try {
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch (_) {}
  }

  function updateIntroPhase(now) {
    if (reduceMotion) {
      introPhase = PHASE.idle;
      introT = 1;
      logPhase(introPhase);
      markIntroDone();
      return;
    }
    if (introPhase === PHASE.idle) {
      introT = 1;
      return;
    }
    // Clock starts only after first painted dispersed frame (set in canvasReady)
    if (!introStart) return;
    const elapsed = now - introStart;
    introT = clamp(elapsed / INTRO_MS, 0, 1);

    let next = introPhase;
    if (elapsed < INTRO_HOLD) next = PHASE.dispersed;
    else if (elapsed < INTRO_ASSEMBLE_END) next = PHASE.assembling;
    else if (elapsed < INTRO_FORM_END) next = PHASE.forming;
    else if (elapsed < INTRO_MS) next = PHASE.revealed;
    else {
      next = PHASE.idle;
      introT = 1;
      settlePulse = 1;
      markIntroDone();
    }
    if (next !== introPhase) {
      introPhase = next;
      logPhase(introPhase);
    }
  }

  window.__neuralIntroDebug = () => ({
    phase: introPhase,
    introT,
    introStart,
    log: introLog.slice(),
    played: introPlayed,
    forceIntro,
  });

  rebuildParticles(false);
  let lastBudget = particleBudget();

  function spawnOnFilament(fi, fromEnd) {
    if (reduceMotion || pulses.length > 18 || fi === undefined || fi < 0) return;
    if (introPhase === PHASE.dispersed || introPhase === PHASE.assembling) return;
    const f = filaments[fi];
    if (!f || (f.kind === "support" && rand() > 0.28)) return;
    pulses.push({
      f: fi,
      t: fromEnd === "to" ? 1 : 0,
      dir: fromEnd === "to" ? -1 : 1,
      sp: 0.26 + rand() * 0.48,
      bright: 0.45 + rand() * 0.4,
    });
}

function roundRect(x, y, w, h, r) {
  ctx.beginPath();
  if (ctx.roundRect) ctx.roundRect(x, y, w, h, r);
  else ctx.rect(x, y, w, h);
}

  function rectsOverlap(a, b, pad) {
    return !(
      a.x + a.w + pad < b.x ||
      b.x + b.w + pad < a.x ||
      a.y + a.h + pad < b.y ||
      b.y + b.h + pad < a.y
    );
  }

  function project(x, y, z, cY, sY, cX, sX, ox, oy, R) {
    const x1 = x * cY + z * sY;
    const z1 = -x * sY + z * cY;
    const y1 = y * cX - z1 * sX;
    const z2 = y * sX + z1 * cX;
    const s = FOCAL / (FOCAL + z2);
    return {
      sx: ox + x1 * R * s,
      sy: oy + y1 * R * s,
      s,
      depth: z2,
      f: Math.min(1, Math.max(0, (FOCAL * 0.55 - z2) / (FOCAL * 1.15))),
    };
  }

  function assemblePoint(p, progress) {
    const local = clamp((progress - p.delay) / Math.max(0.001, 1 - p.delay * 0.5), 0, 1);
    const e = easeOutCubic(local);
    const bend = Math.sin(Math.PI * e);
    const { u, v } = orthonormalBasis(norm3(p.tx || 0.01, p.ty || 0.01, p.tz || 0.01));
    const bx = u[0] * (p.bendU || 0) + v[0] * (p.bendV || 0);
    const by = u[1] * (p.bendU || 0) + v[1] * (p.bendV || 0);
    const bz = u[2] * (p.bendU || 0) + v[2] * (p.bendV || 0);
    p.x = lerp(p.sx, p.tx, e) + bx * bend;
    p.y = lerp(p.sy, p.ty, e) + by * bend;
    p.z = lerp(p.sz, p.tz, e) + bz * bend;
    return e;
  }

  function drawAtmosphere(ox, oy, R, c, globalOp) {
    // Edge veil only — dark: tight wine pocket, no lilac bloom
    const light = dark < 0.5;
    const halo = ctx.createRadialGradient(ox, oy, R * 0.62, ox, oy, R * (light ? 1.22 : 1.12));
    halo.addColorStop(0, rgba(c.mauve, 0));
    halo.addColorStop(0.52, rgba(c.mauve, (light ? 0.05 : 0.006) * globalOp));
    halo.addColorStop(0.82, rgba(c.lavender, (light ? 0.08 : 0.01) * globalOp));
    halo.addColorStop(1, rgba(c.glassEdge, 0));
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(ox, oy, R * (light ? 1.22 : 1.12), 0, Math.PI * 2);
    ctx.fill();
  }

  function strokeFiber(proj, f, midF, alpha, c, hot) {
    if (proj.length < 2 || alpha < 0.006) return;
    const light = dark < 0.5;
    const w =
      (hot ? f.w * 1.1 : f.w) * (0.35 + 0.65 * midF) * (light ? 0.95 : 0.4);

    const drawPath = () => {
      ctx.beginPath();
      for (let k = 0; k < proj.length; k++) {
        const p = proj[k];
        if (k) ctx.lineTo(p.sx, p.sy);
        else ctx.moveTo(p.sx, p.sy);
      }
    };

    if (light) {
      // Single dusty-mauve hairline only — no ribbon glow
      drawPath();
      ctx.strokeStyle = rgba(
        hot ? c.fiberCore : c.fiber,
        Math.min(hot ? 0.72 : 0.5, alpha * (hot ? 1.05 : 0.85))
      );
      ctx.lineWidth = Math.max(0.45, w);
      ctx.stroke();
      return;
    }

    // Dark: soft veil + hairline core (still delicate)
    drawPath();
    ctx.strokeStyle = rgba(c.fiberSoft, alpha * 0.12);
    ctx.lineWidth = Math.max(0.3, w * 1.7);
    ctx.stroke();

    drawPath();
    ctx.strokeStyle = rgba(
      hot || midF > 0.55 ? c.fiberCore : c.fiber,
      Math.min(0.5, alpha * 0.5)
    );
    ctx.lineWidth = Math.max(0.28, w);
    ctx.stroke();
  }

  function labelMetrics(n, lead) {
    const txt = n.en;
    const scale = mobile ? 0.86 : 1;
    const px = (lead ? 12.5 : 11.5) * scale;
  ctx.font = `500 ${px}px ${fontFam}`;
    const tw = ctx.measureText(txt).width;
    // Generous hit pad only — no visual container
    const padX = Math.max(6, px * 0.35);
    const padY = Math.max(5, px * 0.42);
    const w = tw + padX * 2;
    const h = px + padY * 2;
    return { txt, px, tw, w, h, padX, padY };
  }

  function placeAnchoredRect(center, w, h) {
    const padX = mobile ? 14 : 24;
    const padTop = mobile ? Math.max(56, H * 0.1) : Math.max(64, H * 0.1);
    const padBottom = mobile ? Math.max(148, H * 0.3) : Math.max(108, H * 0.2);
    const x = clamp(center.x - w / 2, padX, Math.max(padX, W - padX - w));
    const y = clamp(center.y - h * 0.5, padTop, Math.max(padTop, H - padBottom - h));
    return { x, y, w, h };
  }

  function placeLabelRect(n, w, h) {
    const dx = n.sx - cx;
    const dy = n.sy - (n._cy || n.sy);
    const len = Math.hypot(dx, dy) || 1;
    const push = (mobile ? 3 : 6) + (mobile ? 3.5 : 5) * n.s;
    let x = n.sx + (dx / len) * push - w / 2;
    let y = n.sy + (dy / len) * push - h * 0.35;
    if (mobile) {
      // Keep full label inside the phone viewport (no horizontal clip)
      const padX = 8;
      const padTop = Math.max(52, H * 0.08);
      const padBottom = Math.max(150, H * 0.3);
      const maxW = Math.max(40, W - padX * 2);
      if (w > maxW) {
        x = padX;
      } else {
        x = clamp(x, padX, W - padX - w);
      }
      y = clamp(y, padTop, Math.max(padTop, H - padBottom - h));
    }
    return { x, y, w, h };
  }

  /* Soft dust mute near label glyphs — elliptical falloff, never a hard cutout */
  function labelParticleMute(sx, sy) {
    let mute = 1;
    for (let i = 0; i < nodes.length; i++) {
      const r = nodes[i].rect;
      if (!r) continue;
      const lx = r.x + r.w * 0.5;
      const ly = r.y + r.h * 0.5;
      const nx = (sx - lx) / Math.max(12, r.w * 0.5);
      const ny = (sy - ly) / Math.max(8, r.h * 0.55);
      const d = Math.hypot(nx, ny);
      if (d < 1.25) {
        const m = smoothstep(0.2, 1.25, d);
        // Keep faint dust through the text area — readability without a void
        mute = Math.min(mute, 0.28 + 0.72 * m);
      }
    }
    return mute;
  }

  function drawLabel(n, alpha, lineT, c, layout) {
    const lead = !!(layout && layout.lead);
    const { txt, px, tw, w, h } = labelMetrics(n, lead);
    const { x, y } = layout && layout.center
      ? placeAnchoredRect(layout.center, w, h)
      : placeLabelRect(n, w, h);
    if (!layout || layout.hit !== false) n.rect = { x, y, w, h };
    else n.rect = null;
    const light = dark < 0.5;
    const cxL = x + w / 2;
    const ty = y + h / 2 + 0.2;
    const ind = clamp(lineT, 0, 1);
    const ease = ind * ind * (3 - 2 * ind);

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.direction = "ltr";
    ctx.font = `500 ${px}px ${fontFam}`;

    ctx.fillStyle = rgba(c.text, alpha * (0.92 + 0.08 * ease));
    ctx.fillText(txt, cxL, ty);

    // Thin editorial indicator — grows from center, fades on leave
    if (ease > 0.01) {
      const half = (tw * 0.5) * ease;
      const ly = ty + px * 0.58;
      // Dark: muted mauve + restrained ivory veil. Light: dusty burgundy/mauve.
      const lineCol = light ? c.mauve : c.mauve;
      const softCol = light ? c.lavender : c.cream;

      // Soft luminous veil around the hairline
      const veil = ctx.createLinearGradient(cxL - half - 6, ly, cxL + half + 6, ly);
      veil.addColorStop(0, rgba(softCol, 0));
      veil.addColorStop(0.5, rgba(softCol, (light ? 0.14 : 0.06) * ease * alpha));
      veil.addColorStop(1, rgba(softCol, 0));
      ctx.strokeStyle = veil;
      ctx.lineWidth = light ? 2.2 : 2.4;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(cxL - half, ly);
      ctx.lineTo(cxL + half, ly);
  ctx.stroke();

      // Precise thin accent line
      ctx.strokeStyle = rgba(lineCol, (light ? 0.78 : 0.7) * ease * alpha);
      ctx.lineWidth = light ? 0.8 : 0.85;
      ctx.beginPath();
      ctx.moveTo(cxL - half, ly);
      ctx.lineTo(cxL + half, ly);
      ctx.stroke();
      ctx.lineCap = "butt";
    }
  }

  function hitTestSkills(x, y) {
    // Prefer actual label text bounds (padded) — stable, no flicker
    let labelHit = -1;
    for (let i = 0; i < NODES.length; i++) {
      const rect = nodes[i].rect;
      if (!rect) continue;
      if (x >= rect.x && x <= rect.x + rect.w && y >= rect.y && y <= rect.y + rect.h) {
        return i;
      }
    }
    // Secondary: skill junction proximity (existing interaction architecture)
    let hit = -1;
    let best = Infinity;
    const nodeRadius = mobile ? 32 : 24;
    for (let i = 0; i < NODES.length; i++) {
      const n = nodes[i];
      const d = Math.hypot(x - n.sx, y - n.sy);
      if (d < nodeRadius * (n.s || 1) && d < best && n.f > 0.12) {
        best = d;
        hit = i;
      }
    }
    return hit !== -1 ? hit : labelHit;
  }

  function selectSkillAt(clientX, clientY) {
    const r = canvas.getBoundingClientRect();
    const x = clientX - r.left;
    const y = clientY - r.top;
    const hit = hitTestSkills(x, y);
    pinned = hit === pinned ? -1 : hit;
    if (pinned >= 0) {
      nodes[pinned].fire = 1;
      const opts = adj[pinned];
      if (opts.length) spawnOnFilament(opts[(rand() * opts.length) | 0], "from");
    }
    return { hit, x, y, over: hit >= 0 || hitTestSphereBody(x, y) };
  }

  /* Touch: tap selects skills; drag/scroll does not. Suppress the follow-up click. */
  let touchTap = null;
  let touchHandled = false;
  function applyTouchSphereTap(result) {
    if (usesFineHover()) return;
    if (result.over) {
      labelsPinned = true;
      setLabelsWanted(true);
      showMobileFocusHint();
    } else {
      labelsPinned = false;
      setLabelsWanted(false);
      hideFocusHintImmediate();
    }
  }

  function onClick(e) {
    if (touchHandled) {
      touchHandled = false;
      return;
    }
    if (isInteractiveTarget(e.target)) return;
    const result = selectSkillAt(e.clientX, e.clientY);
    applyTouchSphereTap(result);
  }
  HERO.addEventListener("click", onClick);

  function onPointerDown(e) {
    if (e.pointerType !== "touch" && e.pointerType !== "pen") return;
    if (isInteractiveTarget(e.target)) {
      touchTap = null;
      return;
    }
    touchTap = { x: e.clientX, y: e.clientY, id: e.pointerId };
  }
  function onPointerUp(e) {
    if (!touchTap || touchTap.id !== e.pointerId) return;
    const dx = e.clientX - touchTap.x;
    const dy = e.clientY - touchTap.y;
    touchTap = null;
    if (Math.hypot(dx, dy) > 14) return;
    if (isInteractiveTarget(e.target)) return;
    const result = selectSkillAt(e.clientX, e.clientY);
    applyTouchSphereTap(result);
    touchHandled = true; // suppress the synthetic click that would double-toggle
  }
  function onPointerCancel() {
    touchTap = null;
  }
  HERO.addEventListener("pointerdown", onPointerDown, { passive: true });
  HERO.addEventListener("pointerup", onPointerUp, { passive: true });
  HERO.addEventListener("pointercancel", onPointerCancel, { passive: true });

  // Outside the sphere / on other chrome: dismiss mobile hint + pinned labels
  function onDocPointerDown(e) {
    if (usesFineHover()) return;
    if (HERO.contains(e.target) && !isInteractiveTarget(e.target)) return;
    labelsPinned = false;
    setLabelsWanted(false);
    if (focusHintVisible) hideFocusHintImmediate();
  }
  document.addEventListener("pointerdown", onDocPointerDown, { passive: true, capture: true });

  // Desktop: clear hover when the pointer leaves the hero
  function onHeroPointerLeave(e) {
    if (!usesFineHover()) return;
    if (e.relatedTarget && HERO.contains(e.relatedTarget)) return;
    pointer.x = -999;
    pointer.y = -999;
    if (!heroKeyboardFocus) setLabelsWanted(false);
    syncDesktopFocusHint(false);
  }
  HERO.addEventListener("pointerleave", onHeroPointerLeave);

  // Keyboard: reveal while an interactive control inside the hero is focused
  function syncHeroKeyboardFocus() {
    const el = document.activeElement;
    if (!el || el === document.body || el === document.documentElement) {
      heroKeyboardFocus = false;
      return;
    }
    if (!HERO.contains(el)) {
      heroKeyboardFocus = false;
      return;
    }
    heroKeyboardFocus = typeof el.matches === "function"
      ? el.matches("a,button,input,textarea,select,[tabindex]:not([tabindex='-1'])")
      : true;
  }
  function onHeroFocusIn() {
    syncHeroKeyboardFocus();
    if (heroKeyboardFocus && (introPhase === PHASE.idle || introPhase === PHASE.revealed)) {
      setLabelsWanted(true);
    }
  }
  function onHeroFocusOut() {
    requestAnimationFrame(() => {
      syncHeroKeyboardFocus();
      if (heroKeyboardFocus) return;
      if (usesFineHover()) {
        if (pointer.x < -900 || !pointerOverSphereOrLabels(pointer.x, pointer.y)) {
          setLabelsWanted(false);
        }
      } else if (!labelsPinned) {
        setLabelsWanted(false);
      }
    });
  }
  HERO.addEventListener("focusin", onHeroFocusIn);
  HERO.addEventListener("focusout", onHeroFocusOut);

function frame(now) {
    if (disposed) return;
    raf = requestAnimationFrame(frame);
    if (!visible || document.hidden) {
      last = now;
      return;
    }

    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!reduceMotion) t += dt;

    const budget = particleBudget();
    const lightFieldNow = !isDark();
    if (lightFieldNow !== lastLightField || Math.abs(budget - lastBudget) > 280) {
      lastLightField = lightFieldNow;
      lastBudget = budget;
      rebuildParticles(true);
    }

    fontFam = readLabelFont();

  dark += (darkT - dark) * 0.08;
  const c = {};
  for (const k in PAL) c[k] = mix3(PAL[k].l, PAL[k].d, dark);

    updateIntroPhase(now);

    // Assembly progress mapped to intro clock
    let assemble = 0;
    if (!introStart || introPhase === PHASE.dispersed) assemble = 0;
    else if (introPhase === PHASE.assembling) {
      assemble = easeInOutCubic(
        smoothstep(INTRO_HOLD, INTRO_ASSEMBLE_END, (now - introStart) || 0)
      );
    } else if (introPhase === PHASE.forming) {
      assemble =
        0.88 + 0.12 * smoothstep(INTRO_ASSEMBLE_END, INTRO_FORM_END - 200, (now - introStart) || 0);
    } else {
      assemble = 1;
    }

    const fiberReveal =
      introPhase === PHASE.dispersed
        ? 0
        : introPhase === PHASE.assembling
          ? smoothstep(0.55, 1, assemble) * 0.35
          : smoothstep(0.35, 0.95, introT);
    const introLabelReady =
      introPhase === PHASE.idle || introPhase === PHASE.revealed
        ? smoothstep(0.78, 0.96, introT)
        : 0;
    // Interaction gate (hover / tap / keyboard) — labels stay hidden until then
    const labelTarget = labelsWanted && introLabelReady > 0.02 ? 1 : 0;
    if (reduceMotion) {
      labelsRevealT = labelTarget;
    } else {
      const rate = labelTarget > labelsRevealT ? 6.2 : 8.4;
      labelsRevealT += (labelTarget - labelsRevealT) * Math.min(1, dt * rate);
      if (labelsRevealT < 0.002) labelsRevealT = 0;
      if (labelsRevealT > 0.998) labelsRevealT = 1;
    }
    const labelReveal = introLabelReady * labelsRevealT;
    const rotBlend = introPhase === PHASE.idle ? 1 : smoothstep(0.75, 1, introT);
    const particleOp = 0.5 + 0.5 * smoothstep(0.05, 0.5, introT);

    if (settlePulse > 0) settlePulse = Math.max(0, settlePulse - dt * 1.1);

    const heroRect = HERO.getBoundingClientRect();
    const prog = Math.min(1, Math.max(0, -heroRect.top / Math.max(heroRect.height * 0.7, 1)));
    const globalOp = (1 - prog * prog) * (mobile ? 0.8 : 1);
  ctx.clearRect(0, 0, W, H);
  if (globalOp < 0.01) {
      if (focusHintVisible) hideFocusHintImmediate();
      if (labelsWanted || labelsRevealT > 0) {
        labelsPinned = false;
        clearLabelsLeaveTimer();
        labelsWanted = false;
        labelsRevealT = 0;
      }
      return;
    }

    let R;
    let tx;
    let ty;
    if (mobile) {
      // Proportional sphere that leaves margin for labels inside the phone viewport
      R = Math.min(W * 0.33, H * 0.28) * SIZE;
      tx = W / 2;
      ty = Math.min(H * 0.42, H - R - Math.max(140, H * 0.26));
    } else {
      R = Math.min(H * 0.34, W * 0.24) * SIZE;
      tx = W / 2;
      ty = H * 0.52;
    }
    cx = cx === null ? tx : cx + (tx - cx) * 0.06;
    const cy = ty - prog * 28;
    sphereCy = cy;
    sphereR = R;

    if (!reduceMotion) {
      mouseS.x += (mouse.x - mouseS.x) * 0.03;
      mouseS.y += (mouse.y - mouseS.y) * 0.03;
    } else {
      mouseS.x = 0;
      mouseS.y = 0;
    }

    const ay =
      reduceMotion || introPhase === PHASE.dispersed
        ? 0.55
        : 0.55 + (t * ROTATE_SPEED + mouseS.x * 0.22) * rotBlend;
    const ax = reduceMotion ? 0.22 : 0.16 + mouseS.y * 0.11 * rotBlend;
    const cY = Math.cos(ay);
    const sY = Math.sin(ay);
    const cX = Math.cos(ax);
    const sX = Math.sin(ax);

    if (introPhase !== PHASE.idle && !reduceMotion) {
      for (const n of nodes) assemblePoint(n, assemble);
      for (const p of particles) assemblePoint(p, assemble * (0.82 + p.speed * 0.14));
    } else {
  for (const n of nodes) {
        n.x = n.tx;
        n.y = n.ty;
        n.z = n.tz;
      }
      for (const p of particles) {
        const wob = reduceMotion ? 0 : Math.sin(t * 0.65 + p.phase) * p.wobble;
        const wob2 = reduceMotion ? 0 : Math.cos(t * 0.5 + p.phase * 1.25) * p.wobble * 0.65;
        p.x = p.tx + wob;
        p.y = p.ty + wob2;
        p.z = p.tz + wob * 0.45;
      }
    }

    for (const n of nodes) {
      const p = project(n.x, n.y, n.z, cY, sY, cX, sX, cx, cy, R);
      n.sx = p.sx;
      n.sy = p.sy;
      n.s = p.s;
      n.depth = p.depth;
      n.f = p.f;
      n._cy = cy;
      // Keep prior-frame n.rect for hit-testing until labels redraw
      if (!reduceMotion) n.fire = Math.max(0, n.fire - dt * 1.45);
      else n.fire = 0;
    }

  hover = -1;
    if (!reduceMotion && (introPhase === PHASE.idle || introPhase === PHASE.revealed)) {
      hover = hitTestSkills(pointer.x, pointer.y);
    }

    const focus = hover >= 0 ? hover : pinned;

    // Smooth editorial indicator — center-out grow / fade on leave
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      const target = i === focus ? 1 : 0;
      const cur = n.lineT || 0;
      const rate = target > cur ? 9.5 : 7.2;
      n.lineT = cur + (target - cur) * Math.min(1, dt * rate);
      if (n.lineT < 0.002) n.lineT = 0;
      if (n.lineT > 0.998) n.lineT = 1;
    }
    const related = new Set();
    const relatedFilaments = new Set();
    if (focus >= 0) {
      related.add(focus);
      adj[focus].forEach((fi) => {
        relatedFilaments.add(fi);
        const f = filaments[fi];
        if (f.from >= 0) related.add(f.from);
        if (f.to >= 0) related.add(f.to);
      });
      (NODES[focus].links || []).forEach((linkId) => {
        const j = idIndex[linkId];
        if (j !== undefined) related.add(j);
      });
    }

    drawAtmosphere(cx, cy, R, c, globalOp * (0.4 + 0.6 * Math.max(fiberReveal, particleOp * 0.5)));

    if (!reduceMotion && (introPhase === PHASE.forming || introPhase === PHASE.revealed || introPhase === PHASE.idle)) {
      spawnTimer -= dt;
  if (spawnTimer <= 0) {
        spawnTimer = 0.32 + rand() * 0.4;
        if (pulses.length < 11) {
          const meaningful = [];
          for (let i = 0; i < filaments.length; i++) {
            if (filaments[i].kind === "domain" || filaments[i].kind === "cross") meaningful.push(i);
          }
          if (meaningful.length) {
            spawnOnFilament(meaningful[(rand() * meaningful.length) | 0], rand() < 0.5 ? "from" : "to");
          }
        }
      }
      if (focus >= 0) {
    hoverTimer -= dt;
        if (hoverTimer <= 0) {
          hoverTimer = 0.26;
          nodes[focus].fire = 1;
          const opts = adj[focus].filter((fi) => filaments[fi].kind !== "support" || rand() < 0.3);
          if (opts.length) spawnOnFilament(opts[(rand() * opts.length) | 0], "from");
        }
      }
    }

    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    /* particles — edge-lit, fine */
    const pCount = particles.length;
    while (scratchProj.length < pCount) scratchProj.push({ i: 0, depth: 0, sx: 0, sy: 0, s: 0, f: 0 });
    for (let i = 0; i < pCount; i++) {
      const p = particles[i];
      const pr = project(p.x, p.y, p.z, cY, sY, cX, sX, cx, cy, R);
      const sp = scratchProj[i];
      sp.i = i;
      sp.depth = pr.depth;
      sp.sx = pr.sx;
      sp.sy = pr.sy;
      sp.s = pr.s;
      sp.f = pr.f;
    }
    scratchProj.length = pCount;
    scratchProj.sort((a, b) => a.depth - b.depth);

    // Fine dust-like particle field — delicate points, restrained edge light (previous character)
    const light = dark < 0.5;
    const lightBoost = light ? (mobile ? 5.8 : 4.4) : 1;
    const edgeShimmer = introPhase === PHASE.idle || introPhase === PHASE.revealed ? 1 : 0.7;

    for (let k = 0; k < pCount; k++) {
      const sp = scratchProj[k];
      const p = particles[sp.i];
      const relatedP = focus < 0 || p.skillId < 0 || related.has(p.skillId);
      const dim = focus >= 0 && !relatedP ? 0.12 : 1;

      // Edge-focused illumination: shell brighter, center quieter
      const edge = smoothstep(0.48, 0.98, p.radial || 0);
      const centerMute = light ? 0.08 + 0.92 * edge : 0.08 + 0.92 * edge;
      const layerMul =
        p.layer === 0
          ? light
            ? 1.55
            : 1.2
          : p.layer === 1
            ? light
              ? 0.95
              : 0.85
            : light
              ? 0.22
              : 0.32;
      const shimmer =
        edge > 0.62
          ? 1 + 0.16 * edgeShimmer * Math.sin(t * 2.4 + p.phase) * edge
          : 1;

      let a =
        (light ? 0.12 : 0.11) +
        (light ? 0.86 : 0.92) * sp.f;
      a *= p.bright * dim * layerMul * centerMute * particleOp * globalOp * lightBoost * shimmer;
      // Light: lift dusty-mauve perimeter dust (organic luminous edge, not LED dots)
      if (light && edge > 0.5) a = Math.min(1, a * (1.45 + 0.55 * edge));
      if (light && p.layer === 0) a = Math.min(1, a * 1.35);
      // Dark: soft ivory lift on shell only
      if (!light && edge > 0.6) a = Math.min(1, a * (1.32 + 0.38 * edge));
      if (!light && p.layer === 0) a = Math.min(1, a * 1.16);
      if (focus >= 0 && p.skillId === focus) a = Math.min(1, a * 1.7 + 0.06);
      // Soft elliptical clearance around label glyphs (no hard cutout)
      a *= labelParticleMute(sp.sx, sp.sy);
      if (a < (light ? 0.035 : 0.02)) continue;

      // Soft containment: fade outside the spherical visual area
      const dist = Math.hypot(sp.sx - cx, sp.sy - cy) / R;
      if (dist > 0.92) a *= Math.max(0, 1 - (dist - 0.92) / 0.28);
      if (dist > 1.12) continue;
      if (a < (light ? 0.028 : 0.016)) continue;

      // Same fine dust scale in both themes — never enlarge for visibility
      const sizeMul = light ? (mobile ? 0.95 : 0.88) : 0.9;
      const rad = Math.max(
        light ? (mobile ? 0.32 : 0.26) : 0.2,
        p.size * sp.s * (0.5 + 0.38 * sp.f) * sizeMul
      );
      const col = light
        ? edge > 0.72 && sp.f > 0.4
          ? c.particleEdge
          : edge > 0.55
            ? c.mauve
            : sp.f > 0.48
              ? c.particle
              : c.particleSoft
        : edge > 0.72 && sp.f > 0.4
          ? c.particleEdge
          : sp.f > 0.48
            ? c.particle
            : c.particleSoft;

      // Dark: rare soft ivory shimmer on selected edge particles (restrained)
      if (!light && edge > 0.74 && rad > 0.32 && sp.f > 0.4 && p.bright > 0.75) {
        const glowR = rad * 1.55;
        const g = ctx.createRadialGradient(sp.sx, sp.sy, 0, sp.sx, sp.sy, glowR);
        g.addColorStop(0, rgba(c.particleEdge, Math.min(0.9, a * 0.85)));
        g.addColorStop(0.45, rgba(c.cream, a * 0.35));
        g.addColorStop(1, rgba(col, 0));
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(sp.sx, sp.sy, glowR, 0, Math.PI * 2);
        ctx.fill();
      }

      // Fine dust core — soft atmospheric point, not a bright LED
      ctx.fillStyle = rgba(col, Math.min(1, a));
      ctx.beginPath();
      ctx.arc(sp.sx, sp.sy, rad, 0, Math.PI * 2);
      ctx.fill();
    }

    /* fibers */
    if (fiberReveal > 0.02) {
      const filOrder = filaments.map((f, i) => {
        let z = 0;
        const pts = f.pts;
        for (let j = 0; j < pts.length; j++) {
          const pt = pts[j];
          const x1 = pt[0] * cY + pt[2] * sY;
          const z1 = -pt[0] * sY + pt[2] * cY;
          z += pt[1] * sX + z1 * cX;
        }
        return { i, z: z / pts.length };
      });
      filOrder.sort((a, b) => a.z - b.z);

      for (const { i: fi } of filOrder) {
        const f = filaments[fi];
        const hot = focus >= 0 && relatedFilaments.has(fi);
        const dim = focus >= 0 && !hot ? 0.1 : 1;
        const proj = f.pts.map((pt) => project(pt[0], pt[1], pt[2], cY, sY, cX, sX, cx, cy, R));
        const midF = proj.reduce((s, p) => s + p.f, 0) / proj.length;
        const mid = proj[(proj.length / 2) | 0];
        const dist = Math.hypot(mid.sx - cx, mid.sy - cy) / R;
        if (dist > 1.08) continue;
        let edgeFade = 1;
        if (dist > 0.88) edgeFade = Math.max(0, 1 - (dist - 0.88) / 0.28);
        // Prefer fibers nearer the shell
        const shellBias = 0.55 + 0.45 * clamp(dist / 0.85, 0, 1);
        const kindMul = f.kind === "domain" ? 1 : f.kind === "cross" ? 0.35 : 0.18;
        // Connections secondary — whisper in light, rise only when hot
        let a =
          ((light ? 0.02 : 0.028) + (light ? 0.12 : 0.22) * midF) *
          f.bright *
          kindMul *
          dim *
          edgeFade *
          shellBias *
          globalOp *
          fiberReveal *
          (light ? 0.55 : 0.7);
        if (hot) a = Math.min(light ? 0.4 : 0.7, a * 2.8 + 0.04);
        if (f.kind === "support" && focus < 0) continue;
        if (f.kind === "cross" && focus < 0) continue;
        strokeFiber(proj, f, midF, a, c, hot);
      }
    }

    /* pulses */
    if (!reduceMotion) {
  for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        const f = filaments[p.f];
        if (!f) {
      pulses.splice(i, 1);
      continue;
    }
        p.t += dt * p.sp * p.dir;
        if (p.t >= 1 || p.t <= 0) {
          const end = p.dir > 0 ? f.to : f.from;
          if (end >= 0) {
            nodes[end].fire = Math.max(nodes[end].fire, 0.85);
            if (rand() < 0.4) {
              const nextOpts = adj[end].filter((fi) => fi !== p.f);
              if (nextOpts.length) {
                const ni = nextOpts[(rand() * nextOpts.length) | 0];
                const nf = filaments[ni];
                spawnOnFilament(ni, nf.from === end ? "from" : "to");
              }
            }
          }
          pulses.splice(i, 1);
          continue;
        }
        const pts = f.pts;
        const idxSeg = Math.min(pts.length - 2, Math.floor(p.t * (pts.length - 1)));
        const local = p.t * (pts.length - 1) - idxSeg;
        const A = pts[idxSeg];
        const B = pts[idxSeg + 1];
        const P = project(
          lerp(A[0], B[0], local),
          lerp(A[1], B[1], local),
          lerp(A[2], B[2], local),
          cY,
          sY,
          cX,
          sX,
          cx,
          cy,
          R
        );
        const rad = (0.55 + p.bright * 0.7) * P.s * (light ? 0.7 : 1.12);
        const g = ctx.createRadialGradient(P.sx, P.sy, 0, P.sx, P.sy, rad * 1.7);
        g.addColorStop(0, rgba(c.particleEdge, (light ? 0.78 : 0.88) * p.bright * globalOp));
        g.addColorStop(0.35, rgba(c.cream, (light ? 0.42 : 0.48) * p.bright * globalOp));
        g.addColorStop(1, rgba(c.lavender, 0));
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(P.sx, P.sy, rad * 1.7, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    /* junctions — tiny skill anchors, not chunky nodes */
    const jOrder = nodes.map((_, i) => i).sort((a, b) => nodes[a].depth - nodes[b].depth);
    for (const i of jOrder) {
      const n = nodes[i];
      const isRelated = focus < 0 || related.has(i) || (n.parent >= 0 && related.has(n.parent));
      const dim = focus >= 0 && !isRelated ? 0.12 : 1;
      const edge = smoothstep(0.4, 0.9, n.radial || 0.85);
      const alpha =
        ((light ? 0.1 : 0.08) + (light ? 0.7 : 0.7) * n.f) *
        dim *
        globalOp *
        particleOp *
        (0.35 + 0.65 * edge) *
        (light ? 1.1 : 1);
      if (alpha < (light ? 0.03 : 0.02)) continue;
      const base = n.skill ? 0.85 : 0.38;
      const r = base * n.s * (1 + n.fire * 0.4) * (i === focus ? 1.25 : 1);

      if (n.skill && (n.fire > 0.05 || i === focus)) {
        const glow = (0.05 + n.fire * 0.22 + settlePulse * 0.1 * edge) * (i === focus ? 1 : 0.65);
        const g = ctx.createRadialGradient(n.sx, n.sy, 0, n.sx, n.sy, r * 2.2);
        g.addColorStop(0, rgba(light ? c.mauve : c.cream, glow * alpha * (light ? 0.32 : 0.4)));
        g.addColorStop(0.55, rgba(c.mauve, glow * alpha * 0.28));
        g.addColorStop(1, rgba(c.lavender, 0));
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(n.sx, n.sy, r * 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = rgba(c.junction, alpha * (n.skill ? 0.9 : 0.45));
      ctx.beginPath();
      ctx.arc(n.sx, n.sy, r, 0, Math.PI * 2);
      ctx.fill();
    }

    if (settlePulse > 0.02) {
      const ringR = R * (0.4 + (1 - settlePulse) * 0.7);
      ctx.beginPath();
      ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
      ctx.strokeStyle = rgba(c.cream, settlePulse * 0.18 * globalOp);
      ctx.lineWidth = 1.1;
      ctx.stroke();
    }

    /* Three curated labels on fixed anchors. One word crossfades every few seconds.
       Hidden until sphere hover (desktop) / tap (touch) / keyboard focus in hero. */
    for (const n of nodes) n.rect = null;
    if (labelReveal > 0.02 && (introPhase === PHASE.idle || introPhase === PHASE.revealed)) {
      if (!reduceMotion && labelsRevealT > 0.35) {
        const slot = labelSlots[labelSwapSlot];
        if (slot.incoming < 0) {
          labelElapsed += dt;
          if (labelElapsed >= LABEL_HOLD) {
            const held = new Set(
              labelSlots.map((s, i) => (i === labelSwapSlot ? -1 : s.idx))
            );
            let incoming = (slot.idx + 1) % CURATED_IDS.length;
            let guard = 0;
            while (held.has(incoming) && guard++ < CURATED_IDS.length) {
              incoming = (incoming + 1) % CURATED_IDS.length;
            }
            slot.incoming = incoming;
            slot.fade = 0;
            labelElapsed = 0;
          }
        } else {
          slot.fade = Math.min(1, slot.fade + dt / LABEL_FADE);
          if (slot.fade >= 1) {
            slot.idx = slot.incoming;
            slot.incoming = -1;
            slot.fade = 1;
            labelSwapSlot = (labelSwapSlot + 1) % labelSlots.length;
            labelElapsed = 0;
          }
        }
      }

      const paint = (curatedIdx, alpha, lead, center, hit) => {
        if (alpha < 0.02 || curatedIdx < 0) return;
        const nodeIndex = idIndex[CURATED_IDS[curatedIdx]];
        const n = nodes[nodeIndex];
        if (!n) return;
        const boosted = focus === nodeIndex ? Math.min(0.94, alpha + 0.24) : alpha;
        drawLabel(n, boosted, focus === nodeIndex ? n.lineT || 0 : 0, c, {
          lead,
          center,
          hit,
        });
      };

      for (let si = 0; si < labelSlots.length; si++) {
        const slot = labelSlots[si];
        const anchor = LABEL_ANCHORS[si];
        // Staggered fade + light outward drift on reveal / hide
        let slotT = labelsRevealT;
        if (!reduceMotion) {
          slotT = clamp((labelsRevealT - si * LABEL_STAGGER) / Math.max(0.001, 1 - LABEL_STAGGER * 2), 0, 1);
          slotT = slotT * slotT * (3 - 2 * slotT);
        }
        const drift = reduceMotion ? 0 : (1 - slotT) * LABEL_DRIFT_PX;
        const ox = Math.sign(anchor.ax || 0.001) * drift;
        const oy = (anchor.ay < -0.4 ? -1 : anchor.ay > 0.15 ? 1 : 0) * drift * 0.55;
        const center = {
          x: cx + anchor.ax * R + ox,
          y: cy + anchor.ay * R + oy,
        };
        const lead = si === 1;
        const quiet = (lead ? 0.78 : 0.64) * globalOp * introLabelReady * slotT;
        if (quiet < 0.02) continue;
        if (slot.incoming >= 0) {
          const incomingHit = slot.fade >= 0.5;
          paint(slot.idx, quiet * (1 - slot.fade), lead, center, !incomingHit);
          paint(slot.incoming, quiet * slot.fade, lead, center, incomingHit);
        } else {
          paint(slot.idx, quiet, lead, center, true);
        }
      }
    }

    // Signal custom cursor to clear glyphs when the pointer is on label text
    let overLabel = false;
    for (let i = 0; i < nodes.length; i++) {
      const r = nodes[i].rect;
      if (!r) continue;
      if (
        pointer.x >= r.x &&
        pointer.x <= r.x + r.w &&
        pointer.y >= r.y &&
        pointer.y <= r.y + r.h
      ) {
        overLabel = true;
        break;
      }
    }
    if (overLabel) document.documentElement.dataset.skillHover = "1";
    else delete document.documentElement.dataset.skillHover;
    // Hit targets for cursor / pointer sync (canvas is aria-hidden)
    canvas.__skillRects = nodes.map((n) => n.rect).filter(Boolean);

    // Desktop: keep hint + labels lit across sphere ↔ label moves without flicker
    syncHeroKeyboardFocus();
    if (usesFineHover()) {
      const overFocus =
        (introPhase === PHASE.idle || introPhase === PHASE.revealed) &&
        pointer.x > -900 &&
        pointerOverSphereOrLabels(pointer.x, pointer.y);
      syncDesktopFocusHint(overFocus);
      syncLabelsInteraction(overFocus);
      if (overFocus) positionFocusHint();
    } else {
      syncLabelsInteraction(false);
    }

    // Reveal canvas after first dispersed paint, then start intro clock
    if (!canvasReady) {
      canvasReady = true;
      canvas.style.transition = "none";
      canvas.classList.add("is-ready");
      HERO.classList.add("has-electric-neural");
      // Force reflow so opacity applies before animation clock starts
      void canvas.offsetWidth;
      if (!introStart && introPhase !== PHASE.idle) {
        introStart = performance.now();
        logPhase(PHASE.dispersed);
      }
      requestAnimationFrame(() => {
        canvas.style.transition = "";
      });
    }
  }

  function dispose() {
    if (disposed) return;
    disposed = true;
    delete document.documentElement.dataset.skillHover;
    hideFocusHintImmediate();
    labelsPinned = false;
    clearLabelsLeaveTimer();
    setLabelsWanted(false);
    cancelAnimationFrame(raf);
    removeEventListener("pointermove", onPointer);
    HERO.removeEventListener("click", onClick);
    HERO.removeEventListener("pointerdown", onPointerDown);
    HERO.removeEventListener("pointerup", onPointerUp);
    HERO.removeEventListener("pointercancel", onPointerCancel);
    HERO.removeEventListener("pointerleave", onHeroPointerLeave);
    HERO.removeEventListener("focusin", onHeroFocusIn);
    HERO.removeEventListener("focusout", onHeroFocusOut);
    document.removeEventListener("pointerdown", onDocPointerDown, { capture: true });
    io.disconnect();
    ro.disconnect();
    themeObs.disconnect();
  }
  addEventListener("pagehide", dispose, { once: true });

  // Reduced-motion / already-played: show immediately assembled
  if (introPhase === PHASE.idle) {
    canvas.classList.add("is-ready");
    HERO.classList.add("has-electric-neural");
    canvasReady = true;
  }

  raf = requestAnimationFrame(frame);
})();
