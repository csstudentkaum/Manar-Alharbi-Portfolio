/* ══════════════════════════════════════════════════════════
   Portfolio localization (EN / AR)
   Storage key is independent from ANURA's anura-lang.
══════════════════════════════════════════════════════════ */
(function (global) {
  const STORAGE_KEY = "portfolio-lang";
  /* Single language-independent footer signature — never translated */
  const FOOTER_SIGNATURE = "Designed & Developed by Manar Alharbi";
  const ARABIC_INDIC = "٠١٢٣٤٥٦٧٨٩";
  const WESTERN_DIGITS = "0123456789";

  /**
   * Locale-aware display numeral formatting.
   * Arabic → Arabic-Indic digits + Arabic decimal/percent marks.
   * English → Western digits. Skips URLs, emails, and technical identifiers.
   * Already-Indic digits are left alone (no double conversion).
   */
  function formatLocaleNumerals(input, forceLang) {
    const s = String(input ?? "");
    if (!s) return s;
    const useAr = (forceLang || lang) === "ar";

    const slots = [];
    // Private-use tokens (no digits) so numeral conversion cannot corrupt placeholders.
    const protect = (text, re) =>
      text.replace(re, (match) => {
        const token = String.fromCharCode(0xe100 + slots.length);
        slots.push(match);
        return token;
      });

    let out = s;
    out = protect(out, /https?:\/\/[^\s<>"')\]]+/gi);
    out = protect(out, /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi);
    out = protect(out, /\bmAP@[\d.:]+\b/gi);
    out = protect(out, /\bYOLOv\d+\b/gi);
    out = protect(out, /\bResNet\d+\b/gi);
    out = protect(out, /\bEfficientNetV\d+[-\w]*/gi);
    out = protect(out, /\bGPT-?\d+[-\w]*/gi);
    // Model / tech IDs with mixed Latin letters + digits (keep Western digits)
    // e.g. Gemma-4-E2B-it, Gemma 4 E2B, Qwen 2.5 3B, Gemini 3.5 Flash-Lite
    out = protect(out, /\bGemma(?:[-\s]?\d+[-\w]*)+\b/gi);
    out = protect(out, /\bQwen(?:[-\s]?\d+(?:\.\d+)?[-\w]*)+\b/gi);
    out = protect(out, /\bGemini(?:[-\s]?\d+(?:\.\d+)?[-\w]*)+\b/gi);
    out = protect(out, /\b(?=[A-Za-z0-9._-]*[A-Za-z])(?=[A-Za-z0-9._-]*\d)[A-Za-z][A-Za-z0-9._-]*\b/g);
    out = protect(out, /\bv\d+(?:\.\d+)+\b/gi);
    out = protect(out, /\bMacro-?F1\b/gi);
    out = protect(out, /\bF1(?:-Score)?\b/gi);
    out = protect(out, /\bAUC-ROC\b/gi);
    out = protect(out, /\bIoU\b/gi);

    if (useAr) {
      out = out.replace(/[0-9]/g, (d) => ARABIC_INDIC[Number(d)]);
      out = out.replace(/([٠-٩])\.([٠-٩])/g, "$1٫$2");
      // Western thousands separators between digit groups → Arabic thousands mark
      out = out.replace(/([٠-٩]),(?=[٠-٩]{3}\b)/g, "$1٬");
      out = out.replace(/%/g, "٪");
    } else {
      out = out.replace(/[٠-٩]/g, (d) => WESTERN_DIGITS[ARABIC_INDIC.indexOf(d)]);
      out = out.replace(/٫/g, ".");
      out = out.replace(/٪/g, "%");
    }

    return out.replace(/[\uE100-\uE1FF]/g, (ch) => slots[ch.charCodeAt(0) - 0xe100] ?? "");
  }

  /* ── Centralized date formatting (EN full months + Western digits /
     AR month names + Arabic-Indic digits; en dash ranges; LTR-safe) ─ */
  const EN_DASH = "–";
  const MONTHS_EN = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];
  const MONTHS_AR = [
    "يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو",
    "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر",
  ];
  const MONTH_ALIAS = {
    jan: 0, january: 0,
    feb: 1, february: 1,
    mar: 2, march: 2,
    apr: 3, april: 3,
    may: 4,
    jun: 5, june: 5,
    jul: 6, july: 6,
    aug: 7, august: 7,
    sep: 8, sept: 8, september: 8,
    oct: 9, october: 9,
    nov: 10, november: 10,
    dec: 11, december: 11,
    يناير: 0, فبراير: 1, مارس: 2, أبريل: 3, ابريل: 3, مايو: 4,
    يونيو: 5, يوليو: 6, أغسطس: 7, اغسطس: 7, سبتمبر: 8,
    أكتوبر: 9, اكتوبر: 9, نوفمبر: 10, ديسمبر: 11,
  };
  const DATE_I18N_KEYS = new Set(["about.eduDate", "about.expDate"]);
  const RANGE_SPLIT = /\s*[–—−-]\s*/;
  const WESTERN_TO_INDIC = (s) =>
    String(s).replace(/[0-9]/g, (d) => ARABIC_INDIC[Number(d)]);
  const INDIC_TO_WESTERN = (s) =>
    String(s).replace(/[٠-٩]/g, (d) => WESTERN_DIGITS[ARABIC_INDIC.indexOf(d)]);

  function normalizeDigits(str) {
    return INDIC_TO_WESTERN(String(str ?? ""));
  }

  function monthIndex(name) {
    if (!name) return -1;
    const key = String(name).trim().toLowerCase();
    if (Object.prototype.hasOwnProperty.call(MONTH_ALIAS, key)) return MONTH_ALIAS[key];
    const arKey = String(name).trim();
    if (Object.prototype.hasOwnProperty.call(MONTH_ALIAS, arKey)) return MONTH_ALIAS[arKey];
    return -1;
  }

  function parseDatePart(raw) {
    const token = normalizeDigits(String(raw ?? "").trim()).replace(/,/g, " ").replace(/\s+/g, " ");
    if (!token) return null;

    // Year only: 2025
    let m = token.match(/^(\d{4})$/);
    if (m) return { year: Number(m[1]) };

    // Month Year: Sep 2025 | September 2025 | يناير 2025
    m = token.match(/^([A-Za-z\u0600-\u06FF]+)\s+(\d{4})$/);
    if (m) {
      const mi = monthIndex(m[1]);
      if (mi >= 0) return { month: mi, year: Number(m[2]) };
    }

    // Month Day Year: October 5 2026 | June 28 2026
    m = token.match(/^([A-Za-z\u0600-\u06FF]+)\s+(\d{1,2})\s+(\d{4})$/);
    if (m) {
      const mi = monthIndex(m[1]);
      if (mi >= 0) return { month: mi, day: Number(m[2]), year: Number(m[3]) };
    }

    // Day Month Year: 5 October 2026 | ٥ أكتوبر ٢٠٢٦ (after digit normalize)
    m = token.match(/^(\d{1,2})\s+([A-Za-z\u0600-\u06FF]+)\s+(\d{4})$/);
    if (m) {
      const mi = monthIndex(m[2]);
      if (mi >= 0) return { day: Number(m[1]), month: mi, year: Number(m[3]) };
    }

    // Month Day (year inherited from range end): October 5
    m = token.match(/^([A-Za-z\u0600-\u06FF]+)\s+(\d{1,2})$/);
    if (m) {
      const mi = monthIndex(m[1]);
      if (mi >= 0) return { month: mi, day: Number(m[2]) };
    }

    // Day Month (year inherited): 5 أكتوبر
    m = token.match(/^(\d{1,2})\s+([A-Za-z\u0600-\u06FF]+)$/);
    if (m) {
      const mi = monthIndex(m[2]);
      if (mi >= 0) return { day: Number(m[1]), month: mi };
    }

    return null;
  }

  function formatDatePart(part, forceLang) {
    if (!part) return "";
    const useAr = (forceLang || lang) === "ar";
    const year = useAr ? WESTERN_TO_INDIC(part.year) : String(part.year);

    if (part.month == null) {
      return year;
    }

    const monthName = useAr ? MONTHS_AR[part.month] : MONTHS_EN[part.month];

    if (part.day != null) {
      const day = useAr ? WESTERN_TO_INDIC(part.day) : String(part.day);
      // EN: Month Day, Year | AR: Day Month Year
      return useAr
        ? `${day} ${monthName} ${year}`
        : `${monthName} ${day}, ${year}`;
    }

    return `${monthName} ${year}`;
  }

  function formatDateRangeParts(start, end, forceLang) {
    if (!start) return "";
    if (!end) return formatDatePart(start, forceLang);

    const useAr = (forceLang || lang) === "ar";

    // Same year + both have days: "October 5 – December 5, 2026" / "٥ أكتوبر – ٥ ديسمبر ٢٠٢٦"
    if (
      start.day != null &&
      end.day != null &&
      start.month != null &&
      end.month != null &&
      start.year === end.year
    ) {
      const year = useAr ? WESTERN_TO_INDIC(start.year) : String(start.year);
      if (useAr) {
        return `${WESTERN_TO_INDIC(start.day)} ${MONTHS_AR[start.month]} ${EN_DASH} ${WESTERN_TO_INDIC(end.day)} ${MONTHS_AR[end.month]} ${year}`;
      }
      return `${MONTHS_EN[start.month]} ${start.day} ${EN_DASH} ${MONTHS_EN[end.month]} ${end.day}, ${year}`;
    }

    return `${formatDatePart(start, forceLang)} ${EN_DASH} ${formatDatePart(end, forceLang)}`;
  }

  /**
   * Format a single date or date range for the active (or forced) language.
   * Accepts English (or already-localized) human dates; preserves chronology.
   */
  function formatDateDisplay(input, forceLang) {
    const raw = normalizeDigits(String(input ?? "").trim());
    if (!raw) return "";

    // "October 5 – December 5, 2026" (year only on the end)
    const daySpan = raw.match(
      /^([A-Za-z\u0600-\u06FF]+)\s+(\d{1,2})\s*[–—−-]\s*([A-Za-z\u0600-\u06FF]+)\s+(\d{1,2}),?\s+(\d{4})$/
    );
    if (daySpan) {
      const startMonth = monthIndex(daySpan[1]);
      const endMonth = monthIndex(daySpan[3]);
      if (startMonth >= 0 && endMonth >= 0) {
        return formatDateRangeParts(
          { month: startMonth, day: Number(daySpan[2]), year: Number(daySpan[5]) },
          { month: endMonth, day: Number(daySpan[4]), year: Number(daySpan[5]) },
          forceLang
        );
      }
    }

    // "5 October – 5 December 2026" / "٥ أكتوبر – ٥ ديسمبر ٢٠٢٦"
    const daySpanAr = raw.match(
      /^(\d{1,2})\s+([A-Za-z\u0600-\u06FF]+)\s*[–—−-]\s*(\d{1,2})\s+([A-Za-z\u0600-\u06FF]+)\s+(\d{4})$/
    );
    if (daySpanAr) {
      const startMonth = monthIndex(daySpanAr[2]);
      const endMonth = monthIndex(daySpanAr[4]);
      if (startMonth >= 0 && endMonth >= 0) {
        return formatDateRangeParts(
          { day: Number(daySpanAr[1]), month: startMonth, year: Number(daySpanAr[5]) },
          { day: Number(daySpanAr[3]), month: endMonth, year: Number(daySpanAr[5]) },
          forceLang
        );
      }
    }

    const parts = raw.split(RANGE_SPLIT).map((p) => p.trim()).filter(Boolean);
    if (parts.length >= 2) {
      let start = parseDatePart(parts[0]);
      let end = parseDatePart(parts[1]);

      // Inherit year when start is "October 5" and end is "December 5, 2026"
      if (start && end && start.year == null && end.year != null) {
        start = { ...start, year: end.year };
      }
      if (end && start && end.year == null && start.year != null) {
        end = { ...end, year: start.year };
      }

      // Month+day without year on either side after split — try attaching trailing year
      if ((!start || start.year == null) || (!end || end.year == null)) {
        const loose = parts[0].match(/^([A-Za-z\u0600-\u06FF]+)\s+(\d{1,2})$/);
        const looseEnd = parts[1].match(/^([A-Za-z\u0600-\u06FF]+)\s+(\d{1,2}),?\s+(\d{4})$/);
        if (loose && looseEnd) {
          const sm = monthIndex(loose[1]);
          const em = monthIndex(looseEnd[1]);
          if (sm >= 0 && em >= 0) {
            start = { month: sm, day: Number(loose[2]), year: Number(looseEnd[3]) };
            end = { month: em, day: Number(looseEnd[2]), year: Number(looseEnd[3]) };
          }
        }
      }

      if (start && end && start.year != null && end.year != null) {
        return formatDateRangeParts(start, end, forceLang);
      }
      // Fall through: format each recognizable side, keep en dash
      const formatted = parts.map((p) => {
        const parsed = parseDatePart(p);
        return parsed ? formatDatePart(parsed, forceLang) : formatLocaleNumerals(p, forceLang);
      });
      return formatted.join(` ${EN_DASH} `);
    }

    const single = parseDatePart(raw);
    if (single) return formatDatePart(single, forceLang);
    return formatLocaleNumerals(raw, forceLang);
  }

  /** Replace date tokens inside longer copy (e.g. cert module titles). */
  function formatDatesInText(input, forceLang) {
    const raw = String(input ?? "");
    if (!raw) return raw;

    const monthAlt =
      "January|February|March|April|May|June|July|August|September|October|November|December|" +
      "Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec|" +
      "يناير|فبراير|مارس|أبريل|ابريل|مايو|يونيو|يوليو|أغسطس|اغسطس|سبتمبر|أكتوبر|اكتوبر|نوفمبر|ديسمبر";

    const patterns = [
      // Month Day, Year | Month Day Year
      new RegExp(`\\b((?:${monthAlt}))\\s+([0-9٠-٩]{1,2}),?\\s+([0-9٠-٩]{4})\\b`, "gi"),
      // Day Month Year
      new RegExp(`\\b([0-9٠-٩]{1,2})\\s+((?:${monthAlt}))\\s+([0-9٠-٩]{4})\\b`, "gi"),
      // Month Year (avoid matching inside larger dates by running after day patterns)
      new RegExp(`\\b((?:${monthAlt}))\\s+([0-9٠-٩]{4})\\b`, "gi"),
    ];

    let out = raw;
    // Day-aware patterns first
    out = out.replace(patterns[0], (full) => formatDateDisplay(full.replace(",", ""), forceLang));
    out = out.replace(patterns[1], (full) => formatDateDisplay(full, forceLang));
    out = out.replace(patterns[2], (full) => formatDateDisplay(full, forceLang));

    // Year-only ranges like 2025 – 2026 (avoid touching years already inside month dates)
    out = out.replace(
      /(^|[^\w\u0600-\u06FF])([0-9٠-٩]{4})\s*[–—−-]\s*([0-9٠-٩]{4})(?=[^\w\u0600-\u06FF]|$)/g,
      (full, lead, a, b) => `${lead}${formatDateDisplay(`${normalizeDigits(a)} – ${normalizeDigits(b)}`, forceLang)}`
    );

    return out;
  }

  const UI = {
    en: {
      "doc.title": "Manar Alharbi | Portfolio",
      "nav.home": "Manar Alharbi — Home",
      "nav.about": "About",
      "nav.projects": "Projects",
      "nav.skills": "Skills",
      "nav.certs": "Certifications",
      "nav.contact": "Contact",
      "nav.menu": "Menu",
      "nav.menuClose": "Close menu",
      "nav.langToAr": "Switch to Arabic",
      "nav.langToEn": "Switch to English",
      "theme.toLight": "Switch to light mode",
      "theme.toDark": "Switch to dark mode",

      "drawer.about": "About me",
      "drawer.projects": "Projects",
      "drawer.skills": "Skills",
      "drawer.certs": "Certifications",
      "drawer.contact": "Contact",

      "hero.greetingHtml": "Hi, I'm <span class=\"hero-name\">Manar Alharbi</span>",
      "hero.visitor": "visitor",
      "hero.visitors": "visitors",
      "hero.visitorsAria": "{n} {label}",
      "hero.morphStatic": "Building software that",
      "hero.morph.0": "solves.",
      "hero.morph.1": "learns.",
      "hero.morph.2": "delivers.",
      "hero.morph.3": "scales.",
      "hero.morph.4": "matters.",
      "hero.descriptor":
        "I design and develop intelligent systems, AI-powered solutions, and production-ready applications that solve real-world problems.",
      "hero.statement.0": "Interested in technology and AI",
      "hero.statement.1": "Committed to continuous learning",
      "hero.statement.2": "Enjoy building software projects",
      "hero.viewWork": "View my work",
      "hero.getInTouch": "Get in Touch",
      "hero.scroll": "SCROLL",

      "about.label": "01 — About",
      "about.title": "About Me",
      "about.p1":
        "I am a Computer Science graduate specializing in Artificial Intelligence from King Abdulaziz University, with First-Class Honors. My background combines Data Analytics, Artificial Intelligence, and Software Development, with a strong interest in building practical, data-driven solutions.",
      "about.p2":
        "My technical experience spans data analysis, machine learning, deep learning, Generative AI, and Large Language Models (LLMs). I have worked with Python, SQL, and Power BI to process data, develop analytical dashboards, and communicate insights, alongside fine-tuning and evaluating AI models for real-world applications.",
      "about.p3":
        "Through my internship at SAUDIA Airlines and academic projects, I gained hands-on experience in software development, Agile practices, UI/UX design, and API integration, as well as developing AI solutions in areas such as Arabic sentiment analysis and diabetic complications monitoring.",
      "about.p4":
        "I enjoy working across data and technology, exploring new tools, and turning complex problems into practical solutions.",
      "about.statsAria": "Professional statistics",
      "about.stat.projects": "Projects",
      "about.stat.certs": "Certifications",
      "about.stat.volunteer": "Volunteer Experiences",
      "about.stat.skills": "Skills",
      "about.statsNoteHtml":
        "Selected highlights only — <a href=\"https://www.linkedin.com/in/manar-alharbiii\" target=\"_blank\" rel=\"noopener noreferrer\">view the full profile on LinkedIn</a>.",
      "about.education": "Education",
      "about.eduDegree": "B.Sc. Computer Science",
      "about.eduSchool": "King Abdulaziz University",
      "about.eduDate": "January 2021 – June 2026",
      "about.experience": "EXPERIENCE · CO-OP TRAINING",
      "about.expRole": "Software Developer",
      "about.expSubHtml": "Digital Products &amp; Services<br>Saudia Air Transport Company",
      "about.expDate": "June 2025 – July 2025",

      "highlights.label": "02 — Highlights",
      "highlights.title": "Technical Highlights",
      "highlights.aria": "Technical highlights statistics",
      "highlights.metric.aiModels": "AI Models Explored",
      "highlights.metric.dataSamples": "Data Samples Processed",
      "highlights.metric.technologies": "Technologies Used",
      "highlights.desc.aiModels": "Trained, fine-tuned, and evaluated architectures across CV, classical ML, and SLMs",
      "highlights.desc.dataSamples": "4,446+ foot images and 5,000+ Arabic reviews; additional CV sets not double-counted",
      "highlights.desc.technologies": "Programming languages, frameworks, libraries, and development tools used in my projects.",
      "highlights.exploringTitle": "Currently Exploring",
      "highlights.exploringAria": "Topics currently being explored",
      "highlights.explore.llmsSlms": "Large & Small Language Models (LLMs & SLMs)",
      "highlights.explore.ragAgents": "Retrieval-Augmented Generation (RAG) & AI Agents",
      "highlights.explore.generativeFineTuning": "Generative AI & LLM Fine-Tuning",
      "highlights.explore.nlp": "Natural Language Processing (NLP)",
      "highlights.explore.dataEngineering": "Data Engineering",

      "projects.label": "02 — Projects",
      "projects.title": "Selected Work",
      "projects.swipe": "Swipe",
      "projects.overview": "Overview",
      "projects.capabilities": "Platform capabilities",
      "projects.stack": "Technology stack",
      "projects.metrics": "Metrics",
      "projects.openOverviewAria": "Open overview for {title}",
      "projects.github": "View on GitHub",
      "projects.demo": "Watch demo",
      "projects.live": "Live site",
      "projects.linksAria": "Project links",
      "projects.close": "Close",
      "projects.metricsPlaceholder": "Detailed evaluation metrics will appear here shortly.",
      "projects.metricOverview": "Metric Overview",
      "projects.tabOverview": "Overview",
      "projects.tabBreakdown": "Breakdown",

      "metrics.radar": "Performance profile",
      "metrics.breakdown": "Class breakdown",
      "metrics.radarMeta": "Shape of overall classification quality",
      "metrics.radarExplain": "The profile summarizes Accuracy, F1, Precision, Recall, and AUC together — useful when no single score tells the full story.",
      "metrics.overviewMeta": "Held-out test evaluation",
      "metrics.aucPerClass": "AUC-ROC per class",
      "metrics.perClassScore": "Per-class detection score",
      "metrics.best": "Best",
      "metrics.lowest": "Lowest",
      "metrics.bestClass": "Best performing class",
      "metrics.lowestClass": "Lowest performing class",
      "metrics.colorKey": "Per-class color key",
      "metrics.filter": "Filter",
      "metrics.primaryResult": "Primary result",
      "metrics.evalSummary": "Evaluation summary",
      "metrics.evalSummaryMeta": "Supporting held-out test metrics",
      "metrics.classPerformance": "Class-wise performance",
      "metrics.detailTable": "Detailed evaluation metrics",
      "metrics.detailTableMeta": "Name, result, and plain-language meaning",
      "metrics.col.metric": "Metric",
      "metrics.col.result": "Result",
      "metrics.col.meaning": "Meaning",
      "metrics.context": "Context",
      "metrics.contextMeta": "Dataset & scope",
      "metrics.sentimentDist": "Sentiment distribution",
      "metrics.sentimentDistMeta": "Balanced labeled reviews in the evaluation dataset",
      "metrics.sentimentNote": "Shows labeled dataset balance — not live prediction volume.",
      "metrics.modelCompare": "Model comparison",
      "metrics.modelCompareMeta": "Held-out test accuracy & Macro-F1",
      "metrics.modelCompareNote": "Model evaluation only — not platform or business integration validation.",
      "metrics.col.model": "Model",
      "metrics.col.stage": "Stage",
      "metrics.col.accuracy": "Accuracy",
      "metrics.col.macroF1": "Macro-F1",
      "metrics.group.classification": "Classification quality",
      "metrics.group.classificationMeta": "How well the image model separates foot-condition classes",
      "metrics.group.discrimination": "Discrimination",
      "metrics.group.discriminationMeta": "How clearly the model ranks positive vs negative cases",
      "metrics.group.detection": "Detection performance",
      "metrics.group.detectionMeta": "Primary object-detection quality in dense crowd scenes",
      "metrics.group.platform": "Platform verification",
      "metrics.group.platformMeta": "Operational readiness across roles and languages",
      "metrics.group.prf": "Precision · Recall · F1",
      "metrics.group.prfMeta": "How reliable detections are in crowded scenes",
      "metrics.group.skinClass": "Classification",
      "metrics.group.skinClassMeta": "Lesion category prediction (ResNet50)",
      "metrics.group.skinSeg": "Segmentation",
      "metrics.group.skinSegMeta": "Pixel-level lesion mask quality (SegFormer)",
      "metrics.group.skinDet": "Detection",
      "metrics.group.skinDetMeta": "Localization quality (YOLOv8)",
      "metrics.group.modelEval": "Model evaluation",
      "metrics.group.modelEvalMeta": "Held-out sentiment classification results",
      "metrics.note.khotaa": "These scores evaluate AI foot-image classification. Sensor monitoring was tested via simulation and is separate. Not a clinically validated medical device.",
      "metrics.note.hajj": "mAP@0.5 measures detection quality on the held-out test set — not classification accuracy. Platform verification covers end-to-end checks, RBAC roles, and bilingual EN/AR support.",
      "metrics.note.skin": "Three separate tasks with different scores. Detection mAP is not classification accuracy.",
      "metrics.note.arainsights": "Held-out model evaluation on labeled reviews. Platform integration and business validation are separate from these scores.",
      "metrics.hint.accuracy": "Share of predictions that match the true label",
      "metrics.hint.macroF1": "Primary balanced score — preferred under class imbalance",
      "metrics.hint.precision": "When the model flags a case, how often it is right",
      "metrics.hint.recall": "Of all true cases, how many the model finds",
      "metrics.hint.macroPrecision": "Average precision across classes (equal weight each)",
      "metrics.hint.macroRecall": "Average recall across classes (equal weight each)",
      "metrics.hint.aucRoc": "Ability to rank positive cases above negative ones",
      "metrics.hint.map05": "Model performance on the held-out test set",
      "metrics.hint.e2ePassed": "End-to-end verification results",
      "metrics.hint.userRoles": "Admin, Analyst, and Responder roles",
      "metrics.hint.bilingualUi": "Fully bilingual interface with RTL/LTR support",
      "metrics.hint.map5095": "Stricter detection quality across tighter match thresholds",
      "metrics.hint.f1Score": "Balance between precision and recall",
      "metrics.hint.classification": "Accuracy of the best lesion classification model",
      "metrics.hint.diceScore": "Overlap between predicted and true lesion masks",
      "metrics.hint.pixelAccuracy": "Share of correctly labeled pixels in the mask",
      "metrics.hint.detectionIou": "Overlap between predicted and true lesion boxes",
      "metrics.hint.detectionMap": "Average detection quality for lesion localization",
      "metrics.hint.testAccuracy": "Share of reviews classified correctly on the test set",
      "metrics.hint.testMacroF1": "Balanced F1 across positive and negative classes",
      "metrics.sub.testSet": "Test set",
      "metrics.sub.balancedClasses": "Balanced classes",
      "metrics.sub.primaryUnderImbalance": "Primary under imbalance",
      "metrics.sub.macroAverage": "Macro average",
      "metrics.sub.excellentDiscrimination": "Excellent discrimination",
      "metrics.sub.discrimination": "Discrimination",
      "metrics.sub.primaryDetection": "Primary detection metric",
      "metrics.sub.heldOutMap": "Model performance on the held-out test set",
      "metrics.sub.e2eResults": "End-to-end verification results",
      "metrics.sub.rbacRoles": "Admin, Analyst, Responder",
      "metrics.sub.bilingualUi": "Fully bilingual interface with RTL/LTR support",
      "metrics.sub.strictIou": "Strict IoU threshold",
      "metrics.sub.lowFp": "Low false-positive rate",
      "metrics.sub.lowFn": "Low false-negative rate",
      "metrics.sub.balancedPerf": "Balanced performance",
      "metrics.sub.resnetAcc": "ResNet50 accuracy",
      "metrics.sub.segformerSeg": "SegFormer segmentation",
      "metrics.sub.segformer": "SegFormer",
      "metrics.sub.yolov8": "YOLOv8",
      "metrics.sub.dataset": "Dataset",
      "metrics.sub.trainValTest": "Train / Val / Test",
      "metrics.sub.integrationValidation": "Integration validation",
      "metrics.sub.gemmaSftLora": "Gemma-4-E2B-it · SFT + LoRA",
      "metrics.sub.base": "Base",
      "metrics.sub.fineTuned": "Fine-tuned",
      "metrics.fact.originalRecords": "Original Records",
      "metrics.fact.finalReviews": "Final Reviews",
      "metrics.fact.finalArabicReviews": "Final Arabic Reviews",
      "metrics.fact.companies": "Companies",
      "metrics.fact.dataSplit": "Data Split",
      "metrics.fact.reviewsProcessed": "Reviews Processed",
      "metrics.fact.positivePredictions": "Positive Predictions",
      "metrics.fact.negativePredictions": "Negative Predictions",
      "metrics.label.accuracy": "Accuracy",
      "metrics.label.precision": "Precision",
      "metrics.label.recall": "Recall",
      "metrics.label.aucRoc": "AUC-ROC",
      "metrics.label.map05": "mAP@0.5",
      "metrics.label.map5095": "mAP@0.5:0.95",
      "metrics.label.f1Score": "F1-Score",
      "metrics.label.classification": "Classification",
      "metrics.label.diceScore": "Dice Score",
      "metrics.label.pixelAccuracy": "Pixel Accuracy",
      "metrics.label.detectionIou": "Detection IoU",
      "metrics.label.detectionMap": "Detection mAP",
      "metrics.label.testAccuracy": "Test Accuracy",
      "metrics.label.macroPrecision": "Macro Precision",
      "metrics.label.macroRecall": "Macro Recall",
      "metrics.label.macroF1": "Macro F1",
      "metrics.label.macroF1Hyphen": "Macro-F1",
      "metrics.label.testMacroF1": "Test Macro-F1",
      "metrics.class.ischaemia": "Ischaemia",
      "metrics.class.both": "Both",
      "metrics.class.none": "None",
      "metrics.class.infection": "Infection",
      "metrics.class.passedOut": "Passed Out",
      "metrics.class.normalPerson": "Normal Person",
      "metrics.class.positive": "Positive",
      "metrics.class.negative": "Negative",

      "skills.label": "04 — Skills",
      "skills.title": "What I Work With",
      "skills.langName": "Languages",
      "skills.langDesc": "Core syntax I think in",
      "skills.fwName": "Frameworks & Tools",
      "skills.fwDesc": "What I build and ship with",
      "skills.aiName": "AI & Data",
      "skills.aiDesc": "Where I specialise most",
      "skills.softName": "Soft Skills",
      "skills.softDesc": "How I work with people",
      "skills.soft.0": "Analytical Thinking",
      "skills.soft.1": "Problem Solving",
      "skills.soft.2": "Team Collaboration",
      "skills.soft.3": "Communication",
      "skills.soft.4": "Adaptability",
      "skills.soft.5": "Attention to Detail",
      "skills.soft.6": "Leadership",
      "skills.ai.0": "Deep Learning",
      "skills.ai.1": "Computer Vision",
      "skills.ai.2": "Model Evaluation",
      "skills.ai.3": "Data Analysis",
      "skills.ai.4": "Data Visualization",
      "skills.ai.5": "Data Preprocessing",
      "skills.ai.6": "Large Language Models",
      "skills.ai.7": "Natural Language Processing",

      "certs.label": "03 — Certifications",
      "certs.heading": "Certifications",
      "certs.title": "Certifications",
      "certs.linkedin": "View full profile on LinkedIn ↗",
      "certs.group.professional": "Professional Certifications",
      "certs.group.training": "Training Programs",
      "certs.group.courses": "Individual Courses",
      "certs.field.cohort": "Cohort",
      "certs.field.period": "Training Period",
      "certs.field.hours": "Total Hours",
      "certs.field.format": "Format",
      "certs.field.language": "Language",
      "certs.field.platform": "Platform",
      "certs.field.level": "Level",
      "certs.field.structure": "Structure",
      "certs.field.estimated": "Estimated Learning Time",
      "certs.field.duration": "Duration",
      "certs.field.collaboration": "In Collaboration With",
      "certs.field.prerequisites": "Prerequisites",
      "certs.field.outcome": "Outcome",
      "certs.section.topics": "Key Topics",
      "certs.section.modules": "Training Modules",
      "certs.section.learned": "What I Learned",
      "certs.seeProject": "See the project",
      "certs.detailsAria": "View details: {title}",

      "contact.label": "05 — Contact",
      "contact.headlineLine1": "Let's build something",
      "contact.headlineLine2Html": "<em class=\"flashlight-accent\">meaningful.</em>",
      "contact.headlineAria": "Let's build something meaningful.",
      "contact.sub":
        "Open to full-time opportunities, internships, and collaborations. References and recommendation letters are available upon request.",
      "contact.available": "Available for opportunities",
      "contact.email": "Email",
      "contact.linkedin": "LinkedIn",
      "contact.github": "GitHub",

    },

    ar: {
      "doc.title": "منار الحربي | Portfolio",
      "nav.home": "منار الحربي — الرئيسية",
      "nav.about": "نبذة عني",
      "nav.projects": "مشاريعي",
      "nav.skills": "مهاراتي",
      "nav.certs": "شهاداتي",
      "nav.contact": "للتواصل",
      "nav.menu": "القائمة",
      "nav.menuClose": "إغلاق القائمة",
      "nav.langToAr": "العربية",
      "nav.langToEn": "English",
      "theme.toLight": "الوضع الفاتح",
      "theme.toDark": "الوضع الداكن",

      "drawer.about": "نبذة عني",
      "drawer.projects": "مشاريعي",
      "drawer.skills": "مهاراتي",
      "drawer.certs": "شهاداتي",
      "drawer.contact": "للتواصل",

      "hero.greetingHtml": "أهلًا، أنا <span class=\"hero-name\">منار الحربي</span>",
      "hero.visitors": "زوار",
      "hero.visitorsAria": "{n} {label}",
      "hero.morphStatic": "أطوّر البرمجيات وأستكشف تطبيقات الذكاء الاصطناعي",
      "hero.morph.0": "",
      "hero.morph.1": "",
      "hero.morph.2": "",
      "hero.morph.3": "",
      "hero.morph.4": "",
      "hero.descriptor":
        "أهتم بالذكاء الاصطناعي وعلم البيانات وهندسة البرمجيات، وأستمتع بتطوير المشاريع التي تجمع بينها.",
      "hero.statement.0": "مهتمة بالتقنية والذكاء الاصطناعي",
      "hero.statement.1": "أؤمن بأهمية التعلّم المستمر",
      "hero.statement.2": "أستمتع بتطوير المشاريع التقنية",
      "hero.viewWork": "مشاهدة مشاريعي",
      "hero.getInTouch": "للتواصل",
      "hero.scroll": "مرر للأسفل",

      "about.label": "٠١ نبذة",
      "about.title": "نبذة عني",
      "about.p1":
        "خريجة علوم الحاسب بتخصص الذكاء الاصطناعي من جامعة الملك عبدالعزيز، مع مرتبة الشرف الأولى. تجمع خلفيتي التقنية بين تحليل البيانات والذكاء الاصطناعي وتطوير البرمجيات، مع الإهتمام ببناء حلول عملية قائمة على البيانات.",
      "about.p2":
        "تشمل خلفيتي التقنية تحليل البيانات، وتعلم الآلة، والتعلم العميق، والذكاء الاصطناعي التوليدي، والنماذج اللغوية الكبيرة. اعمل باستخدام Python وSQL وPower BI في معالجة البيانات، وبناء لوحات المعلومات التحليلية، واستخلاص الرؤى، إلى جانب تحسين وتقييم نماذج الذكاء الاصطناعي وتطبيقها على مشكلات عملية.",
      "about.p3":
        "ومن خلال تدريبي في الخطوط السعودية ومشاريعي الأكاديمية، اكتسبت خبرة تطبيقية في تطوير البرمجيات، ومنهجيات Agile، وتصميم واجهات وتجربة المستخدم، والتكامل مع واجهات API، بالإضافة إلى تطوير حلول للذكاء الاصطناعي في مجالات مثل تحليل المشاعر باللغة العربية ومراقبة مضاعفات السكري.",
      "about.p4":
        "أستمتع بالعمل في المجالات التي تجمع بين البيانات والتقنية، واستكشاف الأدوات الحديثة، وتحويل التحديات المعقدة إلى حلول عملية.",
      "about.statsAria": "إحصاءات مهنية",
      "about.stat.projects": "المشاريع",
      "about.stat.certs": "شهاداتي",
      "about.stat.volunteer": "المشاركات التطوعية",
      "about.stat.skills": "المهارات",
      "about.statsNoteHtml":
        "<a href=\"https://www.linkedin.com/in/manar-alharbiii\" target=\"_blank\" rel=\"noopener noreferrer\">للاطلاع على ملفي على LinkedIn</a>.",
      "about.education": "التعليم",
      "about.eduDegree": "بكالوريوس علوم الحاسب",
      "about.eduSchool": "جامعة الملك عبدالعزيز",
      /* Canonical English dates are formatted via formatDateDisplay — keep keys for fallbacks */
      "about.eduDate": "January 2021 – June 2026",
      "about.experience": "الخبرة · التدريب التعاوني",
      "about.expRole": "مطورة برمجيات",
      "about.expSubHtml": "قسم المنتجات والخدمات الرقمية<br>الخطوط السعودية",
      "about.expDate": "June 2025 – July 2025",

      "highlights.label": "٠٢ أبرز الإنجازات",
      "highlights.title": "أبرز إنجازاتي التقنية",
      "highlights.aria": "إحصاءات أبرز الإنجازات التقنية",
      "highlights.metric.aiModels": "نماذج الذكاء الاصطناعي التي عملت عليها",
      "highlights.metric.dataSamples": "عينات البيانات التي عملت عليها",
      "highlights.metric.technologies": "التقنيات المستخدمة",
      "highlights.desc.aiModels": "نماذج دُرّبت أو ضُبطت أو قُيّمت عبر الرؤية الحاسوبية وتعلّم الآلة والنماذج اللغوية الصغيرة",
      "highlights.desc.dataSamples": "أكثر من ٤٬٤٤٦ صورة قدم و٥٬٠٠٠ مراجعة عربية؛ دون احتساب مزدوج لبيانات الرؤية الحاسوبية",
      "highlights.desc.technologies": "لغات البرمجة والأطر والمكتبات وأدوات التطوير التي استخدمتها في مشاريعي.",
      "highlights.exploringTitle": "أستكشف حاليًا",
      "highlights.exploringAria": "مواضيع أستكشفها حاليًا",
      "highlights.explore.llmsSlms": "النماذج اللغوية الكبيرة والصغيرة (LLMs & SLMs)",
      "highlights.explore.ragAgents": "التوليد المعزّز بالاسترجاع (RAG) ووكلاء الذكاء الاصطناعي",
      "highlights.explore.generativeFineTuning": "الذكاء الاصطناعي التوليدي وضبط النماذج اللغوية",
      "highlights.explore.nlp": "معالجة اللغة الطبيعية (NLP)",
      "highlights.explore.dataEngineering": "هندسة البيانات",

      "projects.label": "٠٢ المشاريع",
      "projects.title": "مشاريع مختارة",
      "projects.swipe": "اسحب إلى اليمين",
      "projects.overview": "نظرة عامة",
      "projects.capabilities": "قدرات المنصة",
      "projects.stack": "المكدس التقني",
      "projects.metrics": "المقاييس",
      "projects.openOverviewAria": "فتح النظرة العامة لـ {title}",
      "projects.github": "عرض على GitHub",
      "projects.demo": "شاهد العرض",
      "projects.live": "الموقع المباشر",
      "projects.linksAria": "روابط المشروع",
      "projects.close": "إغلاق",
      "projects.metricsPlaceholder": "ستظهر مقاييس التقييم التفصيلية هنا قريبًا.",
      "projects.metricOverview": "نظرة على المقاييس",
      "projects.tabOverview": "نظرة عامة",
      "projects.tabBreakdown": "التفصيل",

      "metrics.radar": "ملف الأداء",
      "metrics.breakdown": "تفصيل الفئات",
      "metrics.radarMeta": "شكل جودة التصنيف الإجمالية",
      "metrics.radarExplain": "يلخّص الملف مقاييس Accuracy وF1 وPrecision وRecall وAUC معًا — مفيد عندما لا يكفي رقم واحد.",
      "metrics.overviewMeta": "تقييم على مجموعة اختبار منفصلة",
      "metrics.aucPerClass": "AUC-ROC لكل فئة",
      "metrics.perClassScore": "أداء الكشف لكل فئة",
      "metrics.best": "الأفضل",
      "metrics.lowest": "الأدنى",
      "metrics.bestClass": "أفضل فئة أداءً",
      "metrics.lowestClass": "أدنى فئة أداءً",
      "metrics.colorKey": "مفتاح ألوان الفئات",
      "metrics.filter": "تصفية",
      "metrics.primaryResult": "النتيجة الأساسية",
      "metrics.evalSummary": "ملخص التقييم",
      "metrics.evalSummaryMeta": "مقاييس داعمة على مجموعة الاختبار المنفصلة",
      "metrics.classPerformance": "الأداء حسب الفئة",
      "metrics.detailTable": "مقاييس التقييم التفصيلية",
      "metrics.detailTableMeta": "الاسم والنتيجة والمعنى بلغة مبسطة",
      "metrics.col.metric": "المقياس",
      "metrics.col.result": "النتيجة",
      "metrics.col.meaning": "المعنى",
      "metrics.context": "السياق",
      "metrics.contextMeta": "مجموعة البيانات والنطاق",
      "metrics.sentimentDist": "توزيع المشاعر",
      "metrics.sentimentDistMeta": "مراجعات مسمّاة ومتوازنة في مجموعة التقييم",
      "metrics.sentimentNote": "يعرض توازن البيانات المسمّاة — وليس حجم التنبؤات الحية.",
      "metrics.modelCompare": "مقارنة النماذج",
      "metrics.modelCompareMeta": "دقة الاختبار وMacro-F1",
      "metrics.modelCompareNote": "تقييم للنموذج فقط — وليس تحققًا من تكامل المنصة أو استخدامها مع الأعمال.",
      "metrics.col.model": "النموذج",
      "metrics.col.stage": "المرحلة",
      "metrics.col.accuracy": "الدقة",
      "metrics.col.macroF1": "Macro-F1",
      "metrics.group.classification": "جودة التصنيف",
      "metrics.group.classificationMeta": "مدى قدرة نموذج الصور على فصل فئات حالة القدم",
      "metrics.group.discrimination": "التمييز",
      "metrics.group.discriminationMeta": "مدى وضوح ترتيب الحالات الإيجابية مقابل السلبية",
      "metrics.group.detection": "أداء الكشف",
      "metrics.group.detectionMeta": "جودة كشف الأجسام في مشاهد الحشود الكثيفة",
      "metrics.group.prf": "Precision · Recall · F1",
      "metrics.group.prfMeta": "مدى موثوقية الكشف في المشاهد المزدحمة",
      "metrics.group.skinClass": "التصنيف",
      "metrics.group.skinClassMeta": "توقع فئة الآفة (ResNet50)",
      "metrics.group.skinSeg": "التجزئة",
      "metrics.group.skinSegMeta": "جودة قناع الآفة على مستوى البكسل (SegFormer)",
      "metrics.group.skinDet": "الكشف",
      "metrics.group.skinDetMeta": "جودة التموضع (YOLOv8)",
      "metrics.group.modelEval": "تقييم النموذج",
      "metrics.group.modelEvalMeta": "نتائج تصنيف المشاعر على مجموعة الاختبار",
      "metrics.note.khotaa": "هذه النتائج تقيّم تصنيف صور القدم بالذكاء الاصطناعي. مسار مراقبة الحساسات اختُبر بالمحاكاة وهو منفصل. وليست جهازًا طبيًا معتمدًا سريريًا.",
      "metrics.note.hajj": "mAP يقيس جودة الكشف في إطارات الحشود الكثيفة — وليس دقة التصنيف. ارتفاع mAP@0.5 يعني تموضعًا أفضل لحالات السقوط مقابل الأشخاص الطبيعيين.",
      "metrics.note.skin": "ثلاث مهام منفصلة بمقاييس مختلفة. قيمة Detection mAP ليست دقة تصنيف.",
      "metrics.note.arainsights": "تقييم نموذج على مراجعات مسمّاة ومنفصلة. تكامل المنصة والتحقق مع الأعمال منفصلان عن هذه النتائج.",
      "metrics.hint.accuracy": "نسبة التنبؤات المطابقة للتسمية الصحيحة",
      "metrics.hint.macroF1": "المقياس المتوازن الأساسي — مفضّل عند اختلال توازن الفئات",
      "metrics.hint.precision": "عندما يشير النموذج إلى حالة، كم مرة يكون محقًا",
      "metrics.hint.recall": "من بين الحالات الحقيقية، كم يجدها النموذج",
      "metrics.hint.macroPrecision": "متوسط الدقة عبر الفئات بوزن متساوٍ لكل فئة",
      "metrics.hint.macroRecall": "متوسط الاستدعاء عبر الفئات بوزن متساوٍ لكل فئة",
      "metrics.hint.aucRoc": "القدرة على ترتيب الحالات الإيجابية فوق السلبية",
      "metrics.hint.map05": "متوسط جودة الكشف عند عتبة تطابق قياسية",
      "metrics.hint.map5095": "جودة كشف أكثر صرامة عبر عتبات تطابق أضيق",
      "metrics.hint.f1Score": "توازن بين الدقة والاستدعاء",
      "metrics.hint.classification": "دقة أفضل نموذج لتصنيف الآفات",
      "metrics.hint.diceScore": "التداخل بين قناع الآفة المتوقع والحقيقي",
      "metrics.hint.pixelAccuracy": "نسبة البكسلات المصنّفة بشكل صحيح في القناع",
      "metrics.hint.detectionIou": "التداخل بين صندوق الآفة المتوقع والحقيقي",
      "metrics.hint.detectionMap": "متوسط جودة الكشف لتموضع الآفات",
      "metrics.hint.testAccuracy": "نسبة المراجعات المصنّفة بشكل صحيح في مجموعة الاختبار",
      "metrics.hint.testMacroF1": "مقياس F1 المتوازن عبر الفئتين الإيجابية والسلبية",
      "metrics.sub.testSet": "مجموعة الاختبار",
      "metrics.sub.balancedClasses": "فئات متوازنة",
      "metrics.sub.primaryUnderImbalance": "أساسي عند اختلال التوازن",
      "metrics.sub.macroAverage": "متوسط كلّي",
      "metrics.sub.excellentDiscrimination": "تمييز ممتاز",
      "metrics.sub.discrimination": "التمييز",
      "metrics.sub.primaryDetection": "المقياس الأساسي للكشف",
      "metrics.sub.strictIou": "عتبة IoU صارمة",
      "metrics.sub.lowFp": "معدل إيجابيات خاطئة منخفض",
      "metrics.sub.lowFn": "معدل سلبيات خاطئة منخفض",
      "metrics.sub.balancedPerf": "أداء متوازن",
      "metrics.sub.resnetAcc": "دقة ResNet50",
      "metrics.sub.segformerSeg": "تجزئة SegFormer",
      "metrics.sub.segformer": "SegFormer",
      "metrics.sub.yolov8": "YOLOv8",
      "metrics.sub.dataset": "مجموعة البيانات",
      "metrics.sub.trainValTest": "تدريب / تحقق / اختبار",
      "metrics.sub.integrationValidation": "تحقق التكامل",
      "metrics.sub.gemmaSftLora": "Gemma-4-E2B-it · SFT + LoRA",
      "metrics.sub.base": "الأساس",
      "metrics.sub.fineTuned": "بعد الضبط",
      "metrics.fact.originalRecords": "السجلات الأصلية",
      "metrics.fact.finalReviews": "المراجعات النهائية",
      "metrics.fact.finalArabicReviews": "المراجعات العربية النهائية",
      "metrics.fact.companies": "الشركات",
      "metrics.fact.dataSplit": "تقسيم البيانات",
      "metrics.fact.reviewsProcessed": "المراجعات المعالجة",
      "metrics.fact.positivePredictions": "التنبؤات الإيجابية",
      "metrics.fact.negativePredictions": "التنبؤات السلبية",
      "metrics.label.accuracy": "الدقة (Accuracy)",
      "metrics.label.precision": "الدقة (Precision)",
      "metrics.label.recall": "الاستدعاء (Recall)",
      "metrics.label.aucRoc": "AUC-ROC",
      "metrics.label.map05": "mAP@0.5",
      "metrics.label.map5095": "mAP@0.5:0.95",
      "metrics.label.f1Score": "F1-Score",
      "metrics.label.classification": "التصنيف",
      "metrics.label.diceScore": "درجة Dice",
      "metrics.label.pixelAccuracy": "دقة البكسل",
      "metrics.label.detectionIou": "IoU للكشف",
      "metrics.label.detectionMap": "mAP للكشف",
      "metrics.label.testAccuracy": "دقة الاختبار",
      "metrics.label.macroPrecision": "Macro Precision",
      "metrics.label.macroRecall": "Macro Recall",
      "metrics.label.macroF1": "Macro F1",
      "metrics.label.macroF1Hyphen": "Macro-F1",
      "metrics.label.testMacroF1": "مقياس F1 الكلي للاختبار",
      "metrics.class.ischaemia": "Ischaemia",
      "metrics.class.both": "Both",
      "metrics.class.none": "None",
      "metrics.class.infection": "Infection",
      "metrics.class.passedOut": "Passed Out",
      "metrics.class.normalPerson": "Normal Person",
      "metrics.class.positive": "إيجابي",
      "metrics.class.negative": "سلبي",

      "skills.label": "٠٤ المهارات",
      "skills.title": "مهاراتي",
      "skills.langName": "لغات البرمجة",
      "skills.langDesc": "",
      "skills.fwName": "أطر العمل والأدوات",
      "skills.fwDesc": "",
      "skills.aiName": "الذكاء الاصطناعي والبيانات",
      "skills.aiDesc": "",
      "skills.softName": "المهارات الشخصية",
      "skills.softDesc": "",
      "skills.soft.0": "التفكير التحليلي",
      "skills.soft.1": "حل المشكلات",
      "skills.soft.2": "التعاون ضمن الفريق",
      "skills.soft.3": "التواصل",
      "skills.soft.4": "المرونة والتكيّف",
      "skills.soft.5": "الاهتمام بالتفاصيل",
      "skills.soft.6": "القيادة",
      "skills.ai.0": "التعلم العميق",
      "skills.ai.1": "الرؤية الحاسوبية",
      "skills.ai.2": "تقييم النماذج",
      "skills.ai.3": "تحليل البيانات",
      "skills.ai.4": "تصوّر البيانات",
      "skills.ai.5": "تهيئة البيانات",
      "skills.ai.6": "النماذج اللغوية الكبيرة",
      "skills.ai.7": "معالجة اللغة الطبيعية",

      "certs.label": "٠٣ الشهادات",
      "certs.heading": "شهاداتي",
      "certs.title": "شهاداتي",
      "certs.linkedin": "للاطلاع على ملفي على LinkedIn.",
      "certs.group.professional": "الشهادات المهنية",
      "certs.group.training": "البرامج التدريبية",
      "certs.group.courses": "الدورات الفردية",
      "certs.field.cohort": "الدفعة",
      "certs.field.period": "فترة التدريب",
      "certs.field.hours": "إجمالي الساعات",
      "certs.field.format": "صيغة التعلم",
      "certs.field.language": "اللغة",
      "certs.field.platform": "المنصة",
      "certs.field.level": "المستوى",
      "certs.field.structure": "الهيكل",
      "certs.field.estimated": "الوقت التقديري للتعلم",
      "certs.field.duration": "المدة",
      "certs.field.collaboration": "بالتعاون مع",
      "certs.field.prerequisites": "المتطلبات السابقة",
      "certs.field.outcome": "المخرج",
      "certs.section.topics": "المواضيع الرئيسية",
      "certs.section.modules": "وحدات التدريب",
      "certs.section.learned": "ما تعلمته",
      "certs.seeProject": "الانتقال للمشروع",
      "certs.detailsAria": "عرض التفاصيل: {title}",

      "contact.label": "٠٥ تواصل",
      "contact.headlineLine1": "متاحة للفرص",
      "contact.headlineLine2Html": "<em class=\"flashlight-accent\">القادمة</em>",
      "contact.headlineAria": "متاحة للفرص القادمة",
      "contact.sub":
        "متاحة لفرص العمل بدوام كامل، والتدريب، والتعاون. سيتم توفير خطابات التوصية والمراجع عند الطلب.",
      "contact.available": "متاحة للفرص",
      "contact.email": "Email",
      "contact.linkedin": "LinkedIn",
      "contact.github": "GitHub",

    },
  };

  /** Project copy keyed by English title (stable ids). */
  const PROJECTS = {
    "AraInsights — Arabic Customer Review Analytics System": {
      en: {
        title: "AraInsights — Arabic Customer Review Analytics System",
        badge: "NLP & Generative AI",
        overviewBadge: "AI Program Capstone | Samsung Innovation Campus × Misk",
        desc:
          "Businesses often struggle to understand customer feedback when reviews contain different Arabic dialects, informal expressions, and writing styles. Important opinions can easily get lost among large volumes of comments, making it difficult to identify recurring concerns and use feedback to improve services, especially when advanced language models require resources that smaller businesses may not have.\n\nAraInsights was developed to turn Arabic customer reviews into clear, useful business insights. Users can enter reviews manually or upload CSV files, then explore the results through an interactive dashboard featuring sentiment distribution, review filters, and individual feedback. The platform also supports Arabic and English, including RTL layout, and allows users to download their analysis results.\n\nAt its core, AraInsights uses a fine-tuned Arabic language model to classify reviews as positive or negative, alongside Gemini integration to generate summaries and deeper insights. Each insight is linked to its supporting Arabic quotes and review IDs, allowing users to trace conclusions back to the original feedback. By combining sentiment analysis, an interactive experience, and evidence-linked insights, AraInsights helps businesses better understand their customers and make more informed decisions.",
        metricsSummary:
          "Dataset of 5,000 final Arabic reviews across 12 companies. Best fine-tuned model: Gemma-4-E2B-it with SFT + LoRA. Test metrics below are held-out evaluation results.",
      },
      ar: {
        title: "AraInsights — نظام تحليل مراجعات العملاء العربية",
        badge: "معالجة اللغة الطبيعية والذكاء الاصطناعي التوليدي",
        overviewBadge: "مشروع برنامج الذكاء الاصطناعي | Samsung Innovation Campus × مسك",
        desc:
          "تواجه الشركات صعوبة في فهم آراء عملائها عندما تتراكم المراجعات المكتوبة باللهجات والتعبيرات العربية المختلفة. فوسط هذا الكم من التعليقات، قد تضيع ملاحظات مهمة يصعب تحليلها والاستفادة منها في تحسين الخدمات، خاصة مع محدودية الموارد اللازمة لتشغيل النماذج اللغوية الكبيرة.\n\nمن هنا جاءت فكرة AraInsights، وهي منصة ذكية تحوّل المراجعات العربية إلى رؤى واضحة تساعد الشركات على فهم تجارب عملائها. تتيح المنصة إدخال المراجعات يدويًا أو رفعها عبر ملفات CSV، ثم تحليلها وعرض نتائجها في لوحة تفاعلية تشمل توزيع المشاعر، واستعراض المراجعات وتصفيتها، مع دعم اللغتين العربية والإنجليزية وإمكانية تحميل النتائج.\n\nتعتمد المنصة على نموذج لغوي عربي جرى تحسينه لتصنيف المراجعات إلى إيجابية أو سلبية، إلى جانب دمج Gemini لإنشاء ملخصات ورؤى تساعد على فهم آراء العملاء بشكل أعمق. كما تربط كل استنتاج بالاقتباسات العربية ومعرّفات المراجعات التي تدعمه، ليتمكن المستخدم من الرجوع إلى مصدره. وهكذا تجمع AraInsights بين تحليل المشاعر وتجربة الاستخدام التفاعلية والرؤى المدعومة بآراء العملاء لمساعدة الشركات على اتخاذ قرارات أكثر وعيًا.",
        metricsSummary:
          "مجموعة بيانات من 5,000 مراجعة عربية نهائية عبر 12 شركة. أفضل نموذج مضبوط: Gemma-4-E2B-it مع SFT وLoRA. مقاييس الاختبار أدناه من مجموعة اختبار منفصلة.",
      },
    },
    "KHOTAA — Diabetic Complications Monitoring & Prevention System": {
      en: {
        title: "KHOTAA — Diabetic Complications Monitoring & Prevention System",
        badge: "Graduation Project",
        desc:
          "People with diabetes are at increased risk of foot complications due to nerve damage and reduced blood circulation. Nerve damage can reduce the ability to feel pain, heat, or injuries, making it difficult to notice wounds, repeated pressure, or early signs of tissue damage. Poor circulation can also delay wound healing, increasing the risk of ulcers and infections that may lead to serious complications.\n\nTo address this challenge, KHOTAA was developed as a smart system for continuous foot health monitoring and early identification of potential warning signs. It uses a smart insole concept equipped with sensors that measure foot pressure, temperature, and blood perfusion index using PPG. Pressure readings help identify areas exposed to repeated stress, temperature changes may indicate potential inflammation, and perfusion measurements provide insight into blood circulation. These readings are analyzed through a rule-based expert system to identify conditions that may require attention and generate alerts.\n\nKHOTAA also integrates AI-based foot image analysis to support diabetic foot ulcer classification and assessment, alongside health monitoring plans and remote medical consultation booking. By combining sensor-based monitoring, intelligent analysis, and access to medical follow-up, the platform aims to support more proactive diabetic foot care.",
        metricsSummary:
          "Six deep learning models were trained and evaluated for diabetic foot image classification. EfficientNetV2-S achieved the highest performance and was selected as the final model. Sensor monitoring was tested separately via simulation and is not part of these scores.",
      },
      ar: {
        title: "خطى — نظام المراقبة والوقاية من مضاعفات السكري",
        badge: "مشروع التخرج",
        desc:
          "يُعدّ مرضى السكري أكثر عرضة لمضاعفات القدم نتيجة تأثير المرض على الأعصاب والأوعية الدموية؛ فقد يؤدي تلف الأعصاب إلى فقدان الإحساس بالألم والحرارة، مما يجعل المريض أقل قدرة على ملاحظة الجروح أو الإصابات أو الضغط المتكرر على مناطق معينة من القدم. كما قد يؤدي ضعف الدورة الدموية إلى تأخر التئام الجروح وزيادة احتمالية تطورها إلى تقرحات والتهابات قد تصل في الحالات المتقدمة إلى مضاعفات خطيرة.\n\nلمعالجة هذا التحدي، جاء مشروع خُطى كنظام ذكي يهدف إلى مراقبة صحة القدم بصورة مستمرة والمساعدة في اكتشاف المؤشرات المبكرة للمخاطر. يعتمد النظام على نعل ذكي مزود بحساسات لقياس ضغط القدم ودرجة حرارتها ومؤشر التروية الدموية باستخدام مستشعر PPG؛ إذ تساعد قراءات الضغط في تحديد المناطق التي تتعرض لإجهاد متكرر، وقد تشير التغيرات في درجة الحرارة إلى وجود التهاب محتمل، بينما يساهم مؤشر التروية في متابعة تدفق الدم إلى القدم. تُحلّل هذه القراءات باستخدام نظام خبير قائم على القواعد لتحديد الحالات التي تستدعي الانتباه وإصدار التنبيهات.\n\nويجمع خُطى بين مراقبة الحساسات وتحليل صور القدم باستخدام الذكاء الاصطناعي للمساعدة في تصنيف تقرحات القدم وتقييم حالتها، إلى جانب توفير خطة متابعة صحية وإمكانية حجز استشارات طبية عن بُعد. وبذلك يربط المشروع بين المراقبة المستمرة والتحليل الذكي والمتابعة الطبية في منصة واحدة.",
        metricsSummary:
          "دُرّبت ستة نماذج تعلّم عميق وقُيّمت لتصنيف حالات القدم من صور القدم ضمن مشروع خُطى. حقّق EfficientNetV2-S أعلى أداء بدقة اختبار 84.04٪ واختير النموذج النهائي. مسار الحساسات منفصل عن تقييم نموذج الصور، واختُبرت قراءاته وتدفّق البيانات بالمحاكاة.",
      },
    },
    "CrowdVision | AI-Based Crowd Fall Detection": {
      en: {
        title: "CrowdVision | AI-Based Crowd Fall Detection",
        badge: "Computer Vision",
        desc:
          "CrowdVision is a bilingual AI-powered crowd monitoring platform designed to detect potential fall-related emergencies in Hajj crowd imagery using a fine-tuned YOLOv26s model. It combines AI detection with human verification, incident management, and zone-based risk monitoring to support operational awareness.\n\nAI predictions are reviewed by human operators before being treated as confirmed incidents.",
        metricsSummary:
          "Verified platform results for CrowdVision: YOLOv26s held-out test mAP@0.5 of 93.35%, full end-to-end verification, role-based operations, and bilingual EN/AR support.",
        proofPoints: [
          { value: "93.35%", label: "mAP@0.5", sub: "Model performance on the held-out test set" },
          { value: "12/12", label: "E2E Checks Passed", sub: "End-to-end verification results" },
          { value: "3", label: "User Roles", sub: "Admin, Analyst, Responder" },
          { value: "EN / AR", label: "Bilingual UI", sub: "Fully bilingual interface with RTL/LTR support" },
        ],
        capabilities: [
          {
            title: "AI Crowd Detection",
            items: [
              "YOLOv26s object detection",
              "Single-image and batch detection",
            ],
          },
          {
            title: "Human Review & Incident Management",
            items: [
              "Human verification of AI predictions",
              "Incident confirmation and escalation",
              "Incident tracking and management",
            ],
          },
          {
            title: "Zone-Based Risk Monitoring",
            items: [
              "Schematic zone-based risk map",
              "Risk levels and zone monitoring",
              "Data-driven risk assessment",
            ],
          },
          {
            title: "Operational Dashboard & Alerts",
            items: [
              "Operational KPIs and analytics",
              "Alerts and notifications",
              "Incident history and reporting",
            ],
          },
          {
            title: "Security & Governance",
            items: [
              "Role-based access control (Admin, Analyst, Responder)",
              "Audit logging",
              "Privacy and data retention controls",
            ],
          },
        ],
        stackGroups: [
          {
            label: "Frontend",
            items: ["React 19", "TypeScript", "Vite 6", "Tailwind CSS v4"],
          },
          {
            label: "Backend",
            items: ["FastAPI", "SQLite", "ReportLab"],
          },
          {
            label: "AI / Inference",
            items: ["YOLOv26s", "Ultralytics", "FastAPI"],
          },
        ],
        stackLabel: "Technology stack",
        capabilitiesLabel: "Platform capabilities",
        team: "Team: Manar Abdullah Alharbi and Asma Sanad Almurashi",
      },
      ar: {
        title: "CrowdVision | نظام اكتشاف حالات السقوط في حشود الحج والعمرة",
        badge: "رؤية حاسوبية",
        desc:
          "CrowdVision منصة ثنائية اللغة لمراقبة الحشود مدعومة بالذكاء الاصطناعي، صُممت لاكتشاف حالات الطوارئ المحتملة المرتبطة بالسقوط في صور حشود الحج باستخدام نموذج YOLOv26s المضبوط. تجمع بين الكشف الآلي والتحقق البشري وإدارة الحوادث ومراقبة المخاطر حسب المناطق لدعم الوعي التشغيلي.\n\nتُراجع توقعات الذكاء الاصطناعي من قبل مشغلين بشريين قبل اعتمادها كحوادث مؤكدة.",
        metricsSummary:
          "نتائج موثّقة لمنصة CrowdVision: mAP@0.5 بنسبة 93.35٪ لنموذج YOLOv26s على مجموعة الاختبار المنفصلة، واجتياز التحقق الشامل من طرف إلى طرف، وتشغيل قائم على الأدوار، ودعم ثنائي اللغة EN/AR.",
        proofPoints: [
          { value: "93.35%", label: "mAP@0.5", sub: "أداء النموذج على مجموعة الاختبار المنفصلة" },
          { value: "12/12", label: "E2E Checks Passed", sub: "نتائج التحقق من طرف إلى طرف" },
          { value: "3", label: "User Roles", sub: "Admin, Analyst, Responder" },
          { value: "EN / AR", label: "Bilingual UI", sub: "واجهة ثنائية اللغة بالكامل مع دعم RTL/LTR" },
        ],
        capabilities: [
          {
            title: "اكتشاف الحشود بالذكاء الاصطناعي",
            items: [
              "كشف الأجسام بنموذج YOLOv26s",
              "كشف بصورة واحدة وكشف دفعي",
            ],
          },
          {
            title: "المراجعة البشرية وإدارة الحوادث",
            items: [
              "التحقق البشري من توقعات الذكاء الاصطناعي",
              "تأكيد الحوادث وتصعيدها",
              "تتبع الحوادث وإدارتها",
            ],
          },
          {
            title: "مراقبة المخاطر حسب المناطق",
            items: [
              "خريطة مخاطر تخطيطية حسب المناطق",
              "مستويات المخاطر ومراقبة المناطق",
              "تقييم مخاطر مبني على البيانات المخزّنة",
            ],
          },
          {
            title: "لوحة التشغيل والتنبيهات",
            items: [
              "مؤشرات تشغيلية وتحليلات",
              "تنبيهات وإشعارات",
              "سجل الحوادث وإعداد التقارير",
            ],
          },
          {
            title: "الأمان والحوكمة",
            items: [
              "صلاحيات قائمة على الأدوار (Admin, Analyst, Responder)",
              "سجل التدقيق",
              "ضوابط الخصوصية والاحتفاظ بالبيانات",
            ],
          },
        ],
        stackGroups: [
          {
            label: "Frontend",
            items: ["React 19", "TypeScript", "Vite 6", "Tailwind CSS v4"],
          },
          {
            label: "Backend",
            items: ["FastAPI", "SQLite", "ReportLab"],
          },
          {
            label: "AI / Inference",
            items: ["YOLOv26s", "Ultralytics", "FastAPI"],
          },
        ],
        stackLabel: "المكدس التقني",
        capabilitiesLabel: "قدرات المنصة",
        team: "الفريق: منار عبدالله الحربي وأسماء سند المراشي",
      },
    },
    "Early Skin Cancer Detection System": {
      en: {
        title: "Early Skin Cancer Detection System",
        badge: "Computer Vision",
        desc:
          "Some forms of skin cancer appear as changes in the appearance of moles and skin lesions. Distinguishing normal skin changes from potentially concerning signs can be difficult, making early assessment and monitoring important for identifying cases that may require medical attention.\n\nThis platform uses artificial intelligence to analyze skin images, recognize visual patterns in skin lesions, and classify them according to the categories learned by the model. Users can upload an image and receive an initial analysis that may help identify cases requiring further medical evaluation. The platform also provides an interactive interface for presenting the analysis results in a clear and accessible way.",
        metricsSummary:
          "Multi-task deep learning system evaluated across three tasks: classification, segmentation, and detection. Best classification model (ResNet50) achieved 86.97% accuracy. SegFormer led segmentation with 92.57% Dice Score. YOLOv8 handled detection with 88.37% IoU.",
      },
      ar: {
        title: "نظام الكشف المبكر عن سرطان الجلد",
        badge: "رؤية حاسوبية",
        desc:
          "تظهر بعض أنواع سرطان الجلد على شكل تغيرات في مظهر الشامات والآفات الجلدية، وقد يكون من الصعب التمييز بين العلامات الطبيعية والتغيرات التي تستدعي فحصًا طبيًا. وتزداد أهمية الانتباه لهذه التغيرات ومتابعتها، لأن اكتشاف الحالات المشتبه بها في مراحل مبكرة يساعد على توجيه المريض للحصول على التقييم الطبي المناسب.\n\nمن هنا جاءت فكرة هذه المنصة، التي تستخدم الذكاء الاصطناعي لتحليل صور الجلد والتعرف على الأنماط البصرية للآفات الجلدية وتصنيفها وفق الفئات التي تدرب عليها النموذج. تتيح المنصة للمستخدم رفع صورة للحصول على نتيجة تحليل أولية تساعد في التعرف على الحالات التي قد تستدعي مراجعة مختص. كما توفر واجهة تفاعلية لعرض نتائج التحليل بطريقة واضحة وسهلة الفهم.",
        metricsSummary:
          "قُيّم النظام عبر ثلاث مهام. أفضل نموذج تصنيف (ResNet50) حقّق دقة 86.97٪. تصدّر SegFormer التجزئة بدرجة Dice 92.57٪ ودقة بكسل 95.97٪. وتولّى YOLOv8 الكشف بمتوسط IoU بلغ 88.37٪ وmAP@0.5 بلغ 60.76٪.",
      },
    },
    "ShipSmart — Shipment Tracking & Management Platform": {
      en: {
        title: "ShipSmart — Shipment Tracking & Management Platform",
        badge: "Web App",
        desc:
          "Tracking shipments can become difficult when delivery information is spread across different services and providers. Users may need to check shipment statuses, access delivery details, and manage related documents in one place, while administrators need an organized way to oversee shipments and manage operations.\n\nShipSmart addresses this challenge through a web platform that brings these tasks together. It allows users to track shipments through external tracking services, search and filter shipment records, and manage related documents. It also provides an administrative dashboard for organizing shipment data, users, and operations. My contribution covered frontend development, backend services, and API integration to connect the platform's functionality.",
      },
      ar: {
        title: "ShipSmart — منصة تتبع وإدارة الشحنات",
        badge: "تطبيق ويب",
        desc:
          "قد يواجه المستخدمون صعوبة في متابعة شحناتهم عندما تكون معلومات التوصيل موزعة بين خدمات وشركات مختلفة، خاصة عند الحاجة إلى معرفة حالة الشحنة وتفاصيلها وإدارة المستندات المرتبطة بها من مكان واحد. كما تحتاج الجهات المسؤولة عن إدارة الشحنات إلى وسيلة منظمة لمتابعة الطلبات والتحكم في العمليات الإدارية.\n\nتقدم ShipSmart منصة ويب تجمع هذه المهام في مكان واحد، حيث تتيح للمستخدمين متابعة الشحنات من خلال ربطها بخدمات التتبع الخارجية، والبحث عن الشحنات وتصفيتها، وإدارة المستندات المرتبطة بها. كما توفر لوحة تحكم إدارية لتنظيم البيانات والعمليات وإدارة المستخدمين والشحنات. شمل عملي تطوير الواجهات الأمامية والخدمات الخلفية، وربط واجهات البرمجة لضمان تكامل وظائف المنصة.",
      },
    },
    "The Met Explorer — Metropolitan Museum of Art Mobile Application": {
      en: {
        title: "The Met Explorer — Metropolitan Museum of Art Mobile Application",
        badge: "Mobile App",
        desc:
          "Museums contain extensive collections of artworks, which can be difficult to explore without a digital experience that makes browsing and discovering information easier. Visitors may need to navigate through large collections to find specific artworks and learn more about their details.\n\nThis project provides an interactive application for exploring The Metropolitan Museum of Art's collection. It allows users to browse artworks, search for specific pieces, and access detailed information through an organized and user-friendly interface. The application is designed for mobile devices, making the museum's collection easier to explore and interact with.\n\nI developed this application during my training at SAUDIA Airlines using Angular, Ionic, and TypeScript, integrating APIs to retrieve and display artwork information.",
      },
      ar: {
        title: "The Met Explorer — تطبيق متحف المتروبوليتان للفنون",
        badge: "تطوير تطبيقات",
        desc:
          "تضم المتاحف الفنية مجموعات ضخمة من الأعمال التي يصعب استكشافها والوصول إلى تفاصيلها دون وسيلة رقمية تسهّل البحث والتصفح. وقد يحتاج الزائر إلى التنقل بين عدد كبير من الأعمال الفنية لمعرفة معلوماتها واكتشاف القطع التي تهمه.\n\nيقدم هذا المشروع تطبيقًا تفاعليًا لاستكشاف مجموعة متحف المتروبوليتان للفنون، يتيح للمستخدمين تصفح الأعمال الفنية والبحث عنها والوصول إلى تفاصيل كل عمل من خلال واجهة منظمة وسهلة الاستخدام. كما يوفر تجربة مناسبة للأجهزة المحمولة، تساعد المستخدم على استكشاف المجموعة الفنية والتفاعل مع محتواها بصورة أكثر سهولة.\n\nطورت التطبيق خلال تدريبي في الخطوط السعودية باستخدام Angular وIonic وTypeScript، مع ربط واجهات البرمجة للحصول على بيانات الأعمال الفنية وعرضها داخل التطبيق.",
      },
    },
    "Olist | E-Commerce Performance & Customer Experience Analytics": {
      en: {
        title: "Olist | E-Commerce Performance & Customer Experience Analytics",
        badge: "Data Analytics",
        desc:
          "How does delivery performance shape customer satisfaction, and where do operational inefficiencies occur? This project explores these questions through an end-to-end analysis of the Olist Brazilian E-Commerce dataset, covering 96,470 valid delivered-order records.\n\nI investigated delivery performance across geographic regions, product categories, and time periods, while examining its relationship with customer satisfaction. The analysis identified an overall on-time delivery rate of 91.89%, while revealing that late deliveries were associated with a substantial drop in average customer review scores, from 4.29 to 2.57 out of 5. I also uncovered regional disparities, identified São Paulo as the state with the highest volume of late orders, and highlighted product categories and periods with distinct delivery patterns.\n\nTo uncover these insights, I performed data preparation and exploratory analysis, conducted SQL-based investigations, and developed a structured data model with analytical measures. The findings were translated into an interactive, three-page dashboard, enabling users to explore delivery performance, customer experience, and product-related patterns from different perspectives.",
        liveLabel: "View Interactive Dashboard",
        githubLabel: "View Source Code",
      },
      ar: {
        title: "Olist | تحليل أداء التجارة الإلكترونية وتجربة العملاء",
        badge: "تحليل البيانات",
        desc:
          "كيف يؤثر أداء التوصيل على رضا العملاء؟ وأين تظهر أوجه القصور التشغيلية؟ للإجابة عن هذه الأسئلة، نفذت تحليلًا متكاملًا لبيانات التجارة الإلكترونية البرازيلية Olist، شمل 96,470 سجلًا صالحًا للطلبات التي تم تسليمها.\n\nحللت أداء التوصيل عبر المناطق الجغرافية وفئات المنتجات والفترات الزمنية، ودرست علاقته بتجربة العملاء. وأظهر التحليل أن نسبة التوصيل في الموعد بلغت 91.89%، كما كشف عن ارتباط واضح بين تأخر الطلبات وانخفاض متوسط تقييم العملاء من 4.29 إلى 2.57 من 5. وتعمقت في الفروقات الجغرافية، وحددت ولاية ساو باولو باعتبارها الأعلى من حيث حجم الطلبات المتأخرة، إلى جانب رصد اختلاف أنماط التوصيل بين فئات المنتجات والفترات الزمنية.\n\nوللوصول إلى هذه النتائج، عملت على تجهيز البيانات وتحليلها استكشافيًا، وإجراء استعلامات تحليلية، وبناء نموذج بيانات ومقاييس تحليلية. ثم حولت النتائج إلى لوحة معلومات تفاعلية تتكون من ثلاث صفحات، تتيح استكشاف أداء التوصيل وتجربة العملاء وأنماط أداء المنتجات من زوايا تحليلية مختلفة.",
        liveLabel: "عرض لوحة المعلومات التفاعلية",
        githubLabel: "عرض الكود المصدري",
      },
    },
  };

  let lang = "en";
  const listeners = [];

  function readStoredLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "ar" || saved === "en") return saved;
    } catch (_) { /* private mode */ }
    return "en";
  }

  function t(key, vars) {
    const table = UI[lang] || UI.en;
    // Date keys always format from the English canonical source
    if (DATE_I18N_KEYS.has(key)) {
      return formatDateDisplay(UI.en[key] || table[key] || "");
    }
    let value = table[key] ?? UI.en[key] ?? key;
    if (vars && typeof value === "string") {
      Object.keys(vars).forEach((k) => {
        value = value.replace(
          new RegExp(`\\{${k}\\}`, "g"),
          formatLocaleNumerals(String(vars[k]))
        );
      });
    }
    return typeof value === "string" ? formatLocaleNumerals(value) : value;
  }

  function projectCopy(englishTitle) {
    const entry = PROJECTS[englishTitle];
    if (!entry) return null;
    const copy = entry[lang] || entry.en;
    if (!copy) return null;
    return {
      ...copy,
      desc: copy.desc != null ? formatLocaleNumerals(copy.desc) : copy.desc,
      metricsSummary:
        copy.metricsSummary != null
          ? formatLocaleNumerals(copy.metricsSummary)
          : copy.metricsSummary,
    };
  }

  function applyDocumentDir() {
    const root = document.documentElement;
    const site = document.getElementById("site");
    // Keep layout direction LTR so the visual composition stays stable.
    // Arabic readability is handled via scoped text direction in CSS / dir on prose.
    root.setAttribute("lang", lang);
    root.setAttribute("data-lang", lang);
    root.setAttribute("dir", "ltr");
    if (site) {
      site.setAttribute("lang", lang);
      site.setAttribute("data-lang", lang);
      site.setAttribute("dir", "ltr");
    }
    // Keep ANURA independent — never write anura-lang from portfolio.
  }

  function applyStaticNodes() {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      if (el.closest("#anura-root")) return;
      const key = el.getAttribute("data-i18n");
      if (!key) return;
      const value = t(key);
      if (el.hasAttribute("data-i18n-html")) el.innerHTML = value;
      else el.textContent = value;
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      if (el.closest("#anura-root")) return;
      const key = el.getAttribute("data-i18n-aria");
      if (key) el.setAttribute("aria-label", t(key));
    });

    document.querySelectorAll("[data-i18n-title]").forEach((el) => {
      if (el.closest("#anura-root")) return;
      const key = el.getAttribute("data-i18n-title");
      if (key) el.setAttribute("title", t(key));
    });

    const pageTitle = t("doc.title");
    if (pageTitle) document.title = pageTitle;

    // Always enforce the shared English signature (both EN and AR modes)
    document.querySelectorAll(".footer-tagline").forEach((el) => {
      el.textContent = FOOTER_SIGNATURE;
      el.setAttribute("lang", "en");
      el.setAttribute("dir", "ltr");
    });
  }

  function updateLangToggle() {
    const btn = document.getElementById("langToggle");
    if (!btn) return;
    const next = lang === "en" ? "ع" : "EN";
    const label = btn.querySelector(".lang-toggle-label");
    if (label) label.textContent = next;
    btn.setAttribute("aria-label", lang === "en" ? t("nav.langToAr") : t("nav.langToEn"));
    btn.setAttribute("aria-pressed", lang === "ar" ? "true" : "false");
    btn.title = btn.getAttribute("aria-label");
  }

  function updateThemeToggleLabels() {
    const toggle = document.getElementById("themeToggle");
    if (!toggle) return;
    const theme = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
    toggle.setAttribute("aria-label", theme === "dark" ? t("theme.toLight") : t("theme.toDark"));
  }

  function apply() {
    applyDocumentDir();
    applyStaticNodes();
    updateLangToggle();
    updateThemeToggleLabels();
    listeners.forEach((fn) => {
      try {
        fn(lang);
      } catch (_) { /* ignore listener errors */ }
    });
  }

  function setLang(next) {
    lang = next === "ar" ? "ar" : "en";
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) { /* private mode */ }
    apply();
  }

  function getLang() {
    return lang;
  }

  function onChange(fn) {
    if (typeof fn === "function") listeners.push(fn);
  }

  function init() {
    lang = readStoredLang();
    applyDocumentDir();

    const btn = document.getElementById("langToggle");
    if (btn) {
      btn.addEventListener("click", () => setLang(lang === "en" ? "ar" : "en"));
    }

    apply();
  }

  global.PortfolioI18n = {
    STORAGE_KEY,
    t,
    getLang,
    setLang,
    apply,
    init,
    onChange,
    projectCopy,
    formatLocaleNumerals,
    formatDateDisplay,
    formatDatesInText,
  };
})(window);
