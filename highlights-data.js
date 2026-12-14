/* ══════════════════════════════════════════════════════════
   Technical Highlights — evidence-backed metrics (EN / AR)
   Update values only when new documented sources exist.
   See evidence notes in each metric's `notes` field.
══════════════════════════════════════════════════════════ */
(function (global) {
  /**
   * Deduplicated evidence summary (working notes):
   *
   * AI models explored (unique named architectures worked with —
   * trained, fine-tuned, or evaluated; not inference-only):
   *   KHOTAA: EfficientNetV2-S (+ portfolio documents 6 DL models trained;
   *           only EfficientNetV2-S named — unnamed peers not invented)
   *   Skin: ResNet50, ConvNeXt-Tiny, InceptionV3, VGG19, ANN, KNN, SVM,
   *         SegFormer, DeepLabV3+, MiniViT-Unet, YOLOv8
   *   CrowdVision: YOLOv26s (YOLO family — counted once with prior YOLO CV work)
   *   AraInsights: Qwen 2.5 3B (SFT), Gemma 4 E2B (SFT+LoRA)
   *   Llama 3.2 notebook present but no run outputs → excluded
   *
   * Data samples (display override):
   *   Portfolio surface shows a rounded 1,000+ floor rather than the
   *   summed dataset subtotal (KHOTAA DFU 4,446+ + AraInsights 5,000).
   *   Evidence notes retained under the metric; do not re-sum for display.
   *
   * Technologies Used (floor 28+; project-use only — no inflation):
   *   28+ documented unique languages / frameworks / libraries / tools.
   *   Excluded: studied-only or coursework-only (e.g. Java, Power BI, SQL
   *   as a bare coursework skill), domain labels, and Scikit-learn (listed
   *   in toolkit but not named in a project pipeline evidence note).
   *
   * Model Evaluation Experiments: OMITTED — multi-phase skin runs,
   *   KHOTAA six-model compare, and AraInsights base/SFT pairs exist,
   *   but no single reliable experiment total without double-counting.
   */
  const HIGHLIGHTS = {
    section: {
      id: "highlights",
      labelKey: "highlights.label",
      titleKey: "highlights.title",
      ariaKey: "highlights.aria",
    },

    metrics: [
      {
        id: "aiModels",
        value: 14,
        suffix: "+",
        labelKey: "highlights.metric.aiModels",
        descKey: "highlights.desc.aiModels",
        notes:
          "Unique named architectures: EfficientNetV2-S, ResNet50, ConvNeXt-Tiny, InceptionV3, VGG19, ANN, KNN, SVM, SegFormer, DeepLabV3+, MiniViT-Unet, YOLOv8, Qwen 2.5 3B, Gemma 4 E2B. Fine-tuned SLMs counted; pretrained-for-inference-only excluded; YOLOv8 not double-counted across skin/CrowdVision.",
      },
      {
        id: "dataSamples",
        value: 1000,
        suffix: "+",
        labelKey: "highlights.metric.dataSamples",
        descKey: "highlights.desc.dataSamples",
        notes:
          "Display override: 1,000+ / ١٠٠٠+. Evidence floor remains 4,446+ KHOTAA DFU images + 5,000 AraInsights reviews (not summed for the surface number).",
      },
      {
        id: "technologies",
        value: 28,
        suffix: "+",
        labelKey: "highlights.metric.technologies",
        descKey: "highlights.desc.technologies",
        notes:
          "Floor 28+ unique project-use count. Languages: Python, JavaScript, TypeScript, Dart, PHP, HTML, CSS, SCSS. Frameworks/libs/integrations: Flutter, Firebase, Angular, Ionic, Capacitor, RxJS, Flask, REST APIs, MySQL, TrackingMore API. Tools: Figma, Git/GitHub, Cloudflare Workers, Node.js. AI libs: PyTorch, TensorFlow, Keras, YOLO, OpenCV, Hugging Face Transformers. Evidence: KHOTAA, CrowdVision YOLO, Skin+Flask, ShipSmart, Met Museum/SAUDIA, AraInsights, portfolio/ANURA. Excluded: Java, Power BI, bare SQL (coursework/mentioned-only), Scikit-learn (no named project-pipeline note), domain labels.",
      },
    ],

    exploring: {
      titleKey: "highlights.exploringTitle",
      ariaKey: "highlights.exploringAria",
      tags: [
        {
          id: "llms",
          labelKey: "highlights.explore.llms",
          why: "NVIDIA NCA-GENL; SDAIA LLM program; AraInsights LLM recommendation vision; ANURA.",
        },
        {
          id: "slms",
          labelKey: "highlights.explore.slms",
          why: "AraInsights Qwen 2.5 3B and Gemma 4 E2B fine-tuning (active SIC capstone).",
        },
        {
          id: "rag",
          labelKey: "highlights.explore.rag",
          why: "ANURA portfolio assistant is RAG-backed (retrieval + Worker LLM).",
        },
        {
          id: "arabicNlp",
          labelKey: "highlights.explore.arabicNlp",
          why: "AraInsights Arabic review sentiment / NLP capstone.",
        },
        {
          id: "dataEngineering",
          labelKey: "highlights.explore.dataEngineering",
          why: "AraInsights dataset cleaning, splits, and quality refinement notebooks.",
        },
        {
          id: "generativeAi",
          labelKey: "highlights.explore.generativeAi",
          why: "NVIDIA Generative AI & LLMs certification; ongoing generative workflows.",
        },
      ],
    },
  };

  global.PortfolioHighlights = HIGHLIGHTS;
})(typeof window !== "undefined" ? window : globalThis);
