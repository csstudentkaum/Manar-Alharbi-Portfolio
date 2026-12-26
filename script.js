/* ══════════════════════════════════════════════════════════
   MANAR ALHARBI — PORTFOLIO  |  script.js
══════════════════════════════════════════════════════════ */

/* ─────────────────────────────────────────────────────────
   PROJECT DATA
   ✏️  Add your own projects here anytime!
   Each object supports:
     title    — project name
     badge    — short label like "Graduation Project" or "AI"
     icon     — emoji shown in the card icon circle
     desc     — 2–3 sentence description
     tags     — array of tech tags
     github   — GitHub repo URL (set to "" to hide link)
     live     — live demo URL  (set to "" to hide link)
───────────────────────────────────────────────────────── */
const projects = [
{
    slug: "olist",
    title: "Olist | E-Commerce Performance & Customer Experience Analytics",
    category: "Data",
    badge: "Data Analytics",
    icon: "📊",
    image: "assets/olist-dashboard.png",
    imageFit: "contain",
    desc: "How does delivery performance shape customer satisfaction, and where do operational inefficiencies occur? This project explores these questions through an end-to-end analysis of the Olist Brazilian E-Commerce dataset, covering 96,470 valid delivered-order records.\n\nI investigated delivery performance across geographic regions, product categories, and time periods, while examining its relationship with customer satisfaction. The analysis identified an overall on-time delivery rate of 91.89%, while revealing that late deliveries were associated with a substantial drop in average customer review scores, from 4.29 to 2.57 out of 5. I also uncovered regional disparities, identified São Paulo as the state with the highest volume of late orders, and highlighted product categories and periods with distinct delivery patterns.\n\nTo uncover these insights, I performed data preparation and exploratory analysis, conducted SQL-based investigations, and developed a structured data model with analytical measures. The findings were translated into an interactive, three-page dashboard, enabling users to explore delivery performance, customer experience, and product-related patterns from different perspectives.",
    tags: ["Python", "Pandas", "NumPy", "SQL", "SQLite", "Power BI", "DAX", "Power Query", "Matplotlib"],
    github: "https://github.com/csstudentkaum/olist-ecommerce-delivery-customer-experience/tree/main",
    githubLabel: "View Source Code",
    live: "https://app.powerbi.com/links/u3tyoTJcLO?ctid=2d3194e3-1654-46bd-bae2-ad37ba11b0ae&pbi_source=linkShare&bookmarkGuid=96085904-5710-4e29-bfee-cdb1053e5f68",
    liveLabel: "View Interactive Dashboard",
  },
{
    slug: "arainsights",
    title: "AraInsights — Arabic Customer Review Analytics System",
    categories: ["AI/ML", "Web"],
    badge: "NLP & Generative AI",
    overviewBadge: "AI Program Capstone | Samsung Innovation Campus × Misk",
    icon: "💬",
    image: "assets/arainsights.png?v=mockup1",
    desc: "Businesses often struggle to understand customer feedback when reviews contain different Arabic dialects, informal expressions, and writing styles. Important opinions can easily get lost among large volumes of comments, making it difficult to identify recurring concerns and use feedback to improve services, especially when advanced language models require resources that smaller businesses may not have.\n\nAraInsights was developed to turn Arabic customer reviews into clear, useful business insights. Users can enter reviews manually or upload CSV files, then explore the results through an interactive dashboard featuring sentiment distribution, review filters, and individual feedback. The platform also supports Arabic and English, including RTL layout, and allows users to download their analysis results.\n\nAt its core, AraInsights uses a fine-tuned Arabic language model to classify reviews as positive or negative, alongside Gemini integration to generate summaries and deeper insights. Each insight is linked to its supporting Arabic quotes and review IDs, allowing users to trace conclusions back to the original feedback. By combining sentiment analysis, an interactive experience, and evidence-linked insights, AraInsights helps businesses better understand their customers and make more informed decisions.",
    tags: ["Gemma-4-E2B-it", "SFT", "LoRA", "Gemini 3.5 Flash-Lite", "FastAPI", "Hugging Face Hub", "Arabic NLP", "CSV"],
    github: "https://github.com/csstudentkaum/Intelligent-Arabic-Review-Analytics-for-Business-Insights-",
    live: "https://huggingface.co/Manarbhhh/arainsights-gemma4-sentiment-lora",
    video: "assets/arainsights-demo.mp4",
    date: "2025 – 2026",
    metrics: {
      layout: "arainsights",
      summary:
        "Dataset of 5,000 final Arabic reviews across 12 companies. Best fine-tuned model: Gemma-4-E2B-it with SFT + LoRA. Test metrics below are held-out evaluation results.",
      noteKey: "metrics.note.arainsights",
      heroIndex: 0,
      facts: [
        { value: "5,000", label: "Final Arabic Reviews", sub: "Dataset" },
        { value: "12", label: "Companies", sub: "Dataset" },
      ],
      distribution: [
        { label: "Positive", value: 2500, share: "50%", tone: "positive" },
        { label: "Negative", value: 2500, share: "50%", tone: "negative" },
      ],
      stats: [
        { value: "93.40%", label: "Test Accuracy",  sub: "Gemma-4-E2B-it · SFT + LoRA", group: "model" },
        { value: "93.40%", label: "Test Macro-F1",  sub: "Test set",                     group: "model" },
      ],
      groups: [
        { id: "model", titleKey: "metrics.group.modelEval", metaKey: "metrics.group.modelEvalMeta" },
      ],
      comparison: [
        { model: "Qwen 2.5 3B", stage: "Base", accuracy: "87.80%", f1: "87.70%" },
        { model: "Qwen 2.5 3B", stage: "Fine-tuned", accuracy: "89.80%", f1: "89.73%" },
        { model: "Gemma 4 E2B", stage: "Base", accuracy: "91.60%", f1: "91.58%" },
        { model: "Gemma 4 E2B", stage: "Fine-tuned", accuracy: "93.40%", f1: "93.40%", best: true },
      ],
      perClass: [],
    },
  },
{
    slug: "khotaa",
    title: "KHOTAA — Diabetic Complications Monitoring & Prevention System",
    categories: ["AI/ML", "Mobile"],
    badge: "Graduation Project",
    icon: "🩺",
    image: "assets/khotaa.png",
    desc: "People with diabetes are at increased risk of foot complications due to nerve damage and reduced blood circulation. Nerve damage can reduce the ability to feel pain, heat, or injuries, making it difficult to notice wounds, repeated pressure, or early signs of tissue damage. Poor circulation can also delay wound healing, increasing the risk of ulcers and infections that may lead to serious complications.\n\nTo address this challenge, KHOTAA was developed as a smart system for continuous foot health monitoring and early identification of potential warning signs. It uses a smart insole concept equipped with sensors that measure foot pressure, temperature, and blood perfusion index using PPG. Pressure readings help identify areas exposed to repeated stress, temperature changes may indicate potential inflammation, and perfusion measurements provide insight into blood circulation. These readings are analyzed through a rule-based expert system to identify conditions that may require attention and generate alerts.\n\nKHOTAA also integrates AI-based foot image analysis to support diabetic foot ulcer classification and assessment, alongside health monitoring plans and remote medical consultation booking. By combining sensor-based monitoring, intelligent analysis, and access to medical follow-up, the platform aims to support more proactive diabetic foot care.",
    tags: ["Python", "Deep Learning", "Computer Vision", "Flutter", "Firebase", "REST API"],
    github: "",
    live: "",
    video: "assets/khotaa-demo.mp4",
    date: "Sep 2025 – May 2026",
    metrics: {
      layout: "khotaa",
      summary: "Six deep learning models were trained and evaluated for diabetic foot image classification. EfficientNetV2-S achieved the highest performance and was selected as the final model.",
      noteKey: "metrics.note.khotaa",
      heroIndex: 1,
      stats: [
        { value: "84.04%", label: "Accuracy",        sub: "Test set",                 group: "eval" },
        { value: "82.93%", label: "Macro F1",        sub: "Primary under imbalance",  group: "eval" },
        { value: "81.64%", label: "Macro Precision", sub: "Macro average",            group: "eval" },
        { value: "86.53%", label: "Macro Recall",    sub: "Macro average",            group: "eval" },
        { value: "95.91%", label: "AUC-ROC",         sub: "Discrimination",           group: "discrimination" },
      ],
      groups: [
        { id: "eval", titleKey: "metrics.group.classification", metaKey: "metrics.group.classificationMeta" },
        { id: "discrimination", titleKey: "metrics.group.discrimination", metaKey: "metrics.group.discriminationMeta" },
      ],
      perClassMetricKey: "metrics.aucPerClass",
      perClass: [
        { label: "Ischaemia",  value: 99.84 },
        { label: "Both",       value: 98.85 },
        { label: "None",       value: 93.00 },
        { label: "Infection",  value: 91.94 },
      ],
    },
  },
{
    slug: "crowdvision",
    title: "CrowdVision | AI-Based Crowd Fall Detection",
    category: "AI/ML",
    badge: "Computer Vision",
    icon: "🔍",
    image: "assets/yolo.png",
    desc: "During Hajj, large numbers of pilgrims gather in crowded areas, making continuous safety monitoring and rapid emergency response challenging. Some pilgrims may faint or collapse within dense crowds, where identifying them and reaching them quickly can be difficult, particularly when visibility is limited.\n\nTo address this challenge, CrowdVision uses computer vision to analyze crowd footage and automatically detect potential collapse incidents. By examining video frames and recognizing visual patterns associated with people falling, the system aims to identify and highlight potential incidents for monitoring teams, supporting crowd surveillance and helping responders locate individuals who may need assistance.",
    tags: ["Python", "YOLO", "Computer Vision", "Deep Learning", "Object Detection"],
    github: "https://github.com/csstudentkaum/YOLOv26-Based-Deep-Learning-Approach-for-Detecting-Medical-Emergencies-in-Hajj-Crowd",
    live: "",
    video: "assets/yolo-demo.mp4",
    date: "Apr 2026 – Jun 2026",
    metrics: {
      layout: "hajj",
      summary: "YOLOv8 model evaluated on a held-out test set for detecting potential collapse incidents in Hajj crowd scenes. Trained to distinguish between passed-out individuals and normal persons in dense crowd conditions.",
      noteKey: "metrics.note.hajj",
      heroIndex: 0,
      stats: [
        { value: "93.35%", label: "mAP@0.5",      sub: "Primary detection metric", group: "detection" },
        { value: "76.44%", label: "mAP@0.5:0.95", sub: "Strict IoU threshold",     group: "detection" },
        { value: "88.96%", label: "Precision",     sub: "Low false-positive rate",  group: "balance" },
        { value: "89.08%", label: "Recall",        sub: "Low false-negative rate",  group: "balance" },
        { value: "89.02%", label: "F1-Score",      sub: "Balanced performance",     group: "balance" },
      ],
      groups: [
        { id: "detection", titleKey: "metrics.group.detection", metaKey: "metrics.group.detectionMeta" },
        { id: "balance", titleKey: "metrics.group.prf", metaKey: "metrics.group.prfMeta" },
      ],
      perClassMetricKey: "metrics.perClassScore",
      perClass: [
        { label: "Passed Out",     value: 84.46 },
        { label: "Normal Person",  value: 68.43 },
      ],
    },
  },
{
    slug: "skin-cancer-detection",
    title: "Early Skin Cancer Detection System",
    category: "AI/ML",
    badge: "Computer Vision",
    icon: "🔬",
    image: "assets/skin.png",
    desc: "Some forms of skin cancer appear as changes in the appearance of moles and skin lesions. Distinguishing normal skin changes from potentially concerning signs can be difficult, making early assessment and monitoring important for identifying cases that may require medical attention.\n\nThis platform uses artificial intelligence to analyze skin images, recognize visual patterns in skin lesions, and classify them according to the categories learned by the model. Users can upload an image and receive an initial analysis that may help identify cases requiring further medical evaluation. The platform also provides an interactive interface for presenting the analysis results in a clear and accessible way.",
    tags: ["Python", "Flask", "Deep Learning", "Computer Vision", "Segmentation"],
    github: "",
    live: "",
    video: "assets/skin-lesion-demo.mp4",
    date: "Oct 2025 – Dec 2025",
    metrics: {
      layout: "skin",
      summary: "Multi-task deep learning system evaluated across three tasks: classification, segmentation, and detection. Best classification model (ResNet50) achieved 86.97% accuracy. SegFormer led segmentation with 92.57% Dice Score. YOLOv8 handled detection with 88.37% IoU.",
      noteKey: "metrics.note.skin",
      heroIndex: 1,
      stats: [
        { value: "86.97%", label: "Classification", sub: "ResNet50 accuracy",      group: "classification" },
        { value: "92.57%", label: "Dice Score",      sub: "SegFormer segmentation", group: "segmentation" },
        { value: "95.97%", label: "Pixel Accuracy",  sub: "SegFormer",              group: "segmentation" },
        { value: "88.37%", label: "Detection IoU",   sub: "YOLOv8",                 group: "detection" },
        { value: "60.76%", label: "Detection mAP",   sub: "YOLOv8",                 group: "detection" },
      ],
      groups: [
        { id: "classification", titleKey: "metrics.group.skinClass", metaKey: "metrics.group.skinClassMeta" },
        { id: "segmentation", titleKey: "metrics.group.skinSeg", metaKey: "metrics.group.skinSegMeta" },
        { id: "detection", titleKey: "metrics.group.skinDet", metaKey: "metrics.group.skinDetMeta" },
      ],
      perClass: [],
    },
  },
{
    slug: "shipsmart",
    title: "ShipSmart — Shipment Tracking & Management Platform",
    category: "Web",
    badge: "Web App",
    icon: "📦",
    image: "assets/shipsmart.png",
    desc: "Tracking shipments can become difficult when delivery information is spread across different services and providers. Users may need to check shipment statuses, access delivery details, and manage related documents in one place, while administrators need an organized way to oversee shipments and manage operations.\n\nShipSmart addresses this challenge through a web platform that brings these tasks together. It allows users to track shipments through external tracking services, search and filter shipment records, and manage related documents. It also provides an administrative dashboard for organizing shipment data, users, and operations. My contribution covered frontend development, backend services, and API integration to connect the platform's functionality.",
    tags: ["JavaScript", "REST API", "TrackingMore API", "Authentication", "Full-Stack"],
    github: "",
    live: "",
    video: "assets/shipsmart-demo.mp4",
    date: "Apr 2026 – Jun 2026",
  },
{
    slug: "metropolitan-museum",
    title: "The Met Explorer — Metropolitan Museum of Art Mobile Application",
    category: "Mobile",
    badge: "Mobile App",
    icon: "🏛️",
    desc: "Museums contain extensive collections of artworks, which can be difficult to explore without a digital experience that makes browsing and discovering information easier. Visitors may need to navigate through large collections to find specific artworks and learn more about their details.\n\nThis project provides an interactive application for exploring The Metropolitan Museum of Art's collection. It allows users to browse artworks, search for specific pieces, and access detailed information through an organized and user-friendly interface. The application is designed for mobile devices, making the museum's collection easier to explore and interact with.\n\nI developed this application during my training at SAUDIA Airlines using Angular, Ionic, and TypeScript, integrating APIs to retrieve and display artwork information.",
    tags: ["Angular", "Ionic", "Flutter", "Firebase", "REST APIs", "Figma"],
    github: "https://github.com/csstudentkaum/The-Metropolitan-Museum-of-Art",
    live: "",
    video: "assets/metroplotina-demo.mp4",
    image: "assets/metroplotina.png",
    date: "Jun 2025 – Jul 2025",
  },

  /* ─────────────────────────────────────────────────────
     ➕  Add a new project by copying this block:
  {
    title: "Project Name",
    category: "Web",
    badge: "Category",
    icon: "⚡",
    desc: "What it does and what makes it interesting.",
    tags: ["Tech1", "Tech2"],
    github: "https://github.com/csstudentkaum/repo",
    live: "",
    date: "Mon YYYY – Mon YYYY",
  },
  ───────────────────────────────────────────────────── */

];

/* ─────────────────────────────────────────────────────────
   RENDER PROJECT CARDS (projects section)
───────────────────────────────────────────────────────── */
const githubSVG  = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>`;
const liveSVG    = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`;
/* Masked glyph so the HF mark follows currentColor like the GitHub SVG. */
const huggingFaceSVG = `<span class="card-action-brand-logo card-action-brand-logo--huggingface" aria-hidden="true"></span>`;
const metricsSVG  = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`;
const overviewSVG = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>`;
const demoSVG     = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>`;

/* Nested controls that must keep their own action (not open the card modal). */
const PROJECTS_NESTED_ACTIONS =
  "a, button, input, textarea, select, label, summary, .card-action, [data-project-action]";

/* Drag-scroll should also ignore footer chrome so swipes on tags don't fight buttons. */
const PROJECTS_INTERACTIVE =
  `${PROJECTS_NESTED_ACTIONS}, .card-footer, .card-actions, [role='button'], [role='link']`;

let openMetricsModalFn = null;
let closeMetricsModalFn = null;
let resetMetricsTabFn = null;
let openOverviewModalFn = null;
let closeOverviewModalFn = null;
let openVideoModalFn = null;
let openCertModalFn = null;
let resetProjectsDragState = null;
let syncProjectRouteFn = null;
let clearProjectRouteFn = null;
let suppressProjectCardClickUntil = 0;
let lastProjectCardOpenAt = 0;
let lastProjectCardOpenIdx = -1;

function isProjectsNestedAction(target, card) {
  const hit = target?.closest?.(PROJECTS_NESTED_ACTIONS);
  if (!hit) return false;
  if (card && (hit === card || !card.contains(hit))) return false;
  return true;
}

function shouldSuppressProjectCardClick() {
  return performance.now() < suppressProjectCardClickUntil;
}

function tt(key, fallback, vars) {
  if (window.PortfolioI18n && typeof window.PortfolioI18n.t === "function") {
    const value = window.PortfolioI18n.t(key, vars);
    if (value && value !== key) return value;
  }
  if (fallback && vars) {
    return formatLocaleNumerals(
      Object.keys(vars).reduce(
        (s, k) => s.replace(new RegExp(`\\{${k}\\}`, "g"), String(vars[k])),
        fallback
      )
    );
  }
  return fallback ? formatLocaleNumerals(fallback) : key;
}

function formatLocaleNumerals(value) {
  if (window.PortfolioI18n && typeof window.PortfolioI18n.formatLocaleNumerals === "function") {
    return window.PortfolioI18n.formatLocaleNumerals(value);
  }
  return String(value ?? "");
}

/** Site-wide date display — delegates to PortfolioI18n.formatDateDisplay */
function formatPortfolioDate(dateStr) {
  if (window.PortfolioI18n && typeof window.PortfolioI18n.formatDateDisplay === "function") {
    return window.PortfolioI18n.formatDateDisplay(dateStr);
  }
  return String(dateStr ?? "");
}

function formatDatesInText(text) {
  if (window.PortfolioI18n && typeof window.PortfolioI18n.formatDatesInText === "function") {
    return window.PortfolioI18n.formatDatesInText(text);
  }
  return String(text ?? "");
}

const METRIC_SUB_KEYS = {
  "Test set": "metrics.sub.testSet",
  "Balanced classes": "metrics.sub.balancedClasses",
  "Primary under imbalance": "metrics.sub.primaryUnderImbalance",
  "Macro average": "metrics.sub.macroAverage",
  "Excellent discrimination": "metrics.sub.excellentDiscrimination",
  Discrimination: "metrics.sub.discrimination",
  "Primary detection metric": "metrics.sub.primaryDetection",
  "Strict IoU threshold": "metrics.sub.strictIou",
  "Low false-positive rate": "metrics.sub.lowFp",
  "Low false-negative rate": "metrics.sub.lowFn",
  "Balanced performance": "metrics.sub.balancedPerf",
  "ResNet50 accuracy": "metrics.sub.resnetAcc",
  "SegFormer segmentation": "metrics.sub.segformerSeg",
  SegFormer: "metrics.sub.segformer",
  YOLOv8: "metrics.sub.yolov8",
  Dataset: "metrics.sub.dataset",
  "Train / Val / Test": "metrics.sub.trainValTest",
  "Integration validation": "metrics.sub.integrationValidation",
  "Gemma-4-E2B-it · SFT + LoRA": "metrics.sub.gemmaSftLora",
  Base: "metrics.sub.base",
  "Fine-tuned": "metrics.sub.fineTuned",
};

const METRIC_CLASS_KEYS = {
  Ischaemia: "metrics.class.ischaemia",
  Both: "metrics.class.both",
  None: "metrics.class.none",
  Infection: "metrics.class.infection",
  "Passed Out": "metrics.class.passedOut",
  "Normal Person": "metrics.class.normalPerson",
  Positive: "metrics.class.positive",
  Negative: "metrics.class.negative",
};

const METRIC_LABEL_KEYS = {
  Accuracy: "metrics.label.accuracy",
  "Macro F1": "metrics.label.macroF1",
  Precision: "metrics.label.precision",
  Recall: "metrics.label.recall",
  "AUC-ROC": "metrics.label.aucRoc",
  "mAP@0.5": "metrics.label.map05",
  "mAP@0.5:0.95": "metrics.label.map5095",
  "F1-Score": "metrics.label.f1Score",
  Classification: "metrics.label.classification",
  "Dice Score": "metrics.label.diceScore",
  "Pixel Accuracy": "metrics.label.pixelAccuracy",
  "Detection IoU": "metrics.label.detectionIou",
  "Detection mAP": "metrics.label.detectionMap",
  "Test Accuracy": "metrics.label.testAccuracy",
  "Macro Precision": "metrics.label.macroPrecision",
  "Macro Recall": "metrics.label.macroRecall",
  "Macro-F1": "metrics.label.macroF1Hyphen",
  "Test Macro-F1": "metrics.label.testMacroF1",
  "Original Records": "metrics.fact.originalRecords",
  "Final Reviews": "metrics.fact.finalReviews",
  "Final Arabic Reviews": "metrics.fact.finalArabicReviews",
  Companies: "metrics.fact.companies",
  "Data Split": "metrics.fact.dataSplit",
  "Reviews Processed": "metrics.fact.reviewsProcessed",
  "Positive Predictions": "metrics.fact.positivePredictions",
  "Negative Predictions": "metrics.fact.negativePredictions",
};

const METRIC_HINT_KEYS = {
  Accuracy: "metrics.hint.accuracy",
  "Macro F1": "metrics.hint.macroF1",
  Precision: "metrics.hint.precision",
  Recall: "metrics.hint.recall",
  "Macro Precision": "metrics.hint.macroPrecision",
  "Macro Recall": "metrics.hint.macroRecall",
  "AUC-ROC": "metrics.hint.aucRoc",
  "mAP@0.5": "metrics.hint.map05",
  "mAP@0.5:0.95": "metrics.hint.map5095",
  "F1-Score": "metrics.hint.f1Score",
  Classification: "metrics.hint.classification",
  "Dice Score": "metrics.hint.diceScore",
  "Pixel Accuracy": "metrics.hint.pixelAccuracy",
  "Detection IoU": "metrics.hint.detectionIou",
  "Detection mAP": "metrics.hint.detectionMap",
  "Test Accuracy": "metrics.hint.testAccuracy",
  "Test Macro-F1": "metrics.hint.testMacroF1",
};

function localizeMetricSub(sub) {
  if (!sub) return sub;
  const key = METRIC_SUB_KEYS[sub];
  return key ? tt(key, sub) : sub;
}

function localizeMetricClass(label) {
  if (!label) return label;
  const key = METRIC_CLASS_KEYS[label];
  // Technical class names stay English when no translation key exists.
  return key ? tt(key, label) : label;
}

function localizeMetricLabel(label) {
  if (!label) return label;
  const key = METRIC_LABEL_KEYS[label];
  return key ? tt(key, label) : label;
}

function metricHint(label) {
  if (!label) return "";
  const key = METRIC_HINT_KEYS[label];
  return key ? tt(key, "") : "";
}

function localizeMetricsDisplay(metrics, summaryOverride) {
  if (!metrics) return metrics;
  return {
    ...metrics,
    summary: summaryOverride || metrics.summary,
    facts: (metrics.facts || []).map((f) => ({
      ...f,
      label: localizeMetricLabel(f.label),
      sub: localizeMetricSub(f.sub),
      _rawLabel: f.label,
    })),
    stats: (metrics.stats || []).map((s) => ({
      ...s,
      label: localizeMetricLabel(s.label),
      sub: localizeMetricSub(s.sub),
      hint: metricHint(s.label),
      _rawLabel: s.label,
    })),
    distribution: (metrics.distribution || []).map((d) => ({
      ...d,
      label: localizeMetricClass(d.label),
      _rawLabel: d.label,
    })),
    comparison: (metrics.comparison || []).map((row) => ({
      ...row,
      stage: localizeMetricSub(row.stage),
      _rawStage: row.stage,
    })),
    perClass: (metrics.perClass || []).map((c) => ({
      ...c,
      label: localizeMetricClass(c.label),
      _rawLabel: c.label,
    })),
  };
}

function localizedProject(p) {
  const copy =
    window.PortfolioI18n && typeof window.PortfolioI18n.projectCopy === "function"
      ? window.PortfolioI18n.projectCopy(p.title)
      : null;
  if (!copy) {
    return {
      ...p,
      metrics: localizeMetricsDisplay(p.metrics),
    };
  }
  return {
    ...p,
    title: copy.title || p.title,
    badge: copy.badge || p.badge,
    overviewBadge: copy.overviewBadge || p.overviewBadge || copy.badge || p.badge,
    desc: copy.desc || p.desc,
    liveLabel: copy.liveLabel || p.liveLabel,
    githubLabel: copy.githubLabel || p.githubLabel,
    caseStudy: copy.caseStudy || p.caseStudy,
    metrics: localizeMetricsDisplay(p.metrics, copy.metricsSummary || p.metrics?.summary),
  };
}

function projectCardFooterHTML(p, i, display) {
  const textParts = [];
  const iconParts = [];
  const overviewLabel = tt("projects.overview", "Overview");
  const metricsLabel = tt("projects.metrics", "Metrics");
  const githubLabel = tt("projects.github", "View on GitHub");
  const demoLabel = tt("projects.demo", "Watch demo");
  const liveLabel = tt("projects.live", "Live site");
  const linksAria = tt("projects.linksAria", "Project links");
  const displayTitle = display?.title || p.title;

  if (p.desc) {
    textParts.push(`<button type="button" class="card-action card-action-btn card-overview-btn" data-idx="${i}">${overviewSVG}<span>${overviewLabel}</span></button>`);
  }
  if (p.metrics) {
    textParts.push(`<button type="button" class="card-action card-action-btn card-metrics-btn" data-idx="${i}">${metricsSVG}<span>${metricsLabel}</span></button>`);
  }
  if (p.github) {
    const githubTip = display?.githubLabel || p.githubLabel || "GitHub";
    const githubAria = display?.githubLabel || p.githubLabel || githubLabel;
    const githubRel = (display?.githubLabel || p.githubLabel) ? "noopener noreferrer" : "noopener";
    iconParts.push(`<a href="${p.github}" target="_blank" rel="${githubRel}" class="card-action card-action-icon card-github" aria-label="${escapeHtml(githubAria)}" title="${escapeHtml(githubTip)}">${githubSVG}</a>`);
  }
  if (p.live) {
    const isHuggingFaceLive = /^https?:\/\/(?:www\.)?huggingface\.co\//i.test(p.live);
    const liveTitle = isHuggingFaceLive
      ? "View Live Demo on Hugging Face"
      : (display?.liveLabel || p.liveLabel || liveLabel);
    const liveClass = isHuggingFaceLive ? " card-action-huggingface" : "";
    const liveIcon = isHuggingFaceLive ? huggingFaceSVG : liveSVG;
    const liveRel = (display?.liveLabel || p.liveLabel) ? "noopener noreferrer" : "noopener";
    const liveAria = escapeHtml(liveTitle);
    iconParts.push(`<a href="${p.live}" target="_blank" rel="${liveRel}" class="card-action card-action-icon${liveClass}" aria-label="${liveAria}" title="${liveAria}">${liveIcon}</a>`);
  }
  if (p.video) {
    iconParts.push(`<button type="button" class="card-action card-action-icon card-action-demo card-link-video" data-video="${p.video}" data-title="${displayTitle.replace(/"/g, "&quot;")}" aria-label="${demoLabel}" title="Demo">${demoSVG}</button>`);
  } else if (p.demo) {
    iconParts.push(`<a href="${p.demo}" target="_blank" rel="noopener" class="card-action card-action-icon card-action-demo" aria-label="${demoLabel}" title="Demo">${demoSVG}</a>`);
  }

  const iconsHTML = iconParts.length
    ? `<div class="card-actions-icons" role="presentation">${iconParts.join("")}</div>`
    : "";
  const tagsHTML = p.tags?.length
    ? `<div class="card-tags">${projectCardTagsHTML(p.tags)}</div>`
    : "";
  const actionsHTML = textParts.length || iconParts.length
    ? `<div class="card-actions" role="group" aria-label="${linksAria}">${textParts.join("")}${iconsHTML}</div>`
    : "";

  if (!tagsHTML && !actionsHTML) return { footerHTML: "" };

  return {
    footerHTML: tagsHTML || actionsHTML ? `<div class="card-footer">${tagsHTML}${actionsHTML}</div>` : "",
  };
}

function projectCardTagsHTML(tags) {
  return tags.map(t => `<span class="card-tag">${t}</span>`).join("");
}

function projectCardHTML(p, i) {
  const display = localizedProject(p);
  const { footerHTML } = projectCardFooterHTML(p, i, display);
  const slug = String(p.slug || `project-${i}`).toLowerCase();
  const cardId = `project-${slug}`;
  const openAria = tt(
    "projects.openOverviewAria",
    `Open overview for ${display.title}`,
    { title: display.title }
  );

  return `
    <article class="project-card reveal${p.slug === "olist" ? " project-card--olist" : ""}" id="${cardId}" data-idx="${i}" data-slug="${slug}" style="transition-delay:${i * 100}ms" role="article" tabindex="0" aria-label="${escapeHtml(openAria)}">
      <div class="card-visual">
        <div class="card-visual-bg${p.image ? '' : ' card-grad'}${p.imageFit === "contain" ? " card-visual-bg--contain" : ""}" ${p.image ? `style="background-image:url('${p.image}');background-size:${p.imageFit === "contain" ? "contain" : "cover"};background-position:center;background-repeat:no-repeat;background-blend-mode:normal;"` : ''}></div>
        ${p.image ? '' : `<div class="card-visual-icon" aria-hidden="true">${p.icon}</div>`}
      </div>
      <div class="card-body">
        <div class="card-header">
          <span class="card-date" dir="ltr">${formatPortfolioDate(p.date || "")}</span>
          ${display.badge ? `<span class="card-badge">${display.badge}</span>` : ""}
        </div>
        <h3 class="card-title">${display.title}</h3>
        ${footerHTML}
      </div>
    </article>
  `;
}

function renderProjects() {
  const grid = document.getElementById("projectsGrid");
  if (!grid) return;

  grid.innerHTML = projects.map((p, i) => projectCardHTML(p, i)).join("");
  // Horizontal scroll: viewport IntersectionObserver never sees off-screen cards — show all immediately
  grid.querySelectorAll(".project-card").forEach(card => card.classList.add("visible"));
}

/* ─────────────────────────────────────────────────────────
   THEME TOGGLE — dark / light mode
───────────────────────────────────────────────────────── */
const THEME_STORAGE_KEY = 'theme';
let _metricPalette = null;

function getSiteBasePath() {
  const match = location.pathname.match(/^(.*?\/Manar-Alharbi-Portfolio)(?:\/|$)/);
  return match ? `${match[1]}/` : '';
}

const FAVICON_PATHS = {
  dark: {
    ico: `${getSiteBasePath()}favicon.ico`,
    png32: `${getSiteBasePath()}assets/favicon-32.png`,
    png16: `${getSiteBasePath()}assets/favicon-16.png`,
    svg: `${getSiteBasePath()}assets/favicon.svg`,
    apple: `${getSiteBasePath()}assets/apple-touch-icon.png`,
  },
  light: {
    ico: `${getSiteBasePath()}favicon.ico`,
    png32: `${getSiteBasePath()}assets/favicon-light-32.png`,
    png16: `${getSiteBasePath()}assets/favicon-light-16.png`,
    svg: `${getSiteBasePath()}assets/favicon-light.svg`,
    apple: `${getSiteBasePath()}assets/apple-touch-icon-light.png`,
  },
};

function getTheme() {
  return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
}

function updateFavicon(theme) {
  const paths = FAVICON_PATHS[theme === 'light' ? 'light' : 'dark'];
  document.querySelectorAll('link[data-favicon]').forEach(link => {
    const kind = link.dataset.favicon;
    if (paths[kind]) link.href = paths[kind];
  });
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch (_) { /* private browsing */ }

  _metricPalette = null;
  updateFavicon(theme);

  const toggle = document.getElementById('themeToggle');
  if (toggle) {
    toggle.setAttribute('aria-pressed', theme === 'light');
    toggle.setAttribute(
      'aria-label',
      theme === 'dark'
        ? tt('theme.toLight', 'Switch to light mode')
        : tt('theme.toDark', 'Switch to dark mode')
    );
  }

  /* Re-render open metrics dashboard so chart colors pick up the new theme palette */
  const metricsModal = document.getElementById('metricsModal');
  if (metricsModal?.classList.contains('open') && typeof openMetricsModalFn === 'function') {
    const idx = metricsModal.dataset.projectIdx;
    if (idx != null && idx !== '') {
      openMetricsModalFn(Number(idx), { preserveTab: true, updateRoute: false });
    }
  }
}

function initThemeToggle() {
  const toggle = document.getElementById('themeToggle');
  if (!toggle) return;

  applyTheme(getTheme());

  toggle.addEventListener('click', () => {
    applyTheme(getTheme() === 'dark' ? 'light' : 'dark');
  });
}

/* ─────────────────────────────────────────────────────────
   NAVBAR — scroll behaviour
───────────────────────────────────────────────────────── */
function getNavOffset() {
  const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--nav-h"), 10);
  return Number.isFinite(navH) ? navH : 68;
}

function scrollToSection(target, behavior = "smooth") {
  if (!target) return;
  const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - getNavOffset());
  window.scrollTo({ top, behavior });
}

function fixProjectsHashScroll() {
  if (window.location.hash !== "#projects" || window.innerWidth > 900) return;
  const target = document.getElementById("projects");
  if (!target) return;
  requestAnimationFrame(() => scrollToSection(target, "auto"));
}

function initNavbar() {
  const navbar = document.getElementById("navbar");
  const onScroll = () => {
    navbar.classList.toggle("scrolled", window.scrollY > 40);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ─────────────────────────────────────────────────────────
   MOBILE HAMBURGER MENU
───────────────────────────────────────────────────────── */
function initMobileMenu() {
  const hamburger = document.getElementById("hamburger");
  const drawer    = document.getElementById("mobileDrawer");
  const overlay   = document.getElementById("drawerOverlay");
  if (!hamburger || !drawer) return;

  const drawerLinks = drawer.querySelectorAll(".drawer-link, .drawer-cta");

  const setOpen = (open) => {
    hamburger.classList.toggle("open", open);
    drawer.classList.toggle("open", open);
    drawer.setAttribute("aria-hidden", open ? "false" : "true");
    overlay?.setAttribute("aria-hidden", open ? "false" : "true");
    document.body.classList.toggle("menu-open", open);
    document.body.style.overflow = open ? "hidden" : "";
    hamburger.setAttribute("aria-expanded", open ? "true" : "false");
    hamburger.setAttribute(
      "aria-label",
      open ? tt("nav.menuClose", "Close menu") : tt("nav.menu", "Menu")
    );
  };

  hamburger.addEventListener("click", (e) => {
    e.stopPropagation();
    setOpen(!drawer.classList.contains("open"));
  });

  overlay?.addEventListener("click", () => setOpen(false));

  drawerLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (href?.startsWith("#")) {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          setOpen(false);
          scrollToSection(target);
          history.pushState(null, "", href);
          return;
        }
      }
      setOpen(false);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("open")) setOpen(false);
  });
}

/* ─────────────────────────────────────────────────────────
   CONTACT HEADLINE — flashlight scan reveal
───────────────────────────────────────────────────────── */
function initContactHeadline() {
  const flashlight = document.querySelector(".flashlight");
  const stage = document.querySelector(".flashlight-stage");
  const canvas = document.querySelector(".flashlight-sparks");
  const contactLeft = document.querySelector(".contact-left");
  if (!flashlight || !stage || !contactLeft) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) {
    flashlight.classList.add("flashlight--static");
    return;
  }

  let scan = 0;
  let running = false;
  let rafId = null;
  let sweepStart = 0;
  let mouseActive = false;
  let inView = false;
  const SWEEP_MS = 4800;
  const PAUSE_MS = 900;
  const particles = [];
  const MAX_PARTICLES = 36;

  const isRtlScan = () =>
    document.documentElement.getAttribute("data-lang") === "ar";

  const setScan = (progress) => {
    scan = Math.max(0, Math.min(1, progress));
    const width = stage.offsetWidth;
    stage.style.setProperty("--scan-x", `${scan * width}px`);
    stage.style.setProperty("--scan-pct", `${scan * 100}%`);
    stage.classList.toggle("flashlight--revealed", scan >= 0.992);
  };

  const spawnParticle = () => {
    if (particles.length >= MAX_PARTICLES) return;
    const height = stage.offsetHeight;
    const width = stage.offsetWidth;
    const rtl = isRtlScan();
    const beamX = rtl ? (1 - scan) * width : scan * width;
    const drift = 0.35 + Math.random() * 1.1;
    particles.push({
      x: beamX + (Math.random() - 0.5) * 6,
      y: height * (0.12 + Math.random() * 0.76),
      vx: rtl ? -drift : drift,
      vy: (Math.random() - 0.5) * 0.35,
      life: 0.55 + Math.random() * 0.45,
      age: 0,
      size: 0.6 + Math.random() * 1.6,
    });
  };

  const resizeCanvas = () => {
    if (!canvas) return;
    const rect = stage.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.ceil(rect.width * dpr);
    canvas.height = Math.ceil(rect.height * dpr);
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;
  };

  const drawParticles = (ctx, dt) => {
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.age += dt;
      if (p.age >= p.life) {
        particles.splice(i, 1);
        continue;
      }
      p.x += p.vx;
      p.y += p.vy;
      const t = 1 - p.age / p.life;
      const alpha = t * t * 0.85;
      ctx.beginPath();
      ctx.fillStyle = `rgba(255, 220, 180, ${alpha})`;
      ctx.arc(p.x * dpr, p.y * dpr, p.size * dpr * t, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  let lastTs = 0;
  const tick = (ts) => {
    if (!running) return;
    const dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0.016;
    lastTs = ts;

    if (!mouseActive && inView) {
      const elapsed = ts - sweepStart;
      const cycle = SWEEP_MS + PAUSE_MS;
      const phase = elapsed % cycle;
      if (phase <= SWEEP_MS) {
        const eased = 0.5 - Math.cos((phase / SWEEP_MS) * Math.PI) * 0.5;
        setScan(eased);
      }
    }

    if (inView && scan > 0.02 && scan < 0.98 && Math.random() < 0.45) {
      spawnParticle();
    }

    if (canvas) {
      const ctx = canvas.getContext("2d");
      if (ctx) drawParticles(ctx, dt);
    }

    rafId = requestAnimationFrame(tick);
  };

  const start = () => {
    if (running) return;
    running = true;
    sweepStart = performance.now();
    lastTs = 0;
    stage.classList.add("is-active");
    resizeCanvas();
    rafId = requestAnimationFrame(tick);
  };

  const stop = () => {
    running = false;
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;
    stage.classList.remove("is-active");
    particles.length = 0;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  stage.addEventListener("mouseenter", () => { mouseActive = true; });
  stage.addEventListener("mouseleave", () => {
    mouseActive = false;
    sweepStart = performance.now() - scan * SWEEP_MS;
  });
  stage.addEventListener("mousemove", (e) => {
    if (!mouseActive) return;
    const rect = stage.getBoundingClientRect();
    const xRatio = (e.clientX - rect.left) / rect.width;
    setScan(isRtlScan() ? 1 - xRatio : xRatio);
  });

  window.addEventListener("resize", resizeCanvas, { passive: true });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        inView = entry.isIntersecting;
        if (inView) {
          contactLeft.classList.add("visible");
          start();
        } else {
          stop();
        }
      });
    },
    { threshold: 0.25, rootMargin: "0px 0px -10% 0px" }
  );

  observer.observe(contactLeft);
}

/* ─────────────────────────────────────────────────────────
   SCROLL REVEAL — Intersection Observer
───────────────────────────────────────────────────────── */
function initReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  document.querySelectorAll(".reveal").forEach(el => {
    if (el.classList.contains("contact-left")) return;
    if (el.classList.contains("project-card")) return;
    observer.observe(el);
  });
}

/* ─────────────────────────────────────────────────────────
   ACTIVE NAV LINK + HASH SYNC — highlights / URL as you scroll
───────────────────────────────────────────────────────── */
function initActiveNav() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-links a");
  const visible = new Set();
  // Document order matches page sections
  const navOrder = ["hero", "about", "projects", "certs", "stack", "contact"];
  let currentActive = null;
  let hashLockUntil = 0;

  const lockHashSync = (ms = 900) => {
    hashLockUntil = Math.max(hashLockUntil, Date.now() + ms);
  };

  const resolveActiveId = () => {
    let activeId = null;
    navOrder.forEach((id) => {
      if (visible.has(id)) activeId = id;
    });
    return activeId;
  };

  const paintActive = (activeId) => {
    navLinks.forEach((a) => {
      const href = a.getAttribute("href");
      const isActive = Boolean(activeId && href === `#${activeId}`);
      a.style.color = isActive ? "var(--accent)" : "";
      if (isActive) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  };

  const syncHashToSection = (activeId) => {
    if (!activeId) return;
    if (Date.now() < hashLockUntil) return;

    const hash = location.hash || "";
    // Keep shareable #project-:slug while Projects is still the active band
    if (PROJECT_HASH_RE.test(hash) && activeId === "projects") return;

    const nextHash = activeId === "hero" ? "" : `#${activeId}`;
    if (hash === nextHash) return;

    const url = `${location.pathname}${location.search}${nextHash}`;
    history.replaceState(history.state, "", url);
  };

  const onSectionChange = () => {
    const activeId = resolveActiveId();
    // Ignore empty bands (between sections) to avoid hash flicker
    if (!activeId) return;
    if (activeId === currentActive) {
      paintActive(activeId);
      return;
    }
    currentActive = activeId;
    paintActive(activeId);
    syncHashToSection(activeId);
  };

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const id = entry.target.id;
        if (!id) return;
        if (entry.isIntersecting) visible.add(id);
        else visible.delete(id);
      });
      onSectionChange();
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );

  sections.forEach((s) => {
    if (navOrder.includes(s.id)) sectionObserver.observe(s);
  });

  // Clicks / history navigation: let the target hash win until scroll settles
  document.addEventListener(
    "click",
    (e) => {
      const link = e.target.closest?.('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute("href") || "";
      if (href.length > 1) lockHashSync(1000);
    },
    true
  );
  window.addEventListener("hashchange", () => lockHashSync(900));
  window.addEventListener("popstate", () => lockHashSync(900));
}

/* ─────────────────────────────────────────────────────────
   HERO — stagger reveal on load
───────────────────────────────────────────────────────── */
function initHeroReveal() {
  const heroRevealEls = document.querySelectorAll("#hero .reveal");
  heroRevealEls.forEach((el, i) => {
    setTimeout(() => {
      el.classList.add("visible");
    }, 200 + i * 130);
  });
}

function initCursorGlow() {
  // Single boot — avoid duplicate listeners / RAF loops
  if (window.__cursorGlowBound) return;

  const motionOk = window.matchMedia("(prefers-reduced-motion: no-preference)");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  if (!motionOk.matches || !finePointer.matches) return;

  window.__cursorGlowBound = true;
  document.documentElement.classList.add("custom-cursor");

  const root = document.createElement("div");
  root.className = "cursor-root";
  root.id = "cursorGlow";
  root.setAttribute("aria-hidden", "true");

  const core = document.createElement("div");
  core.className = "cursor-core";
  root.appendChild(core);
  document.body.appendChild(root);

  const INTERACTIVE =
    "a,button,input,textarea,select,label,summary,[role='button'],.card-action,.btn,.theme-toggle,.lang-toggle,.nav-toggle,.anura-fab,.anura-suggest-fab,.anura-chip,.anura-send,.anura-lang,.anura-close";

  // Pointer samples (written on events) vs painted state (written once per frame)
  let ptrX = -9999;
  let ptrY = -9999;
  let ptrTarget = null;
  let paintX = NaN;
  let paintY = NaN;
  let hovering = false;
  let overLabel = false;
  let pressed = false;
  let visible = false;
  let flagsDirty = true;
  let posDirty = false;
  let raf = 0;
  let disposed = false;

  const schedule = () => {
    if (disposed || raf) return;
    raf = window.requestAnimationFrame(paint);
  };

  const syncFlags = () => {
    // Class toggles only when state actually changes (avoids style thrash)
    const nextHover = hovering && !overLabel;
    const nextLabel = overLabel;
    const nextDown = pressed;
    const nextActive = visible;
    if (root.classList.contains("is-hover") !== nextHover) {
      root.classList.toggle("is-hover", nextHover);
    }
    if (root.classList.contains("is-over-label") !== nextLabel) {
      root.classList.toggle("is-over-label", nextLabel);
    }
    if (root.classList.contains("is-down") !== nextDown) {
      root.classList.toggle("is-down", nextDown);
    }
    if (root.classList.contains("is-active") !== nextActive) {
      root.classList.toggle("is-active", nextActive);
    }
  };

  const paint = () => {
    raf = 0;
    if (disposed) return;

    if (flagsDirty) {
      flagsDirty = false;
      // Resolve interactive hover at most once per frame (not on every mousemove)
      if (ptrTarget && typeof ptrTarget.closest === "function") {
        hovering = Boolean(ptrTarget.closest(INTERACTIVE));
      } else {
        hovering = false;
      }
      overLabel = document.documentElement.dataset.skillHover === "1";
      syncFlags();
    }

    if (posDirty || paintX !== ptrX || paintY !== ptrY) {
      posDirty = false;
      paintX = ptrX;
      paintY = ptrY;
      // GPU-friendly transform only — no left/top, no layout reads
      const ox = overLabel ? 14 : 0;
      const oy = overLabel ? 18 : 0;
      core.style.transform = `translate3d(${paintX + ox}px, ${paintY + oy}px, 0) translate(-50%, -50%)`;
    }
  };

  const onPointerMove = (e) => {
    if (e.pointerType === "touch") return;
    ptrX = e.clientX;
    ptrY = e.clientY;
    ptrTarget = e.target;
    if (!visible) {
      visible = true;
      flagsDirty = true;
    } else {
      flagsDirty = true; // re-check hover target once per frame
    }
    posDirty = true;
    schedule();
  };

  const onPointerDown = (e) => {
    if (e.pointerType === "touch") return;
    pressed = true;
    flagsDirty = true;
    schedule();
  };

  const onPointerUp = (e) => {
    if (e.pointerType === "touch") return;
    pressed = false;
    flagsDirty = true;
    schedule();
  };

  const onMouseLeave = () => {
    visible = false;
    flagsDirty = true;
    schedule();
  };

  const onMouseEnter = () => {
    visible = ptrX > -9000;
    flagsDirty = true;
    schedule();
  };

  const onVisibility = () => {
    if (document.hidden) {
      // Drop the loop while the tab is backgrounded / recorder paused elsewhere
      if (raf) {
        window.cancelAnimationFrame(raf);
        raf = 0;
      }
    } else if (posDirty || flagsDirty) {
      schedule();
    }
  };

  // Neural hero flips data-skill-hover after label hit-tests — flag only, paint in RAF
  const skillObs = new MutationObserver(() => {
    if (ptrX <= -9000) return;
    flagsDirty = true;
    posDirty = true; // label offset may change
    schedule();
  });
  skillObs.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-skill-hover"],
  });

  window.addEventListener("pointermove", onPointerMove, { passive: true });
  window.addEventListener("pointerdown", onPointerDown, { passive: true });
  window.addEventListener("pointerup", onPointerUp, { passive: true });
  document.addEventListener("mouseleave", onMouseLeave);
  document.addEventListener("mouseenter", onMouseEnter);
  document.addEventListener("visibilitychange", onVisibility);

  const disableCustom = () => {
    if (disposed) return;
    disposed = true;
    window.__cursorGlowBound = false;
    if (raf) {
      window.cancelAnimationFrame(raf);
      raf = 0;
    }
    skillObs.disconnect();
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("pointerdown", onPointerDown);
    window.removeEventListener("pointerup", onPointerUp);
    document.removeEventListener("mouseleave", onMouseLeave);
    document.removeEventListener("mouseenter", onMouseEnter);
    document.removeEventListener("visibilitychange", onVisibility);
    motionOk.removeEventListener?.("change", onMotionChange);
    finePointer.removeEventListener?.("change", onPointerChange);
    document.documentElement.classList.remove("custom-cursor");
    root.remove();
  };

  const onMotionChange = (e) => {
    if (!e.matches) disableCustom();
  };
  const onPointerChange = (e) => {
    if (!e.matches) disableCustom();
  };

  motionOk.addEventListener?.("change", onMotionChange);
  finePointer.addEventListener?.("change", onPointerChange);
}

/* ─────────────────────────────────────────────────────────
   INIT
───────────────────────────────────────────────────────── */
/* ─────────────────────────────────────────────────────────
   MORPHING WORD TICKER  (hero creative statement)
───────────────────────────────────────────────────────── */
function initMorphTicker() {
  const ticker = document.getElementById("morphTicker");
  const clip = ticker?.closest(".morph-ticker-clip");
  if (!ticker || !clip) return;

  const HOLD_MS = 3000;
  const FADE_OUT_MS = 280;
  const FADE_IN_MS = 320;
  const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
  const FADE_OUT = `opacity ${FADE_OUT_MS}ms ${EASE}, transform ${FADE_OUT_MS}ms ${EASE}`;
  const FADE_IN = `opacity ${FADE_IN_MS}ms ${EASE}, transform ${FADE_IN_MS}ms ${EASE}`;

  let current = 0;
  let holdTimer = null;
  let transitionTimer = null;
  let startTimer = null;
  let gen = 0;
  let reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let transitioning = false;

  function isArabic() {
    return document.documentElement.getAttribute("data-lang") === "ar";
  }

  function langKey() {
    return isArabic() ? "ar" : "en";
  }

  function allSpans() {
    return Array.from(ticker.querySelectorAll(":scope > span"));
  }

  function activeWords() {
    return allSpans().filter((s) => s.textContent.trim().length > 0);
  }

  function clearTimers() {
    if (holdTimer) {
      clearTimeout(holdTimer);
      holdTimer = null;
    }
    if (transitionTimer) {
      clearTimeout(transitionTimer);
      transitionTimer = null;
    }
    if (startTimer) {
      clearTimeout(startTimer);
      startTimer = null;
    }
  }

  function clearInlineMotion(el) {
    if (!el) return;
    el.style.transition = "";
    el.style.opacity = "";
    el.style.transform = "";
    el.style.visibility = "";
  }

  function hideWord(el) {
    if (!el) return;
    el.classList.remove("is-active", "is-exit", "is-enter", "is-measure");
    el.style.transition = "none";
    el.style.opacity = "0";
    el.style.visibility = "hidden";
    el.style.transform = "translateY(0.12em)";
  }

  function resetWordClasses() {
    allSpans().forEach((s) => {
      hideWord(s);
      clearInlineMotion(s);
      s.classList.remove("is-active", "is-exit", "is-enter", "is-measure");
    });
  }

  function measureMaxWidth(words) {
    let maxW = 0;
    words.forEach((s) => {
      s.classList.add("is-measure");
      s.style.visibility = "hidden";
      maxW = Math.max(maxW, s.scrollWidth || s.getBoundingClientRect().width || 0);
      s.classList.remove("is-measure");
    });
    return Math.ceil(Math.max(maxW, 1));
  }

  function syncLayout() {
    const isAr = isArabic();
    const spans = allSpans();

    spans.forEach((s) => {
      const on = s.textContent.trim().length > 0;
      s.hidden = !on;
      s.setAttribute("aria-hidden", on ? "false" : "true");
      s.style.width = "";
      s.style.minWidth = "";
      clearInlineMotion(s);
    });

    ticker.style.transform = "";
    ticker.style.transition = "";
    ticker.classList.remove("is-spinning");

    const words = activeWords();
    if (!words.length) return;

    const maxW = measureMaxWidth(words);
    words.forEach((s) => {
      s.style.width = `${maxW}px`;
      s.style.minWidth = `${maxW}px`;
    });
    clip.style.width = `${maxW}px`;
    clip.style.minWidth = `${maxW}px`;
    clip.style.alignSelf = isAr ? "flex-end" : "flex-start";

    current = ((current % words.length) + words.length) % words.length;
  }

  function showIndex(idx, { animate = false } = {}) {
    const words = activeWords();
    if (!words.length) return;
    const safe = ((idx % words.length) + words.length) % words.length;

    words.forEach((s, i) => {
      clearInlineMotion(s);
      s.classList.remove("is-exit", "is-enter", "is-measure");
      if (i === safe) {
        s.classList.add("is-active");
        s.style.visibility = "visible";
        s.style.opacity = "1";
        s.style.transform = "translateY(0)";
        if (!animate) s.style.transition = "none";
      } else {
        hideWord(s);
      }
    });

    // Ensure empty / hidden spans never paint
    allSpans().forEach((s) => {
      if (s.hidden || !s.textContent.trim()) hideWord(s);
    });

    current = safe;
    transitioning = false;
  }

  function scheduleHold(localGen, langAtStart) {
    holdTimer = setTimeout(() => {
      if (localGen !== gen || langKey() !== langAtStart) return;
      advance(localGen, langAtStart);
    }, HOLD_MS);
  }

  function advance(localGen, langAtStart) {
    const words = activeWords();
    if (words.length < 2) return;
    if (localGen !== gen || langKey() !== langAtStart) return;
    if (transitioning) return;

    if (reducedMotion) {
      const next = (current + 1) % words.length;
      showIndex(next, { animate: false });
      scheduleHold(localGen, langAtStart);
      return;
    }

    const fromIdx = current;
    const toIdx = (current + 1) % words.length;
    const fromEl = words[fromIdx];
    const toEl = words[toIdx];
    if (!fromEl || !toEl) return;

    transitioning = true;

    // Only one word may paint at a time — sequential fade kills Arabic ghost layers
    words.forEach((s, i) => {
      if (i !== fromIdx) hideWord(s);
    });

    fromEl.classList.remove("is-enter");
    fromEl.classList.add("is-active");
    fromEl.style.visibility = "visible";
    fromEl.style.opacity = "1";
    fromEl.style.transform = "translateY(0)";
    void fromEl.offsetWidth;

    fromEl.style.transition = FADE_OUT;
    fromEl.classList.remove("is-active");
    fromEl.classList.add("is-exit");
    fromEl.style.opacity = "0";
    fromEl.style.transform = "translateY(-0.1em)";

    transitionTimer = setTimeout(() => {
      if (localGen !== gen || langKey() !== langAtStart) return;

      hideWord(fromEl);

      toEl.style.transition = "none";
      toEl.classList.remove("is-exit", "is-active");
      toEl.classList.add("is-enter");
      toEl.style.visibility = "visible";
      toEl.style.opacity = "0";
      toEl.style.transform = "translateY(0.1em)";
      void toEl.offsetWidth;

      toEl.style.transition = FADE_IN;
      toEl.classList.remove("is-enter");
      toEl.classList.add("is-active");
      toEl.style.opacity = "1";
      toEl.style.transform = "translateY(0)";

      current = toIdx;

      transitionTimer = setTimeout(() => {
        if (localGen !== gen || langKey() !== langAtStart) return;
        words.forEach((s, i) => {
          if (i === toIdx) {
            s.classList.add("is-active");
            s.classList.remove("is-exit", "is-enter");
            s.style.visibility = "visible";
            s.style.opacity = "1";
            s.style.transform = "translateY(0)";
            clearInlineMotion(s);
          } else {
            hideWord(s);
          }
        });
        transitioning = false;
        scheduleHold(localGen, langAtStart);
      }, FADE_IN_MS + 32);
    }, FADE_OUT_MS + 24);
  }

  function start() {
    clearTimers();
    const localGen = ++gen;
    const langAtStart = langKey();
    transitioning = false;

    ticker.querySelectorAll("span[data-reel-clone]").forEach((el) => el.remove());
    resetWordClasses();
    syncLayout();

    const words = activeWords();
    if (!words.length) return;

    showIndex(0, { animate: false });

    if (words.length < 2) return;

    // Brief beat so the first word is readable, then begin the cycle.
    startTimer = setTimeout(() => {
      if (localGen !== gen || langKey() !== langAtStart) return;
      scheduleHold(localGen, langAtStart);
    }, reducedMotion ? 0 : 700);
  }

  function boot() {
    let booted = false;
    const run = () => {
      if (booted) return;
      booted = true;
      start();
    };
    if (document.fonts?.ready) {
      document.fonts.ready.then(run).catch(run);
    }
    setTimeout(run, 350);
  }

  boot();

  let resizeTimer = null;
  window.addEventListener("resize", () => {
    if (transitioning) return;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      const words = activeWords();
      if (!words.length) return;
      syncLayout();
      showIndex(current, { animate: false });
    }, 120);
  });

  const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
  const onMotion = () => {
    reducedMotion = motionMq.matches;
    current = 0;
    start();
  };
  if (typeof motionMq.addEventListener === "function") {
    motionMq.addEventListener("change", onMotion);
  } else if (typeof motionMq.addListener === "function") {
    motionMq.addListener(onMotion);
  }

  if (window.PortfolioI18n && typeof window.PortfolioI18n.onChange === "function") {
    window.PortfolioI18n.onChange(() => {
      current = 0;
      start();
    });
  }
}

/* ─────────────────────────────────────────────────────────
   INIT
───────────────────────────────────────────────────────── */
/* ─────────────────────────────────────────────────────────
   METRICS MODAL
───────────────────────────────────────────────────────── */
const METRIC_PALETTE_COUNT = 5;

function isLightTheme() {
  return document.documentElement.getAttribute("data-theme") === "light";
}

function getMetricPaletteRoot() {
  return document.getElementById("metricsModal") || document.documentElement;
}

function getMetricPalette() {
  if (!_metricPalette) {
    const root = getMetricPaletteRoot();
    const style = getComputedStyle(root);
    _metricPalette = Array.from({ length: METRIC_PALETTE_COUNT }, (_, i) => {
      const n = i + 1;
      return {
        fill: style.getPropertyValue(`--dash-viz-${n}`).trim(),
        glow: style.getPropertyValue(`--dash-viz-${n}-glow`).trim(),
      };
    });
  }
  return _metricPalette;
}

function metricColor(i) {
  const palette = getMetricPalette();
  return palette[i % palette.length];
}

function vizRgba(hex, alpha) {
  const h = String(hex || "").replace("#", "");
  if (h.length < 6) return `rgba(133, 46, 78, ${alpha})`;
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function metricTextColor() {
  const text = getComputedStyle(getMetricPaletteRoot()).getPropertyValue("--dash-text").trim();
  return text || "#F8F1E8";
}

function metricLabelColor() {
  const label = getComputedStyle(getMetricPaletteRoot()).getPropertyValue("--dash-label").trim();
  return label || "rgba(234, 223, 213, 0.84)";
}

function parseMetricValue(str) {
  const match = String(str).match(/[\d.]+/);
  return match ? parseFloat(match[0]) : 0;
}

function formatAnimatedValue(num, original) {
  const originalStr = String(original);
  const decimals = (originalStr.match(/\.(\d+)/) || [, "2"])[1].length;
  const formatted = num.toFixed(decimals);
  const withUnit = /%|٪/.test(originalStr) ? `${formatted}%` : formatted;
  return formatLocaleNumerals(withUnit);
}

let metricsAnimToken = 0;

function animateCount(el, endValue, originalStr, duration = 900, token = metricsAnimToken) {
  const start = performance.now();
  function tick(now) {
    if (token !== metricsAnimToken) return;
    const t = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - t, 3);
    el.textContent = formatAnimatedValue(endValue * ease, originalStr);
    if (t < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

function sectionHdr(title, meta = "") {
  return `<div class="metrics-section-hdr">
    <div class="metrics-section-titles">
      <span class="metrics-section-label">${title}</span>
      ${meta ? `<span class="metrics-section-meta">${meta}</span>` : ""}
    </div>
  </div>`;
}

function buildHeroHTML(stat, idx) {
  if (!stat) return "";
  const hint = stat.hint || metricHint(stat._rawLabel || stat.label);
  return `
    <div id="modalHero" class="metrics-hero" data-idx="${idx}">
      <span class="metrics-hero-kicker">${tt("metrics.primaryResult", "Primary result")}</span>
      <div class="metrics-hero-row">
        <span class="metrics-hero-value" data-raw="${stat.value}">${formatLocaleNumerals("0")}</span>
        <div class="metrics-hero-copy">
          <span class="metrics-hero-label">${stat.label}</span>
          ${hint ? `<p class="metrics-hero-hint">${hint}</p>` : ""}
          ${stat.sub ? `<span class="metrics-hero-sub">${stat.sub}</span>` : ""}
        </div>
      </div>
    </div>`;
}

function buildKpiGridHTML(stats, skipIndex = -1) {
  const items = stats
    .map((s, i) => ({ s, i }))
    .filter(({ i }) => i !== skipIndex);
  if (!items.length) return "";
  const cols = Math.min(Math.max(items.length, 1), 4);
  return `
    <section class="metrics-block metrics-kpi-block">
      ${sectionHdr(
        tt("metrics.evalSummary", "Evaluation summary"),
        tt("metrics.evalSummaryMeta", "Supporting held-out test metrics")
      )}
      <div class="metrics-kpi-grid" role="list" style="--kpi-cols:${cols}">
        ${items.map(({ s, i }) => {
          const hint = s.hint || metricHint(s._rawLabel || s.label);
          return `
            <div class="metrics-kpi" data-idx="${i}" role="listitem" tabindex="0">
              <span class="metrics-kpi-value" data-raw="${s.value}">${formatLocaleNumerals("0")}</span>
              <span class="metrics-kpi-label">${s.label}</span>
              ${hint ? `<span class="metrics-kpi-hint">${hint}</span>` : ""}
            </div>`;
        }).join("")}
      </div>
    </section>`;
}

function buildMetricsDetailTableHTML(stats) {
  if (!stats.length) return "";
  return `
    <section class="metrics-block metrics-detail-block">
      ${sectionHdr(
        tt("metrics.detailTable", "Detailed evaluation metrics"),
        tt("metrics.detailTableMeta", "Name, result, and plain-language meaning")
      )}
      <div class="metrics-detail-table-wrap">
        <table class="metrics-detail-table">
          <thead>
            <tr>
              <th scope="col">${tt("metrics.col.metric", "Metric")}</th>
              <th scope="col">${tt("metrics.col.result", "Result")}</th>
              <th scope="col">${tt("metrics.col.meaning", "Meaning")}</th>
            </tr>
          </thead>
          <tbody>
            ${stats.map((s, i) => {
              const hint = s.hint || metricHint(s._rawLabel || s.label) || s.sub || "";
              return `
                <tr data-idx="${i}">
                  <td class="metrics-detail-name">${s.label}</td>
                  <td class="metrics-detail-value">${formatLocaleNumerals(s.value)}</td>
                  <td class="metrics-detail-meaning">${hint}</td>
                </tr>`;
            }).join("")}
          </tbody>
        </table>
      </div>
    </section>`;
}

/** Editorial overview shared by all evaluation dashboards (KHOTAA design language). */
function buildEditorialOverviewHTML(stats, heroIdx, perClass = [], perClassMetricKey = "") {
  return `
    ${buildKpiGridHTML(stats, heroIdx)}
    ${buildPerClassHTML(perClass, perClassMetricKey, { showRanks: false, inline: true })}
    ${buildMetricsDetailTableHTML(stats)}`;
}

function usesEditorialDashboard(layout) {
  return layout === "khotaa" || layout === "hajj" || layout === "skin" || layout === "arainsights";
}

function buildFactsHTML(facts) {
  if (!facts.length) return "";
  return `
    <div class="metrics-facts-inner">
      ${sectionHdr(tt("metrics.context", "Context"), tt("metrics.contextMeta", "Dataset & scope"))}
      <dl class="metrics-facts-list">
        ${facts.map((f) => `
          <div class="metrics-fact">
            <dt>${f.label}</dt>
            <dd>
              <span class="metrics-fact-value">${formatLocaleNumerals(f.value)}</span>
              ${f.sub ? `<span class="metrics-fact-sub">${f.sub}</span>` : ""}
            </dd>
          </div>`).join("")}
      </dl>
    </div>`;
}

function buildDistributionHTML(items) {
  if (!items.length) return "";
  const total = items.reduce((sum, d) => sum + (Number(d.value) || 0), 0) || 1;
  return `
    ${sectionHdr(
      tt("metrics.sentimentDist", "Sentiment distribution"),
      tt("metrics.sentimentDistMeta", "Balanced labeled reviews in the evaluation dataset")
    )}
    <div class="metrics-dist-stack" role="img" aria-label="${tt("metrics.sentimentDist", "Sentiment distribution")}">
      ${items.map((d, i) => {
        const pct = Math.round(((Number(d.value) || 0) / total) * 100);
        const tone = d.tone || (i === 0 ? "positive" : "negative");
        return `
          <div class="metrics-dist-row" data-tone="${tone}">
            <div class="metrics-dist-meta">
              <span class="metrics-dist-swatch" aria-hidden="true"></span>
              <span class="metrics-dist-label">${d.label}</span>
              <span class="metrics-dist-count">${formatLocaleNumerals(Number(d.value).toLocaleString("en-US"))}</span>
            </div>
            <div class="metrics-hbar-track" aria-hidden="true">
              <div class="metrics-hbar-fill" data-w="${pct}%" style="width:0"></div>
            </div>
            <span class="metrics-dist-share">${formatLocaleNumerals(d.share || `${pct}%`)}</span>
          </div>`;
      }).join("")}
    </div>
    <p class="metrics-inline-note">${tt("metrics.sentimentNote", "Shows labeled dataset balance — not live prediction volume.")}</p>`;
}

function buildHBarRows(stats, startIdx = 0) {
  return stats.map((s, i) => {
    const idx = startIdx + i;
    const c = metricColor(idx);
    const pct = Math.min(parseMetricValue(s.value), 100);
    const hint = s.hint || metricHint(s._rawLabel || s.label);
    return `
      <div class="metrics-hbar-row" data-idx="${idx}" tabindex="0" style="--metric-tint:${c.fill}">
        <div class="metrics-hbar-meta">
          <span class="metrics-hbar-label">${s.label}</span>
          ${hint ? `<span class="metrics-hbar-hint">${hint}</span>` : ""}
        </div>
        <div class="metrics-hbar-track" aria-hidden="true">
          <div class="metrics-hbar-fill" data-w="${pct}%" data-color="${c.fill}"
               style="width:0;background:${c.fill}"></div>
        </div>
        <span class="metrics-hbar-value" data-raw="${s.value}">${formatLocaleNumerals("0")}</span>
      </div>`;
  }).join("");
}

function buildGroupedStatsHTML(stats, groups, opts = {}) {
  if (!stats.length) return "";
  const skipIndex = Number.isInteger(opts.skipIndex) ? opts.skipIndex : -1;
  if (!groups || !groups.length) {
    const rows = stats
      .map((s, i) => ({ s, i }))
      .filter(({ i }) => i !== skipIndex)
      .map(({ s, i }) => {
        const c = metricColor(i);
        const pct = Math.min(parseMetricValue(s.value), 100);
        const hint = s.hint || metricHint(s._rawLabel || s.label);
        return `
          <div class="metrics-hbar-row" data-idx="${i}" tabindex="0" style="--metric-tint:${c.fill}">
            <div class="metrics-hbar-meta">
              <span class="metrics-hbar-label">${s.label}</span>
              ${hint ? `<span class="metrics-hbar-hint">${hint}</span>` : ""}
            </div>
            <div class="metrics-hbar-track" aria-hidden="true">
              <div class="metrics-hbar-fill" data-w="${pct}%" style="width:0;background:${c.fill}"></div>
            </div>
            <span class="metrics-hbar-value" data-raw="${s.value}">${formatLocaleNumerals("0")}</span>
          </div>`;
      }).join("");
    return `
      <section class="metrics-block">
        ${sectionHdr(tt("projects.metricOverview", "Metric Overview"), tt("metrics.overviewMeta", "Held-out test evaluation"))}
        <div class="metrics-hbar-list">${rows}</div>
      </section>`;
  }

  return groups.map((g) => {
    const indexed = stats
      .map((s, i) => ({ s, i }))
      .filter(({ s, i }) => s.group === g.id && i !== skipIndex);
    if (!indexed.length) return "";
    const rows = indexed.map(({ s, i }) => {
      const c = metricColor(i);
      const pct = Math.min(parseMetricValue(s.value), 100);
      const hint = s.hint || metricHint(s._rawLabel || s.label);
      return `
        <div class="metrics-hbar-row" data-idx="${i}" tabindex="0" style="--metric-tint:${c.fill}">
          <div class="metrics-hbar-meta">
            <span class="metrics-hbar-label">${s.label}</span>
            ${hint ? `<span class="metrics-hbar-hint">${hint}</span>` : ""}
            ${s.sub ? `<span class="metrics-hbar-sub">${s.sub}</span>` : ""}
          </div>
          <div class="metrics-hbar-track" aria-hidden="true">
            <div class="metrics-hbar-fill" data-w="${pct}%" style="width:0;background:${c.fill}"></div>
          </div>
          <span class="metrics-hbar-value" data-raw="${s.value}">${formatLocaleNumerals("0")}</span>
        </div>`;
    }).join("");
    return `
      <section class="metrics-block" data-group="${g.id}">
        ${sectionHdr(tt(g.titleKey, g.id), g.metaKey ? tt(g.metaKey, "") : "")}
        <div class="metrics-hbar-list">${rows}</div>
      </section>`;
  }).join("");
}

function buildRadarSVG(stats) {
  if (stats.length < 3) return "";
  const n = stats.length;
  const cx = 120, cy = 120, maxR = 78;
  const levels = 4;
  const light = isLightTheme();
  const ringStroke = getComputedStyle(getMetricPaletteRoot())
    .getPropertyValue("--dash-radar-ring").trim()
    || (light ? "rgba(92, 32, 64, 0.18)" : "rgba(232, 210, 218, 0.14)");
  const accent = metricColor(0).fill;

  const rings = [];
  for (let l = levels; l >= 1; l--) {
    const r = (l / levels) * maxR;
    rings.push(
      `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${ringStroke}" stroke-width="1" />`
    );
  }

  const spokes = stats.map((_, i) => {
    const angle = (Math.PI * 2 * i / n) - Math.PI / 2;
    const x2 = cx + maxR * Math.cos(angle);
    const y2 = cy + maxR * Math.sin(angle);
    return `<line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"
                  stroke="${ringStroke}" stroke-width="1" />`;
  }).join("");

  const points = stats.map((s, i) => {
    const angle = (Math.PI * 2 * i / n) - Math.PI / 2;
    const val = Math.min(parseMetricValue(s.value) / 100, 1);
    const r = val * maxR;
    const lx = cx + (maxR + 22) * Math.cos(angle);
    const ly = cy + (maxR + 22) * Math.sin(angle);
    const short = (s._rawLabel || s.label).length > 12
      ? String(s._rawLabel || s.label).split(/[\s@]/)[0]
      : (s.label || "");
    return {
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
      lx, ly, short,
      color: accent,
      textColor: light ? metricTextColor() : metricLabelColor(),
    };
  });

  const polygon = points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const fillOp = light ? 0.16 : 0.22;

  const dots = points.map((p, i) =>
    `<g class="radar-point" data-idx="${i}" tabindex="0" role="img"
         aria-label="${stats[i].label}: ${formatLocaleNumerals(stats[i].value)}">
       <circle class="radar-hit" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="12" fill="${p.color}" opacity="0" />
       <circle class="radar-dot" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.5"
               fill="${p.color}" stroke="${light ? "#FFFAF7" : "#23141A"}" stroke-width="1.5" />
     </g>`
  ).join("");

  const labels = points.map((p) => {
    const anchor = Math.abs(p.lx - cx) < 10 ? "middle" : (p.lx > cx ? "start" : "end");
    const dy = p.ly > cy ? 5 : -3;
    return `<text x="${p.lx.toFixed(1)}" y="${(p.ly + dy).toFixed(1)}" text-anchor="${anchor}" class="radar-label" fill="${p.textColor}">${p.short}</text>`;
  }).join("");

  return `
    <svg class="metrics-radar-svg" viewBox="0 0 240 240" role="img" aria-label="${tt("metrics.radar", "Performance profile")}">
      <g class="radar-rings">${rings.join("")}</g>
      <g class="radar-spokes">${spokes}</g>
      <polygon class="radar-polygon" points="${polygon}"
               fill="${vizRgba(accent, fillOp)}" stroke="${accent}" stroke-width="1.75" stroke-linejoin="round" />
      <g class="radar-dots">${dots}</g>
      <g class="radar-labels">${labels}</g>
    </svg>`;
}

function buildChartHTML(stats, layout) {
  // Editorial dashboards use KPI grid + detail table (+ project-specific blocks).
  // No redundant progress-bar / radar charts.
  if (!stats.length || usesEditorialDashboard(layout)) return "";
  return "";
}

function buildComparisonHTML(rows) {
  if (!rows || !rows.length) return "";
  return `
    <section class="metrics-block">
      ${sectionHdr(
        tt("metrics.modelCompare", "Model comparison"),
        tt("metrics.modelCompareMeta", "Held-out test accuracy & Macro-F1")
      )}
      <div class="metrics-compare-table-wrap">
        <table class="metrics-compare-table">
          <thead>
            <tr>
              <th scope="col">${tt("metrics.col.model", "Model")}</th>
              <th scope="col">${tt("metrics.col.stage", "Stage")}</th>
              <th scope="col">${tt("metrics.col.accuracy", "Accuracy")}</th>
              <th scope="col">${tt("metrics.col.macroF1", "Macro-F1")}</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map((row) => `
              <tr class="${row.best ? "is-best" : ""}">
                <td>${row.model}</td>
                <td>${row.stage}</td>
                <td class="metrics-num">${formatLocaleNumerals(row.accuracy)}</td>
                <td class="metrics-num">${formatLocaleNumerals(row.f1)}${row.best ? ` <span class="metrics-inline-badge">${tt("metrics.best", "Best")}</span>` : ""}</td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
      <p class="metrics-inline-note">${tt("metrics.modelCompareNote", "Model evaluation only — not platform or business integration validation.")}</p>
    </section>`;
}

function buildPerClassHTML(perClass, metricKey, opts = {}) {
  if (!perClass.length) return "";
  const showRanks = opts.showRanks !== false;
  const title = opts.inline
    ? tt("metrics.classPerformance", "Class-wise performance")
    : tt("metrics.breakdown", "Class breakdown");
  const meta = tt(metricKey || "metrics.perClassScore", "Per-class performance");
  return `
    <section class="metrics-block metrics-perclass-block">
      ${sectionHdr(title, meta)}
      <div class="metrics-hbar-list metrics-perclass-list" role="img" aria-label="${meta}">
        ${(() => {
          const values = perClass.map((c) => c.value);
          const maxV = Math.max(...values);
          const minV = Math.min(...values);
          return perClass.map((c, i) => {
            const col = metricColor(i);
            let rank = "";
            if (showRanks) {
              if (c.best || c.value === maxV) {
                rank = `<span class="metrics-rank best">${tt("metrics.best", "Best")}</span>`;
              } else if (c.value === minV) {
                rank = `<span class="metrics-rank low">${tt("metrics.lowest", "Lowest")}</span>`;
              }
            }
            const pctLabel = `${Number(c.value).toFixed(2)}%`;
            return `
              <div class="metrics-hbar-row" style="--metric-tint:${col.fill}">
                <div class="metrics-hbar-meta">
                  <span class="metrics-hbar-label">${c.label}</span>
                  ${rank}
                </div>
                <div class="metrics-hbar-track" aria-hidden="true">
                  <div class="metrics-hbar-fill" data-w="${c.value}%" style="width:0;background:${col.fill}"></div>
                </div>
                <span class="metrics-hbar-value" data-raw="${pctLabel}">${formatLocaleNumerals("0.00%")}</span>
              </div>`;
          }).join("");
        })()}
      </div>
      ${showRanks ? `
      <div class="metrics-footer">
        <span class="metrics-legend-item">
          <span class="metrics-legend-dot dot-viz-best"></span>${tt("metrics.bestClass", "Best performing class")}
        </span>
        <span class="metrics-legend-item">
          <span class="metrics-legend-dot dot-viz-worst"></span>${tt("metrics.lowestClass", "Lowest performing class")}
        </span>
      </div>` : ""}
    </section>`;
}

function initMetricsModal() {
  const modal        = document.getElementById("metricsModal");
  const closeBtn     = document.getElementById("metricsClose");
  const backdrop     = modal.querySelector(".metrics-backdrop");
  const tooltip      = document.getElementById("metricsTooltip");
  const tabsNav      = document.getElementById("metricsTabsNav");
  const tabOverview  = document.getElementById("metricsTabOverview");
  const tabBreakdown = document.getElementById("metricsTabBreakdown");
  let activeFilter   = null;
  let activeTab      = "overview";
  let hasBreakdownTab = false;
  let ignoreBackdropClick = false;

  function showTooltip(text, x, y) {
    if (!tooltip || !text) return;
    tooltip.textContent = text;
    tooltip.classList.add("visible");
    tooltip.setAttribute("aria-hidden", "false");
    const pad = 12;
    const rect = tooltip.getBoundingClientRect();
    const left = Math.min(x + pad, window.innerWidth - rect.width - pad);
    const top  = Math.max(y - rect.height - pad, pad);
    tooltip.style.left = `${Math.max(left, pad)}px`;
    tooltip.style.top  = `${top}px`;
  }

  function hideTooltip() {
    if (!tooltip) return;
    tooltip.classList.remove("visible");
    tooltip.setAttribute("aria-hidden", "true");
  }

  function setHighlight(idx) {
    const modalBody = modal.querySelector(".metrics-panel-body");
    if (!modalBody) return;
    modalBody.querySelectorAll("[data-idx]").forEach((el) => {
      const match = el.dataset.idx === String(idx);
      el.classList.toggle("is-highlighted", idx !== null && match);
      el.classList.toggle("is-dimmed", idx !== null && !match);
    });
  }

  function setFilter(idx) {
    activeFilter = activeFilter === idx ? null : idx;
    setHighlight(activeFilter);
  }

  function switchTab(tab) {
    activeTab = tab;
    if (!hasBreakdownTab) return;

    tabsNav.querySelectorAll(".metrics-tab").forEach((btn) => {
      const selected = btn.dataset.tab === tab;
      btn.classList.toggle("is-active", selected);
      btn.setAttribute("aria-selected", selected ? "true" : "false");
    });

    tabOverview.classList.toggle("is-active", tab === "overview");
    tabBreakdown.classList.toggle("is-active", tab === "breakdown");
    tabOverview.hidden = tab !== "overview";
    tabBreakdown.hidden = tab !== "breakdown";
    activeFilter = null;
    setHighlight(null);
  }

  function wireDashboardInteractions(stats) {
    hideTooltip();
    activeFilter = null;

    const bindHover = (el, text) => {
      el.addEventListener("mouseenter", (e) => showTooltip(text, e.clientX, e.clientY));
      el.addEventListener("mousemove", (e) => showTooltip(text, e.clientX, e.clientY));
      el.addEventListener("mouseleave", hideTooltip);
      el.addEventListener("focus", () => {
        const r = el.getBoundingClientRect();
        showTooltip(text, r.left + 20, r.top);
      });
      el.addEventListener("blur", hideTooltip);
    };

    modal.querySelectorAll(".metrics-hbar-row[data-idx], .metrics-hero[data-idx], .metrics-kpi[data-idx], .radar-point[data-idx]").forEach((el) => {
      const i = Number(el.dataset.idx);
      const s = stats[i];
      if (!s) return;
      const tip = `${s.label}\n${formatLocaleNumerals(s.value)}${s.hint ? `\n${s.hint}` : ""}${s.sub ? `\n${s.sub}` : ""}`;
      bindHover(el, tip);
      el.addEventListener("mouseenter", () => setHighlight(i));
      el.addEventListener("mouseleave", () => {
        if (activeFilter === null) setHighlight(null);
        else setHighlight(activeFilter);
      });
      el.addEventListener("click", () => setFilter(i));
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setFilter(i);
        }
      });
    });

    tabsNav.querySelectorAll(".metrics-tab").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
      btn.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          switchTab(btn.dataset.tab);
        }
      });
    });
  }

  function openModal(idx, opts = {}) {
    const base = projects[idx];
    if (!base || !base.metrics) return;
    const p = localizedProject(base);
    const keepTab = opts.preserveTab ? activeTab : "overview";
    const m = p.metrics;
    const layout = m.layout || "default";

    closeOverviewModalFn?.({ updateRoute: false });

    activeFilter = null;
    activeTab = "overview";
    hideTooltip();
    modal.dataset.projectIdx = String(idx);
    modal.dataset.layout = layout;
    // Keep modal chrome LTR for charts/tables; prose nodes get explicit RTL dir.
    const proseDir = getSiteLang() === "ar" ? "rtl" : "ltr";
    modal.setAttribute("dir", "ltr");
    modal.setAttribute("data-prose-dir", proseDir);
    if (opts.updateRoute !== false) {
      syncProjectRouteFn?.(base.slug || String(idx), { mode: opts.routeMode || "push" });
    }

    const badgeEl = document.getElementById("modalBadge");
    const titleEl = document.getElementById("modalTitle");
    const summaryEl = document.getElementById("modalSummary");
    if (badgeEl) {
      badgeEl.textContent = p.badge || "";
      badgeEl.setAttribute("dir", proseDir);
    }
    if (titleEl) {
      titleEl.textContent = p.title;
      titleEl.setAttribute("dir", proseDir);
      titleEl.setAttribute("lang", getSiteLang() === "ar" ? "ar" : "en");
    }
    if (summaryEl) {
      summaryEl.textContent = formatLocaleNumerals(m.summary || "");
      summaryEl.setAttribute("dir", proseDir);
      summaryEl.setAttribute("lang", getSiteLang() === "ar" ? "ar" : "en");
    }

    const noteEl = document.getElementById("modalNote");
    if (noteEl) {
      if (m.noteKey) {
        noteEl.textContent = tt(m.noteKey, "");
        noteEl.hidden = !noteEl.textContent;
      } else {
        noteEl.textContent = "";
        noteEl.hidden = true;
      }
      noteEl.setAttribute("dir", proseDir);
    }

    const heroEl = document.getElementById("modalHero");
    const factsEl = document.getElementById("modalFacts");
    const distEl = document.getElementById("modalDistribution");
    const statsEl = document.getElementById("modalStats");
    const chartEl = document.getElementById("modalChart");
    const compareEl = document.getElementById("modalComparison");
    const perClassEl = document.getElementById("modalPerClass");
    const placeholder = document.getElementById("modalPlaceholder");

    const facts = m.facts || [];
    const stats = m.stats || [];
    const perClass = m.perClass || [];
    const distribution = m.distribution || [];
    const comparison = m.comparison || [];
    const groups = m.groups || [];
    const editorial = usesEditorialDashboard(layout);
    // Editorial layouts fold class performance into the overview (no second tab).
    const hasBreakdown = perClass.length > 0 && !editorial;
    hasBreakdownTab = hasBreakdown;

    const heroIdx = Number.isInteger(m.heroIndex) ? m.heroIndex : 0;
    const heroStat = stats[heroIdx] || null;

    {
      const heroTarget = document.getElementById("modalHero");
      if (heroTarget) {
        if (heroStat) {
          heroTarget.outerHTML = buildHeroHTML(heroStat, heroIdx).trim();
          const heroNode = document.getElementById("modalHero");
          if (heroNode) heroNode.hidden = false;
        } else {
          heroTarget.innerHTML = "";
          heroTarget.hidden = true;
        }
      }
    }

    if (factsEl) {
      if (facts.length) {
        factsEl.innerHTML = buildFactsHTML(facts);
        factsEl.hidden = false;
      } else {
        factsEl.innerHTML = "";
        factsEl.hidden = true;
      }
    }

    if (distEl) {
      if (distribution.length) {
        distEl.innerHTML = buildDistributionHTML(distribution);
        distEl.hidden = false;
      } else {
        distEl.innerHTML = "";
        distEl.hidden = true;
      }
    }

    if (hasBreakdown) {
      tabsNav.hidden = false;
      tabsNav.innerHTML = `
        <button type="button" class="metrics-tab is-active" role="tab" data-tab="overview"
                aria-selected="true" aria-controls="metricsTabOverview">${tt("projects.tabOverview", "Overview")}</button>
        <button type="button" class="metrics-tab" role="tab" data-tab="breakdown"
                aria-selected="false" aria-controls="metricsTabBreakdown">${tt("projects.tabBreakdown", "Breakdown")}</button>`;
      tabOverview.hidden = false;
      tabBreakdown.hidden = true;
      tabOverview.classList.add("is-active");
      tabBreakdown.classList.remove("is-active");
    } else {
      tabsNav.hidden = true;
      tabsNav.innerHTML = "";
      tabOverview.hidden = false;
      tabBreakdown.hidden = true;
      tabOverview.classList.add("is-active");
    }

    if (editorial && stats.length) {
      statsEl.innerHTML = buildEditorialOverviewHTML(stats, heroIdx, perClass, m.perClassMetricKey);
      statsEl.style.display = "flex";
      placeholder.style.display = "none";
      chartEl.innerHTML = "";
      chartEl.style.display = "none";
      perClassEl.style.display = "none";
      perClassEl.innerHTML = "";
    } else if (stats.length) {
      statsEl.innerHTML = buildGroupedStatsHTML(stats, groups, { skipIndex: heroIdx });
      statsEl.style.display = "flex";
      placeholder.style.display = "none";

      const chartHTML = buildChartHTML(stats, layout);
      if (chartHTML) {
        chartEl.innerHTML = chartHTML;
        chartEl.style.display = "block";
      } else {
        chartEl.innerHTML = "";
        chartEl.style.display = "none";
      }

      if (hasBreakdown) {
        perClassEl.innerHTML = buildPerClassHTML(perClass, m.perClassMetricKey);
        perClassEl.style.display = "block";
      } else {
        perClassEl.style.display = "none";
        perClassEl.innerHTML = "";
      }
    } else {
      statsEl.innerHTML = "";
      statsEl.style.display = "none";
      chartEl.innerHTML = "";
      chartEl.style.display = "none";
      perClassEl.style.display = "none";
      perClassEl.innerHTML = "";
      placeholder.style.display = (facts.length || distribution.length || comparison.length) ? "none" : "flex";
    }

    if (compareEl) {
      if (comparison.length) {
        compareEl.innerHTML = buildComparisonHTML(comparison);
        compareEl.hidden = false;
      } else {
        compareEl.innerHTML = "";
        compareEl.hidden = true;
      }
    }

    resetProjectsDragState?.();
    ignoreBackdropClick = true;
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
    // Ignore the opening gesture so it cannot immediately dismiss via backdrop.
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        ignoreBackdropClick = false;
      });
    });

    if (keepTab === "breakdown" && hasBreakdown) switchTab("breakdown");

    wireDashboardInteractions(stats);

    metricsAnimToken += 1;
    const animToken = metricsAnimToken;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (animToken !== metricsAnimToken) return;
        modal.querySelectorAll(".metrics-hbar-fill").forEach((bar) => {
          bar.style.width = bar.dataset.w;
        });
        const poly = modal.querySelector(".radar-polygon");
        if (poly) poly.classList.add("radar-polygon-visible");

        const heroVal = modal.querySelector(".metrics-hero-value[data-raw]");
        if (heroVal) animateCount(heroVal, parseMetricValue(heroVal.dataset.raw), heroVal.dataset.raw, 900, animToken);

        modal.querySelectorAll(".metrics-kpi-value[data-raw]").forEach((el) => {
          animateCount(el, parseMetricValue(el.dataset.raw), el.dataset.raw, 900, animToken);
        });

        modal.querySelectorAll(".metrics-hbar-value[data-raw]").forEach((el) => {
          const raw = el.dataset.raw;
          if (String(raw).includes("%") || (/^[^\d.]*[\d.]+/.test(String(raw)) && String(raw).includes("."))) {
            animateCount(el, parseMetricValue(raw), /%/.test(String(raw)) ? raw : `${parseFloat(raw).toFixed(2)}%`, 900, animToken);
          } else {
            animateCount(el, parseMetricValue(raw), raw, 900, animToken);
          }
        });
      });
    });
  }

  function closeModal(opts = {}) {
    if (!modal.classList.contains("open")) return;
    modal.classList.remove("open");
    delete modal.dataset.projectIdx;
    delete modal.dataset.layout;
    document.body.style.overflow = "";
    hideTooltip();
    activeFilter = null;
    ignoreBackdropClick = false;
    metricsAnimToken += 1;
    resetProjectsDragState?.();
    if (opts.updateRoute !== false) clearProjectRouteFn?.();
  }

  closeBtn.addEventListener("click", (e) => {
    e.preventDefault();
    closeModal();
  });
  backdrop.addEventListener("click", () => {
    if (ignoreBackdropClick) return;
    closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
  });

  resetMetricsTabFn = () => {
    activeTab = "overview";
    activeFilter = null;
    if (hasBreakdownTab) switchTab("overview");
  };

  openMetricsModalFn = openModal;
  closeMetricsModalFn = closeModal;
}

function overviewCaseListHTML(items) {
  return `<ul class="overview-case-list">${(items || []).map((item) => `<li>${escapeHtml(formatLocaleNumerals(item))}</li>`).join("")}</ul>`;
}

function renderOverviewCase(caseStudy, proseDir, proseLang) {
  const root = document.getElementById("overviewModalCase");
  if (!root || !caseStudy) return;
  const findings = (caseStudy.findings || []).map((item) => `
    <div class="overview-proof-card">
      <div class="overview-proof-value" dir="ltr">${escapeHtml(formatLocaleNumerals(item.value))}</div>
      <div class="overview-proof-label">${escapeHtml(item.label)}</div>
    </div>`).join("");
  const pages = (caseStudy.pages || []).map((page) => `
    <article class="overview-cap-card">
      <h3 class="overview-cap-title">${escapeHtml(page.title)}</h3>
      ${overviewCaseListHTML(page.items)}
    </article>`).join("");
  const links = (caseStudy.links || []).map((link) => `
    <a class="overview-case-link" href="${escapeHtml(link.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(link.label)}</a>`).join("");

  root.hidden = false;
  root.setAttribute("dir", proseDir);
  root.setAttribute("lang", proseLang);
  root.innerHTML = `
    <section class="overview-case-section">
      <h3 class="overview-section-title">${escapeHtml(caseStudy.overviewTitle)}</h3>
      <p class="overview-case-text">${escapeHtml(formatLocaleNumerals(caseStudy.overview))}</p>
    </section>
    <section class="overview-case-section">
      <h3 class="overview-section-title">${escapeHtml(caseStudy.objectivesTitle)}</h3>
      ${overviewCaseListHTML(caseStudy.objectives)}
    </section>
    <section class="overview-case-section">
      <h3 class="overview-section-title">${escapeHtml(caseStudy.datasetTitle)}</h3>
      ${overviewCaseListHTML(caseStudy.dataset)}
      <a class="overview-case-source" href="${escapeHtml(caseStudy.sourceUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(caseStudy.sourceLabel)}</a>
    </section>
    <section class="overview-case-section">
      <h3 class="overview-section-title">${escapeHtml(caseStudy.toolsTitle)}</h3>
      <ul class="overview-stack-list">${(caseStudy.tools || []).map((tool) => `<li>${escapeHtml(tool)}</li>`).join("")}</ul>
    </section>
    <section class="overview-case-section">
      <h3 class="overview-section-title">${escapeHtml(caseStudy.methodTitle)}</h3>
      ${overviewCaseListHTML(caseStudy.method)}
    </section>
    <section class="overview-case-section">
      <h3 class="overview-section-title">${escapeHtml(caseStudy.findingsTitle)}</h3>
      <div class="overview-proof overview-case-metrics">${findings}</div>
      <h4 class="overview-case-subtitle">${escapeHtml(caseStudy.insightsTitle)}</h4>
      ${overviewCaseListHTML(caseStudy.insights)}
      <p class="overview-case-note">${escapeHtml(caseStudy.associationNote)}</p>
    </section>
    <section class="overview-case-section">
      <h3 class="overview-section-title">${escapeHtml(caseStudy.dashboardTitle)}</h3>
      <figure class="overview-case-figure">
        <img src="${escapeHtml(caseStudy.image)}" alt="${escapeHtml(caseStudy.imageAlt)}" width="3017" height="1900">
      </figure>
      <div class="overview-cap-grid">${pages}</div>
      ${overviewCaseListHTML(caseStudy.dashboardFacts)}
    </section>
    <div class="overview-case-links">${links}</div>
  `;
}

function clearOverviewCase() {
  const root = document.getElementById("overviewModalCase");
  const modal = document.getElementById("overviewModal");
  if (root) {
    root.hidden = true;
    root.innerHTML = "";
  }
  modal?.classList.remove("is-case");
}

function initOverviewModal() {
  const modal    = document.getElementById("overviewModal");
  const closeBtn = document.getElementById("overviewClose");
  const backdrop = modal?.querySelector(".overview-backdrop");
  if (!modal || !closeBtn || !backdrop) return;

  function openOverview(idx, opts = {}) {
    const base = projects[idx];
    if (!base || !base.desc) return;
    const p = localizedProject(base);

    // Prefer a single details surface at a time
    closeMetricsModalFn?.({ updateRoute: false });

    const badgeEl = document.getElementById("overviewModalBadge");
    const titleEl = document.getElementById("overviewModalTitle");
    const descEl  = document.getElementById("overviewModalDesc");

    const proseDir = getSiteLang() === "ar" ? "rtl" : "ltr";
    const proseLang = getSiteLang() === "ar" ? "ar" : "en";
    // Keep shell LTR; Arabic alignment comes from data-lang CSS + prose dir.
    modal.setAttribute("dir", "ltr");
    modal.setAttribute("data-prose-dir", proseDir);

    if (badgeEl) {
      const overviewBadge = p.overviewBadge || p.badge || "";
      badgeEl.textContent = overviewBadge;
      badgeEl.hidden = !overviewBadge;
      badgeEl.setAttribute("dir", proseDir);
    }
    if (titleEl) {
      titleEl.textContent = p.title;
      titleEl.setAttribute("dir", proseDir);
      titleEl.setAttribute("lang", proseLang);
    }
    if (p.caseStudy) {
      if (descEl) {
        descEl.hidden = true;
        descEl.textContent = "";
      }
      modal.classList.add("is-case");
      renderOverviewCase(p.caseStudy, proseDir, proseLang);
    } else {
      clearOverviewCase();
      if (descEl) {
        descEl.hidden = false;
        descEl.textContent = formatLocaleNumerals(p.desc);
        descEl.setAttribute("dir", proseDir);
        descEl.setAttribute("lang", proseLang);
      }
    }

    modal.dataset.projectIdx = String(idx);
    resetProjectsDragState?.();
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
    closeBtn.focus();
    if (opts.updateRoute !== false) {
      syncProjectRouteFn?.(base.slug || String(idx), { mode: opts.routeMode || "push" });
    }
  }

  function closeOverview(opts = {}) {
    if (!modal.classList.contains("open")) return;
    modal.classList.remove("open");
    clearOverviewCase();
    delete modal.dataset.projectIdx;
    document.body.style.overflow = "";
    resetProjectsDragState?.();
    if (opts.updateRoute !== false) clearProjectRouteFn?.();
  }

  closeBtn.addEventListener("click", e => {
    e.preventDefault();
    closeOverview();
  });
  backdrop.addEventListener("click", () => closeOverview());
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && modal.classList.contains("open")) closeOverview();
  });

  openOverviewModalFn = openOverview;
  closeOverviewModalFn = closeOverview;
}

function initVideoModal() {
  const modal    = document.getElementById("videoModal");
  const closeBtn = document.getElementById("videoClose");
  const backdrop = modal.querySelector(".video-backdrop");
  const panel    = modal.querySelector(".video-panel");
  const player   = document.getElementById("videoPlayer");
  const source   = document.getElementById("videoSource");
  const titleEl  = document.getElementById("videoModalTitle");

  function sizeVideoPanel() {
    const vw = player.videoWidth;
    const vh = player.videoHeight;
    if (!vw || !vh) return;
    const ratio = vw / vh;
    const maxW = Math.min(860, window.innerWidth * 0.94);
    const headerH = modal.querySelector(".video-panel-header")?.offsetHeight || 60;
    const maxVideoH = window.innerHeight * 0.8 - headerH;
    let w = maxW;
    let h = w / ratio;
    if (h > maxVideoH) {
      h = maxVideoH;
      w = h * ratio;
    }
    panel.style.width = `${Math.round(w)}px`;
  }

  player.addEventListener("loadedmetadata", sizeVideoPanel);
  window.addEventListener("resize", () => {
    if (modal.classList.contains("open")) sizeVideoPanel();
  });

  function openVideo(src, title) {
    source.src = src;
    source.type = src.endsWith('.mov') ? 'video/quicktime' : 'video/mp4';
    titleEl.textContent = title;
    panel.style.width = "";
    player.load();
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeVideo() {
    modal.classList.remove("open");
    player.pause();
    source.src = "";
    panel.style.width = "";
    document.body.style.overflow = "";
    resetProjectsDragState?.();
  }

  closeBtn.addEventListener("click", e => {
    e.preventDefault();
    closeVideo();
  });
  backdrop.addEventListener("click", closeVideo);
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && modal.classList.contains("open")) closeVideo();
  });

  openVideoModalFn = openVideo;
}

function activateProjectCard(idx, opts = {}) {
  const now = performance.now();
  // Guard against touch ghost clicks that re-fire while the modal is opening/open.
  if (idx === lastProjectCardOpenIdx && now - lastProjectCardOpenAt < 450) {
    const overviewOpen = document.getElementById("overviewModal")?.classList.contains("open");
    const metricsOpen = document.getElementById("metricsModal")?.classList.contains("open");
    if (overviewOpen || metricsOpen) return false;
  }
  lastProjectCardOpenIdx = idx;
  lastProjectCardOpenAt = now;
  return openProjectDetails(idx, {
    preferOverview: true,
    resetTab: true,
    routeMode: opts.routeMode || "push",
    updateRoute: opts.updateRoute,
  });
}

function initProjectCardClicks() {
  const grid = document.getElementById("projectsGrid");
  if (!grid) return;

  /* Touch/pen: if the pointer moved, treat it as a scroll/swipe — not a tap. */
  let cardPointerStart = null;
  const CARD_TAP_SLOP = 10;

  grid.addEventListener("pointerdown", e => {
    // Keep nested actions out of the horizontal drag gesture recognizer.
    if (isProjectsNestedAction(e.target)) {
      e.stopPropagation();
    }
    if (e.pointerType === "mouse") {
      cardPointerStart = null;
      return;
    }
    cardPointerStart = { id: e.pointerId, x: e.clientX, y: e.clientY };
  });

  const clearCardPointerStart = e => {
    if (!cardPointerStart || (e && e.pointerId !== cardPointerStart.id)) return;
    const dx = Math.abs((e?.clientX ?? cardPointerStart.x) - cardPointerStart.x);
    const dy = Math.abs((e?.clientY ?? cardPointerStart.y) - cardPointerStart.y);
    if (dx > CARD_TAP_SLOP || dy > CARD_TAP_SLOP) {
      suppressProjectCardClickUntil = performance.now() + 400;
    }
    cardPointerStart = null;
  };

  grid.addEventListener("pointerup", clearCardPointerStart);
  grid.addEventListener("pointercancel", () => {
    cardPointerStart = null;
  });

  grid.addEventListener("click", e => {
    const metricsBtn = e.target.closest(".card-metrics-btn");
    if (metricsBtn) {
      e.stopPropagation();
      // Metrics button keeps its own action; always land on Metrics Overview tab.
      openMetricsModalFn?.(Number(metricsBtn.dataset.idx), { preserveTab: false });
      return;
    }

    const overviewBtn = e.target.closest(".card-overview-btn");
    if (overviewBtn) {
      e.stopPropagation();
      resetMetricsTabFn?.();
      openOverviewModalFn?.(Number(overviewBtn.dataset.idx));
      return;
    }

    const videoBtn = e.target.closest(".card-link-video");
    if (videoBtn) {
      e.stopPropagation();
      e.preventDefault();
      openVideoModalFn?.(videoBtn.dataset.video, videoBtn.dataset.title);
      return;
    }

    const card = e.target.closest(".project-card[data-idx]");
    if (!card || !grid.contains(card)) return;
    // Nested links/buttons keep their own actions and must not open the modal.
    if (isProjectsNestedAction(e.target, card)) return;
    if (shouldSuppressProjectCardClick()) return;

    const idx = Number(card.dataset.idx);
    if (!Number.isFinite(idx)) return;
    activateProjectCard(idx, { routeMode: "push" });
  });

  grid.addEventListener("keydown", e => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const card = e.target.closest?.(".project-card[data-idx]");
    if (!card || e.target !== card || !grid.contains(card)) return;
    e.preventDefault();
    const idx = Number(card.dataset.idx);
    if (!Number.isFinite(idx)) return;
    activateProjectCard(idx, { routeMode: "push" });
  });
}

/* ─────────────────────────────────────────────────────────
   PROJECT SHAREABLE URLS — #project-:slug (card deep-links)
   Legacy /projects/:slug redirects to the matching card anchor.
───────────────────────────────────────────────────────── */
const PROJECT_ROUTE_RE = /(?:^|\/)projects\/([a-z0-9-]+)\/?$/i;
const PROJECT_HASH_RE = /^#project-([a-z0-9-]+)\/?$/i;

function normalizeSiteBasePath() {
  const base = getSiteBasePath();
  if (!base) return "";
  return base.endsWith("/") ? base.slice(0, -1) : base;
}

function projectsSectionPath() {
  const base = normalizeSiteBasePath();
  return `${base}/#projects`;
}

function projectPathForSlug(slug) {
  const base = normalizeSiteBasePath();
  const key = encodeURIComponent(String(slug).toLowerCase());
  // Hash anchors work on GitHub Pages without SPA path rewrites
  return `${base}/#project-${key}`;
}

/* Legacy shareable slugs → current project slug (rename-safe deep links) */
const PROJECT_SLUG_ALIASES = {
  "hajj-crowd-detection": "crowdvision",
};

function resolveProjectSlug(slug) {
  const key = String(slug || "").toLowerCase();
  return PROJECT_SLUG_ALIASES[key] || key;
}

function findProjectIndexBySlug(slug) {
  if (!slug) return -1;
  const key = resolveProjectSlug(slug);
  return projects.findIndex((p) => String(p.slug || "").toLowerCase() === key);
}

function getProjectSlugFromHash(loc = window.location) {
  const hash = loc.hash || "";
  const match = hash.match(PROJECT_HASH_RE);
  return match?.[1] ? match[1].toLowerCase() : null;
}

function getProjectSlugFromPath(loc = window.location) {
  const path = loc.pathname || "";
  const base = normalizeSiteBasePath();
  const relative = base && path.startsWith(base) ? path.slice(base.length) : path;
  const match = relative.match(PROJECT_ROUTE_RE) || path.match(PROJECT_ROUTE_RE);
  return match?.[1] ? match[1].toLowerCase() : null;
}

function getProjectSlugFromLocation(loc = window.location) {
  const fromHash = getProjectSlugFromHash(loc);
  if (fromHash) return fromHash;

  const fromPath = getProjectSlugFromPath(loc);
  if (fromPath) return fromPath;

  // Fallback: ?project=slug (useful for some local static servers)
  try {
    const q = new URLSearchParams(loc.search || "");
    const fromQuery = q.get("project");
    if (fromQuery) return fromQuery.toLowerCase();
  } catch (_) { /* ignore */ }

  return null;
}

function openProjectDetails(idx, opts = {}) {
  const project = projects[idx];
  if (!project) return false;

  const preferOverview = opts.preferOverview !== false;
  if (opts.resetTab !== false) resetMetricsTabFn?.();

  // Card / shared entry always prefers the Overview (نظرة عامة) surface.
  if (preferOverview && project.desc) {
    openOverviewModalFn?.(idx, {
      updateRoute: opts.updateRoute,
      routeMode: opts.routeMode,
    });
    return true;
  }
  if (project.metrics) {
    openMetricsModalFn?.(idx, {
      updateRoute: opts.updateRoute,
      routeMode: opts.routeMode,
      preserveTab: false,
    });
    return true;
  }
  if (project.desc) {
    openOverviewModalFn?.(idx, {
      updateRoute: opts.updateRoute,
      routeMode: opts.routeMode,
    });
    return true;
  }
  return false;
}

function scrollToProjectsSection(behavior = "smooth") {
  const target = document.getElementById("projects");
  if (!target) return;
  scrollToSection(target, behavior);
}

function scrollToProjectCard(slug, behavior = "smooth") {
  const key = resolveProjectSlug(slug);
  if (!key) {
    scrollToProjectsSection(behavior);
    return null;
  }
  const card =
    document.getElementById(`project-${key}`) ||
    document.querySelector(`.project-card[data-slug="${key}"]`);
  scrollToProjectsSection(behavior);
  if (!card) return null;

  const alignCard = () => {
    const wrap = document.querySelector(".projects-scroll-wrap");
    if (wrap) {
      const wrapRect = wrap.getBoundingClientRect();
      const cardRect = card.getBoundingClientRect();
      const delta =
        cardRect.left +
        cardRect.width / 2 -
        (wrapRect.left + wrapRect.width / 2);
      const nextLeft = wrap.scrollLeft + delta;
      if (typeof wrap.scrollTo === "function") {
        wrap.scrollTo({ left: nextLeft, behavior });
      } else {
        wrap.scrollLeft = nextLeft;
      }
    } else if (typeof card.scrollIntoView === "function") {
      card.scrollIntoView({ behavior, inline: "center", block: "nearest" });
    }
    card.classList.add("is-deep-linked");
    window.setTimeout(() => card.classList.remove("is-deep-linked"), 1800);
  };

  if (behavior === "auto") alignCard();
  else requestAnimationFrame(() => requestAnimationFrame(alignCard));
  return card;
}

function syncProjectRoute(slug, { mode = "push" } = {}) {
  if (!slug || mode === "none") return;
  const normalized = String(slug).toLowerCase();
  const url = projectPathForSlug(normalized);
  const state = { portfolioProject: normalized };
  const alreadyThere = getProjectSlugFromLocation() === normalized;
  if (alreadyThere || mode === "replace") {
    history.replaceState(state, "", url);
    return;
  }
  history.pushState(state, "", url);
}

function clearProjectRoute() {
  if (!getProjectSlugFromLocation()) return;
  history.pushState({ portfolioProject: null }, "", projectsSectionPath());
}

function applyProjectRouteFromLocation({ scroll = true, openDetails = false, routeMode = "none" } = {}) {
  // Migrate legacy /projects/:slug paths → #project-:slug card anchors
  const pathSlug = getProjectSlugFromPath();
  if (pathSlug && !getProjectSlugFromHash()) {
    const url = projectPathForSlug(pathSlug);
    history.replaceState({ portfolioProject: pathSlug }, "", url);
  }

  const slug = getProjectSlugFromLocation();
  if (!slug) return false;

  const idx = findProjectIndexBySlug(slug);
  if (idx < 0) {
    if (scroll) scrollToProjectsSection("auto");
    history.replaceState({ portfolioProject: null }, "", projectsSectionPath());
    return false;
  }

  if (scroll) scrollToProjectCard(slug, "auto");
  // External / shared URLs land on the card. Detail modals stay available via card UI.
  if (openDetails) openProjectDetails(idx, { updateRoute: true, routeMode });
  return true;
}

function initProjectRouting() {
  syncProjectRouteFn = syncProjectRoute;
  clearProjectRouteFn = clearProjectRoute;

  window.addEventListener("popstate", () => {
    applyProjectRouteFromLocation({ scroll: true, openDetails: false, routeMode: "none" });
  });

  window.addEventListener("hashchange", () => {
    if (!getProjectSlugFromHash() && (window.location.hash || "") !== "#projects") return;
    applyProjectRouteFromLocation({ scroll: true, openDetails: false, routeMode: "none" });
  });

  // Deep link / restored pretty URL after GitHub Pages 404 fallback
  requestAnimationFrame(() => {
    applyProjectRouteFromLocation({
      scroll: true,
      openDetails: false,
      routeMode: getProjectSlugFromLocation() ? "replace" : "none",
    });
  });
}

/* Projects scroller: LTR for EN, dir=rtl for AR (DOM order unchanged). */
let projectsRtlScrollType = null;

function detectRtlScrollType() {
  if (projectsRtlScrollType) return projectsRtlScrollType;
  if (typeof document === "undefined" || !document.body) {
    projectsRtlScrollType = "negative";
    return projectsRtlScrollType;
  }
  // Overflowing probe — tiny non-overflowing nodes mis-detect as "reverse" in Chromium.
  const scroller = document.createElement("div");
  const inner = document.createElement("div");
  scroller.dir = "rtl";
  scroller.style.cssText =
    "position:absolute;top:-9999px;left:-9999px;width:100px;height:10px;overflow:scroll";
  inner.style.cssText = "width:200px;height:10px";
  scroller.appendChild(inner);
  document.body.appendChild(scroller);

  const atStart = scroller.scrollLeft;
  scroller.scrollLeft = -1;
  let type;
  if (scroller.scrollLeft < 0) {
    type = "negative"; // Chromium / WebKit / modern spec
  } else {
    scroller.scrollLeft = atStart > 0 ? 0 : scroller.scrollWidth;
    const towardEnd = scroller.scrollLeft;
    if (atStart > 0) type = "default"; // legacy: start at max, end at 0
    else if (towardEnd > 0) type = "reverse"; // Firefox: start 0, end positive
    else type = "negative";
  }

  document.body.removeChild(scroller);
  projectsRtlScrollType = type;
  return type;
}

function isProjectsScrollerRtl(wrap) {
  if (wrap?.getAttribute("dir") === "rtl") return true;
  if (wrap && getComputedStyle(wrap).direction === "rtl") return true;
  return getSiteLang() === "ar";
}

/** Distance from inline-start (0) toward end (positive), both langs / engines. */
function getProjectsScrollOffset(wrap) {
  const max = Math.max(0, wrap.scrollWidth - wrap.clientWidth);
  if (!isProjectsScrollerRtl(wrap)) return Math.max(0, wrap.scrollLeft);
  const type = detectRtlScrollType();
  const sl = wrap.scrollLeft;
  if (type === "negative") return Math.max(0, -sl);
  if (type === "default") return Math.max(0, max - sl);
  return Math.max(0, sl); // reverse
}

function setProjectsScrollOffset(wrap, offset, { smooth = false } = {}) {
  const max = Math.max(0, wrap.scrollWidth - wrap.clientWidth);
  const clamped = Math.max(0, Math.min(offset, max));
  let left = clamped;
  if (isProjectsScrollerRtl(wrap)) {
    const type = detectRtlScrollType();
    if (type === "negative") left = -clamped;
    else if (type === "default") left = max - clamped;
    else left = clamped;
  }
  const prevBeh = wrap.style.scrollBehavior;
  wrap.style.scrollBehavior = smooth ? "smooth" : "auto";
  wrap.scrollLeft = left;
  if (!smooth) wrap.style.scrollBehavior = prevBeh;
  else {
    // Restore after the smooth scroll settles enough for snap
    clearTimeout(wrap._projectsScrollBehTimer);
    wrap._projectsScrollBehTimer = setTimeout(() => {
      wrap.style.scrollBehavior = prevBeh;
    }, 450);
  }
}

function scrollProjectsToStart(wrap) {
  if (!wrap) return;
  setProjectsScrollOffset(wrap, 0, { smooth: false });
}

/** Positive logicalDelta moves toward later projects (inline-end). */
function scrollProjectsByLogical(wrap, logicalDelta, { smooth = true } = {}) {
  if (!logicalDelta) return;
  // Physical scrollBy is engine-stable: positive left moves content left.
  // LTR end = +delta; RTL end (content sits to the left) = -delta.
  const physical = isProjectsScrollerRtl(wrap) ? -logicalDelta : logicalDelta;
  const prevBeh = wrap.style.scrollBehavior;
  wrap.style.scrollBehavior = smooth ? "smooth" : "auto";
  wrap.scrollBy({ left: physical, behavior: smooth ? "smooth" : "auto" });
  if (!smooth) wrap.style.scrollBehavior = prevBeh;
  else {
    clearTimeout(wrap._projectsScrollBehTimer);
    wrap._projectsScrollBehTimer = setTimeout(() => {
      wrap.style.scrollBehavior = prevBeh;
    }, 450);
  }
}

function syncProjectsScrollDir(wrap = document.querySelector(".projects-scroll-wrap")) {
  if (!wrap) return;
  const rtl = getSiteLang() === "ar";
  wrap.setAttribute("dir", rtl ? "rtl" : "ltr");
  wrap.setAttribute("data-scroll-dir", rtl ? "rtl" : "ltr");
  wrap.setAttribute("aria-label", tt("projects.title", "Selected Work"));
  scrollProjectsToStart(wrap);
}

/** Physical delta: positive moves content left (same as Element.scrollBy left). */
function scrollProjectsByPhysical(wrap, dx) {
  if (!dx) return;
  wrap.scrollBy({ left: dx, behavior: "auto" });
}

function initProjectsDrag() {
  const wrap = document.querySelector(".projects-scroll-wrap");
  if (!wrap) return;

  syncProjectsScrollDir(wrap);

  const DRAG_THRESHOLD = 6;
  const FRICTION = 0.92;
  const MIN_VELOCITY = 0.35;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let pointerActive = false;
  let dragging = false;
  let startX = 0;
  let lastX = 0;
  let lastTime = 0;
  let velocity = 0;
  let momentumId = null;

  const isInteractive = target => target.closest(PROJECTS_INTERACTIVE);

  const stopMomentum = () => {
    if (momentumId) {
      cancelAnimationFrame(momentumId);
      momentumId = null;
    }
  };

  const runMomentum = () => {
    if (Math.abs(velocity) < MIN_VELOCITY) {
      momentumId = null;
      return;
    }
    // velocity > 0 when pointer moved right → content follows → physical scrollBy left negative
    scrollProjectsByPhysical(wrap, -velocity);
    velocity *= FRICTION;
    if (Math.abs(velocity) >= MIN_VELOCITY) {
      momentumId = requestAnimationFrame(runMomentum);
    } else {
      momentumId = null;
    }
  };

  const endDrag = () => {
    pointerActive = false;
    dragging = false;
    wrap.classList.remove("is-dragging");
  };

  const resetDragState = () => {
    stopMomentum();
    document.removeEventListener("pointermove", onPointerMove);
    document.removeEventListener("pointerup", onPointerEnd);
    document.removeEventListener("pointercancel", onPointerEnd);
    endDrag();
  };

  resetProjectsDragState = resetDragState;
  window.addEventListener("blur", resetDragState);

  const onPointerMove = e => {
    if (!pointerActive) return;

    const dxFromStart = e.clientX - startX;
    if (!dragging && Math.abs(dxFromStart) > DRAG_THRESHOLD) {
      dragging = true;
      wrap.classList.add("is-dragging");
      lastX = e.clientX;
      lastTime = performance.now();
      velocity = 0;
    }
    if (!dragging) return;

    e.preventDefault();

    const now = performance.now();
    const dt = now - lastTime;
    const stepX = e.clientX - lastX;
    if (dt > 0) {
      velocity = stepX / dt * 16;
      lastTime = now;
    }
    lastX = e.clientX;

    // Finger-follow via physical scrollBy — correct for LTR and RTL scrollLeft modes
    scrollProjectsByPhysical(wrap, -stepX);
  };

  const onPointerEnd = () => {
    document.removeEventListener("pointermove", onPointerMove);
    document.removeEventListener("pointerup", onPointerEnd);
    document.removeEventListener("pointercancel", onPointerEnd);

    // After a drag, suppress the synthetic click so cards don't open accidentally.
    if (dragging) {
      suppressProjectCardClickUntil = performance.now() + 400;
    }

    if (dragging && !reducedMotion && Math.abs(velocity) >= MIN_VELOCITY) {
      runMomentum();
    }

    endDrag();
  };

  wrap.addEventListener("pointerdown", e => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    if (isInteractive(e.target)) return;

    stopMomentum();
    pointerActive = true;
    dragging = false;
    startX = e.clientX;
    lastX = e.clientX;
    lastTime = performance.now();
    velocity = 0;

    document.addEventListener("pointermove", onPointerMove, { passive: false });
    document.addEventListener("pointerup", onPointerEnd);
    document.addEventListener("pointercancel", onPointerEnd);
  });

  // Native wheel/trackpad respect dir=rtl; only cancel momentum on horizontal pans.
  // Arrow keys: logical step — End / forward = toward later cards.
  wrap.addEventListener("wheel", e => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    stopMomentum();
  }, { passive: true });

  wrap.addEventListener("keydown", e => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    const rtl = isProjectsScrollerRtl(wrap);
    const card = wrap.querySelector(".project-card");
    const step = card ? card.getBoundingClientRect().width + 24 : Math.min(320, wrap.clientWidth * 0.8);
    // Logical next (later project): EN → ArrowRight; AR → ArrowLeft (toward inline-end)
    const goNext =
      (e.key === "ArrowRight" && !rtl) ||
      (e.key === "ArrowLeft" && rtl);
    const goPrev =
      (e.key === "ArrowLeft" && !rtl) ||
      (e.key === "ArrowRight" && rtl);
    if (!goNext && !goPrev) return;
    e.preventDefault();
    stopMomentum();
    scrollProjectsByLogical(wrap, goNext ? step : -step, { smooth: true });
  });

  if (!wrap.hasAttribute("tabindex")) wrap.setAttribute("tabindex", "0");
  wrap.setAttribute("role", "region");
  wrap.setAttribute("aria-label", tt("projects.title", "Selected Work"));
}

function initProjectsScrollHint() {
  const wrap = document.querySelector(".projects-scroll-wrap");
  const hint = document.getElementById("projectsScrollHint");
  if (!wrap || !hint) return;

  const mobileMq = window.matchMedia("(max-width: 900px)");
  let dismissed = false;
  let autoTimer = null;

  const dismiss = () => {
    if (dismissed) return;
    dismissed = true;
    hint.classList.add("is-hidden");
    wrap.removeEventListener("scroll", onScroll);
    if (autoTimer) {
      clearTimeout(autoTimer);
      autoTimer = null;
    }
  };

  const onScroll = () => {
    if (getProjectsScrollOffset(wrap) > 6) dismiss();
  };

  const refresh = () => {
    wrap.removeEventListener("scroll", onScroll);
    if (autoTimer) {
      clearTimeout(autoTimer);
      autoTimer = null;
    }

    if (!mobileMq.matches) {
      dismissed = true;
      hint.classList.add("is-hidden");
      return;
    }

    const canScroll = wrap.scrollWidth > wrap.clientWidth + 4;
    if (!canScroll) {
      dismissed = true;
      hint.classList.add("is-hidden");
      return;
    }

    dismissed = false;
    hint.classList.remove("is-hidden");
    wrap.addEventListener("scroll", onScroll, { passive: true });
    autoTimer = setTimeout(dismiss, 4000);
  };

  refresh();
  mobileMq.addEventListener("change", refresh);
  window.addEventListener("resize", refresh, { passive: true });
  if (window.PortfolioI18n && typeof window.PortfolioI18n.onChange === "function") {
    window.PortfolioI18n.onChange(refresh);
  }
}

/* ─────────────────────────────────────────────────────────
   HERO UNIQUE VISITOR COUNTER
   Anonymous browser ID in localStorage (one device ≈ one visit).
   Total comes from the Cloudflare Worker + D1 — never invented locally.
───────────────────────────────────────────────────────── */
const VISITOR_ID_KEY = "manar_portfolio_visitor_id";
const VISITOR_ID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const VISITOR_API_FALLBACK = "https://anura-portfolio.manar-anura.workers.dev";
let visitorCountRequest = null;
let visitorCountBootstrapped = false;
let lastVisitorCount = null;

function createAnonymousVisitorId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  if (typeof crypto !== "undefined" && typeof crypto.getRandomValues === "function") {
    const bytes = new Uint8Array(16);
    crypto.getRandomValues(bytes);
    bytes[6] = (bytes[6] & 0x0f) | 0x40;
    bytes[8] = (bytes[8] & 0x3f) | 0x80;
    const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
    return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
  }
  return null;
}

function readStoredVisitorId() {
  try {
    const fromLocal = localStorage.getItem(VISITOR_ID_KEY);
    if (fromLocal && VISITOR_ID_RE.test(fromLocal)) return fromLocal;
  } catch (_) { /* private mode */ }
  try {
    const fromSession = sessionStorage.getItem(VISITOR_ID_KEY);
    if (fromSession && VISITOR_ID_RE.test(fromSession)) return fromSession;
  } catch (_) { /* unavailable */ }
  return null;
}

function writeStoredVisitorId(id) {
  try {
    localStorage.setItem(VISITOR_ID_KEY, id);
  } catch (_) { /* fall through */ }
  try {
    sessionStorage.setItem(VISITOR_ID_KEY, id);
  } catch (_) { /* ignore */ }
}

function getOrCreateVisitorId() {
  const existing = readStoredVisitorId();
  if (existing) return existing;
  const id = createAnonymousVisitorId();
  if (!id) return null;
  writeStoredVisitorId(id);
  return id;
}

function getSiteLang() {
  return document.documentElement.getAttribute("data-lang") === "ar" ? "ar" : "en";
}

function formatVisitorCount(n) {
  const num = Math.round(Number(n));
  if (!Number.isFinite(num)) return String(n ?? "");
  if (getSiteLang() === "ar") return formatLocaleNumerals(String(num));
  return num.toLocaleString("en-US");
}

function formatAboutStatValue(target, suffix = "") {
  return formatLocaleNumerals(`${target}${suffix}`);
}

let aboutStatsPlayed = false;

function refreshAboutStatsNumerals() {
  const root = document.getElementById("aboutStats");
  if (!root) return;
  root.querySelectorAll(".stat-num[data-target]").forEach((el) => {
    const target = Math.floor(Number(el.dataset.target));
    const suffix = el.dataset.suffix || "";
    if (!Number.isFinite(target)) return;
    el.textContent = formatAboutStatValue(aboutStatsPlayed ? target : 0, suffix);
  });
}

function visitorLabelFor(n) {
  const count = Math.round(Number(n));
  if (getSiteLang() === "ar") {
    // 1–10: زوار · 11+: زائر
    if (count >= 1 && count <= 10) return "زوار";
    return "زائر";
  }
  return count === 1 ? tt("hero.visitor", "visitor") : tt("hero.visitors", "visitors");
}

function refreshHeroVisitorBadge({ animate = false } = {}) {
  const el = document.getElementById("heroVisitorCount");
  const cluster = document.getElementById("heroVisitorCluster");
  const labelEl = document.getElementById("heroVisitorLabel");
  if (lastVisitorCount == null || !el || !cluster) return;

  const label = visitorLabelFor(lastVisitorCount);
  const formatted = formatVisitorCount(lastVisitorCount);
  if (labelEl) labelEl.textContent = label;
  cluster.setAttribute(
    "aria-label",
    tt("hero.visitorsAria", "{n} {label}", { n: formatted, label })
  );

  if (cluster.hidden) return;
  if (animate) {
    animateVisitorCount(el, lastVisitorCount);
  } else {
    el.textContent = formatted;
  }
}

function easeOutQuint(t) {
  return 1 - Math.pow(1 - t, 5);
}

function animateVisitorCount(el, target) {
  const prefersReduced =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const formatted = formatVisitorCount(target);
  el.textContent = formatted;
  // Measure after unhiding so min-width is real and the badge does not jump.
  el.style.minWidth = `${Math.max(el.offsetWidth, 1)}px`;

  if (prefersReduced || target <= 0) {
    el.textContent = formatted;
    return;
  }

  el.textContent = formatVisitorCount(0);
  const duration = Math.min(1500, Math.max(1000, 850 + Math.log10(target + 1) * 220));
  const start = performance.now();
  let lastShown = -1;

  const tick = (now) => {
    const t = Math.min(1, (now - start) / duration);
    const value = Math.round(easeOutQuint(t) * target);
    if (value !== lastShown) {
      lastShown = value;
      el.textContent = formatVisitorCount(value);
    }
    if (t < 1) {
      requestAnimationFrame(tick);
    } else {
      el.textContent = formatted;
    }
  };

  requestAnimationFrame(tick);
}

function visitorApiUrl() {
  const fromWindow =
    typeof window !== "undefined" && window.ANURA_API_URL
      ? String(window.ANURA_API_URL).trim()
      : "";
  return fromWindow || VISITOR_API_FALLBACK;
}

async function fetchVisitorCount(visitorId) {
  const apiUrl = visitorApiUrl();
  if (!apiUrl || !visitorId) return null;

  if (visitorCountRequest) return visitorCountRequest;

  visitorCountRequest = (async () => {
    const res = await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "visitor_count", visitor_id: visitorId }),
    });
    if (!res.ok) return null;
    const data = await res.json();
    const count = Number(data?.count);
    if (!Number.isFinite(count) || count < 0) return null;
    return Math.floor(count);
  })().catch(() => null);

  return visitorCountRequest;
}

function initHeroVisitorCount() {
  if (visitorCountBootstrapped) return;
  const el = document.getElementById("heroVisitorCount");
  const cluster = document.getElementById("heroVisitorCluster");
  if (!el || !cluster) return;

  const visitorId = getOrCreateVisitorId();
  if (!visitorId) return;

  visitorCountBootstrapped = true;

  fetchVisitorCount(visitorId).then((count) => {
    if (count == null) {
      visitorCountBootstrapped = false;
      return;
    }
    lastVisitorCount = Number(count);
    cluster.hidden = false;
    cluster.removeAttribute("aria-hidden");
    refreshHeroVisitorBadge({ animate: true });
  });
}

/* ─────────────────────────────────────────────────────────
   ABOUT STATS — viewport count-up for owner-provided totals
   English-only labels (portfolio About section stays LTR).
───────────────────────────────────────────────────────── */
function animateAboutStat(el, target, suffix) {
  const prefersReduced =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const endLabel = formatAboutStatValue(target, suffix);

  if (prefersReduced || target <= 0) {
    el.textContent = endLabel;
    return;
  }

  // Reserve width to avoid layout shift while digits change.
  el.textContent = endLabel;
  el.style.minWidth = `${el.offsetWidth}px`;
  el.textContent = formatAboutStatValue(0, suffix);

  const duration = Math.min(1500, Math.max(1000, 850 + Math.log10(target + 1) * 220));
  const start = performance.now();
  let lastShown = -1;

  const tick = (now) => {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 5);
    const value = Math.round(eased * target);
    if (value !== lastShown) {
      lastShown = value;
      el.textContent = formatAboutStatValue(value, suffix);
    }
    if (t < 1) requestAnimationFrame(tick);
    else el.textContent = endLabel;
  };

  requestAnimationFrame(tick);
}

function initAboutStats() {
  const root = document.getElementById("aboutStats");
  if (!root) return;

  const nums = Array.from(root.querySelectorAll(".stat-num[data-target]"));
  if (!nums.length) return;

  nums.forEach((el) => {
    const suffix = el.dataset.suffix || "";
    el.textContent = formatAboutStatValue(0, suffix);
  });

  const play = () => {
    if (aboutStatsPlayed) return;
    aboutStatsPlayed = true;
    nums.forEach((el) => {
      const target = Number(el.dataset.target);
      const suffix = el.dataset.suffix || "";
      if (!Number.isFinite(target)) return;
      animateAboutStat(el, Math.floor(target), suffix);
    });
  };

  if (typeof IntersectionObserver !== "function") {
    play();
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          play();
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(root);
  }
}

/* ─────────────────────────────────────────────────────────
   ABOUT — Currently Exploring tags (from highlights-data)
───────────────────────────────────────────────────────── */
function renderHighlights() {
  const data = window.PortfolioHighlights;
  const tagsRoot = document.getElementById("highlightsTags");
  if (!data || !tagsRoot) return;

  tagsRoot.innerHTML = (data.exploring?.tags || [])
    .map((tag) => {
      const label = tt(tag.labelKey, tag.labelKey);
      return `<li><span class="highlights-tag" data-i18n="${tag.labelKey}">${label}</span></li>`;
    })
    .join("");
}

/* ─────────────────────────────────────────────────────────
   CERTIFICATIONS — compact cards + details modal
───────────────────────────────────────────────────────── */
const CERT_GROUP_ORDER = ["professional", "training", "courses"];
const CERT_GROUP_FALLBACKS = {
  professional: "Professional Certifications",
  training: "Training Programs",
  courses: "Individual Courses",
};

function certLocaleText(field, opts = {}) {
  if (!field) return "";
  let text;
  if (typeof field === "string") {
    text = field;
  } else {
    const lang = getSiteLang();
    // Date fields always format from the English canonical value
    if (opts.asDate) text = field.en || field[lang] || "";
    else text = field[lang] || field.en || "";
  }
  if (opts.asDate) return formatPortfolioDate(text);
  if (opts.datesInText) return formatDatesInText(text);
  return text;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getCertById(id) {
  return (window.PortfolioCerts || []).find((c) => c.id === id) || null;
}

function renderCertCard(cert) {
  const lang = getSiteLang();
  const issuer = certLocaleText(cert.cardIssuer || cert.issuer);
  const title = certLocaleText(cert.cardTitle || cert.title);
  const hasLogo = Boolean(cert.logo);
  const classes = [
    "cert-item",
    hasLogo ? "cert-item--badge" : "",
    cert.logoWide ? "cert-item--wide-logo" : "",
  ]
    .filter(Boolean)
    .join(" ");
  const aria = tt("certs.detailsAria", `View details: ${title}`, { title });
  const size = cert.badgeSize || 80;
  const logoClass = cert.logoWide ? "cert-badge-img cert-badge-img--wide" : "cert-badge-img";
  const logo = hasLogo
    ? `<img class="${logoClass}" src="${escapeHtml(cert.logo)}" alt="${escapeHtml(cert.logoAlt || issuer)}" width="${size}" height="${Math.round(size * (cert.logoWide ? 0.54 : 1))}" loading="lazy" decoding="async" />`
    : "";

  return `<button type="button" class="${classes}" data-cert-id="${escapeHtml(cert.id)}" dir="${lang === "ar" ? "rtl" : "ltr"}" aria-label="${escapeHtml(aria)}">
    ${logo}
    <span class="cert-issuer">${escapeHtml(issuer)}</span>
    <span class="cert-name">${escapeHtml(title)}</span>
  </button>`;
}

function renderCerts() {
  const root = document.getElementById("certsRoot");
  const row = document.querySelector(".certs-row");
  const certs = window.PortfolioCerts;
  if (!root || !Array.isArray(certs)) return;

  const lang = getSiteLang();
  const dir = lang === "ar" ? "rtl" : "ltr";
  root.setAttribute("dir", dir);
  if (row) row.setAttribute("dir", dir);

  const groups = CERT_GROUP_ORDER.map((group) => {
    const items = certs.filter((c) => c.group === group);
    if (!items.length) return "";
    const heading = tt(`certs.group.${group}`, CERT_GROUP_FALLBACKS[group] || group);
    return `<div class="certs-group" data-group="${group}" dir="${dir}">
      <h4 class="certs-group-title">${escapeHtml(heading)}</h4>
      <div class="certs-list">
        ${items.map(renderCertCard).join("")}
      </div>
    </div>`;
  }).join("");

  root.innerHTML = groups;
}

function buildCertModalMeta(cert) {
  const isTraining = cert.group === "training";
  const fields = isTraining
    ? [
        ["period", cert.period, { asDate: true }],
        ["hours", cert.hours],
        ["duration", cert.duration],
      ]
    : [
        ["collaboration", cert.collaboration],
        ["cohort", cert.cohort],
        ["period", cert.period, { asDate: true }],
        ["hours", cert.hours],
        ["duration", cert.duration],
        ["format", cert.format],
        ["language", cert.language],
        ["platform", cert.platform],
        ["level", cert.level],
        ["structure", cert.structure],
        ["estimated", cert.estimated],
        ["prerequisites", cert.prerequisites],
      ];
  const rows = fields
    .map(([key, value, opts]) => {
      const text = certLocaleText(value, opts);
      if (!text) return "";
      const label = tt(`certs.field.${key}`, key);
      const ddAttrs = opts?.asDate ? ' dir="ltr" class="cert-date"' : "";
      return `<div class="cert-modal-meta-item">
        <dt>${escapeHtml(label)}</dt>
        <dd${ddAttrs}>${escapeHtml(text)}</dd>
      </div>`;
    })
    .filter(Boolean)
    .join("");
  return rows ? `<dl class="cert-modal-meta">${rows}</dl>` : "";
}

function buildCertModalList(titleKey, fallback, items, customTitle, opts = {}) {
  if (!Array.isArray(items) || !items.length) return "";
  const title = customTitle ? certLocaleText(customTitle) : tt(titleKey, fallback);
  if (!title) return "";
  const lis = items
    .map((item) => {
      const text = certLocaleText(item, opts);
      return text ? `<li>${escapeHtml(text)}</li>` : "";
    })
    .filter(Boolean)
    .join("");
  if (!lis) return "";
  return `<div class="cert-modal-section">
    <h3 class="cert-modal-section-title">${escapeHtml(title)}</h3>
    <ul class="cert-modal-list">${lis}</ul>
  </div>`;
}

function buildCertModalBody(cert) {
  const isTraining = cert.group === "training";
  const type = certLocaleText(cert.type);
  const status = certLocaleText(cert.status);
  const description = certLocaleText(cert.description);
  const outcome = certLocaleText(cert.outcome);
  const topics = isTraining && Array.isArray(cert.topics)
    ? cert.topics.slice(0, 6)
    : cert.topics;

  const chips = [
    type ? `<span class="cert-modal-chip">${escapeHtml(type)}</span>` : "",
    status ? `<span class="cert-modal-chip is-status">${escapeHtml(status)}</span>` : "",
  ]
    .filter(Boolean)
    .join("");

  const actions = [];
  if (cert.project?.slug) {
    const projectLabel =
      certLocaleText(cert.project.label) ||
      tt("certs.seeProject", "See the project");
    const href = projectPathForSlug(cert.project.slug);
    actions.push(
      `<a class="cert-modal-link cert-modal-link--project" href="${escapeHtml(href)}" data-cert-project="${escapeHtml(cert.project.slug)}">${escapeHtml(projectLabel)}</a>`
    );
  }
  if (!isTraining && cert.link?.url) {
    actions.push(
      `<a class="cert-modal-link" href="${escapeHtml(cert.link.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(certLocaleText(cert.link.label))}</a>`
    );
  }
  if (!isTraining && cert.official?.url) {
    actions.push(
      `<a class="cert-modal-link cert-modal-link--ghost" href="${escapeHtml(cert.official.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(certLocaleText(cert.official.label))}</a>`
    );
  }

  return [
    chips ? `<div class="cert-modal-chips">${chips}</div>` : "",
    description ? `<p class="cert-modal-desc">${escapeHtml(description)}</p>` : "",
    buildCertModalMeta(cert),
    isTraining
      ? ""
      : buildCertModalList("certs.section.modules", "Training Modules", cert.modules, null, { datesInText: true }),
    buildCertModalList("certs.section.topics", "Key Topics", topics, cert.topicsTitle),
    isTraining ? "" : buildCertModalList("certs.section.learned", "What I Learned", cert.learned),
    !isTraining && outcome
      ? `<div class="cert-modal-section">
          <h3 class="cert-modal-section-title">${escapeHtml(tt("certs.field.outcome", "Outcome"))}</h3>
          <p class="cert-modal-desc">${escapeHtml(outcome)}</p>
        </div>`
      : "",
    actions.length ? `<div class="cert-modal-actions">${actions.join("")}</div>` : "",
  ]
    .filter(Boolean)
    .join("");
}

function initCertModal() {
  const modal = document.getElementById("certModal");
  const closeBtn = document.getElementById("certModalClose");
  const backdrop = document.getElementById("certModalBackdrop");
  const body = document.getElementById("certModalBody");
  const logoEl = document.getElementById("certModalLogo");
  const issuerEl = document.getElementById("certModalIssuer");
  const titleEl = document.getElementById("certModalTitle");
  const root = document.getElementById("certsRoot");
  if (!modal || !closeBtn || !backdrop || !body || !root) return;

  function openCert(id) {
    const cert = getCertById(id);
    if (!cert) return;
    const lang = getSiteLang();
    const issuer = certLocaleText(cert.issuer);
    const title = certLocaleText(cert.title);

    modal.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    modal.dataset.certId = cert.id;
    modal.classList.toggle("is-training", cert.group === "training");

    if (issuerEl) issuerEl.textContent = issuer;
    if (titleEl) titleEl.textContent = title;

    if (logoEl) {
      if (cert.logo) {
        logoEl.src = cert.logo;
        logoEl.alt = cert.logoAlt || issuer;
        logoEl.hidden = false;
        logoEl.classList.toggle("cert-modal-logo--wide", Boolean(cert.logoWide));
      } else {
        logoEl.removeAttribute("src");
        logoEl.alt = "";
        logoEl.hidden = true;
        logoEl.classList.remove("cert-modal-logo--wide");
      }
    }

    body.innerHTML = buildCertModalBody(cert);
    body.scrollTop = 0;
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function closeCert() {
    if (!modal.classList.contains("open")) return;
    modal.classList.remove("open", "is-training");
    delete modal.dataset.certId;
    document.body.style.overflow = "";
  }

  root.addEventListener("click", (e) => {
    const card = e.target.closest("[data-cert-id]");
    if (!card || !root.contains(card)) return;
    e.preventDefault();
    openCert(card.dataset.certId);
  });

  closeBtn.addEventListener("click", (e) => {
    e.preventDefault();
    closeCert();
  });
  backdrop.addEventListener("click", closeCert);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) closeCert();
  });

  body.addEventListener("click", (e) => {
    const projectLink = e.target.closest("[data-cert-project]");
    if (!projectLink || !body.contains(projectLink)) return;
    e.preventDefault();
    const slug = projectLink.getAttribute("data-cert-project");
    closeCert();
    if (!slug) return;
    syncProjectRoute(slug, { mode: "push" });
    scrollToProjectCard(slug, "smooth");
  });

  openCertModalFn = openCert;
}

document.addEventListener("DOMContentLoaded", () => {
  if (window.PortfolioI18n) {
    window.PortfolioI18n.init();
    window.PortfolioI18n.onChange(() => {
      renderProjects();
      renderCerts();
      syncProjectsScrollDir();
      // Refresh visitor numerals + plural label without re-counting
      refreshHeroVisitorBadge({ animate: false });
      refreshAboutStatsNumerals();

      const metricsModal = document.getElementById("metricsModal");
      if (metricsModal?.classList.contains("open") && metricsModal.dataset.projectIdx != null) {
        openMetricsModalFn?.(Number(metricsModal.dataset.projectIdx), {
          preserveTab: true,
          updateRoute: false,
        });
      }
      const overviewModal = document.getElementById("overviewModal");
      if (overviewModal?.classList.contains("open") && overviewModal.dataset.projectIdx != null) {
        openOverviewModalFn?.(Number(overviewModal.dataset.projectIdx), { updateRoute: false });
      }
      const certModal = document.getElementById("certModal");
      if (certModal?.classList.contains("open") && certModal.dataset.certId) {
        openCertModalFn?.(certModal.dataset.certId);
      }
    });
  }

  renderHighlights();
  initThemeToggle();
  renderProjects();
  renderCerts();
  initCertModal();
  initNavbar();
  initMobileMenu();
  initMorphTicker();
  initHeroReveal();
  initHeroVisitorCount();
  initAboutStats();
  initContactHeadline();
  initProjectsDrag();
  initProjectsScrollHint();
  initMetricsModal();
  initOverviewModal();
  initVideoModal();
  initProjectCardClicks();
  initProjectRouting();
  fixProjectsHashScroll();

  requestAnimationFrame(() => {
    initReveal();
    initActiveNav();
    initCursorGlow();
    fixProjectsHashScroll();
  });
});
