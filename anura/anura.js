/* ══════════════════════════════════════════════════════════
   ANURA (أنورا) — AI Portfolio Companion
   RAG-backed bilingual assistant with professional, technical,
   storytelling, and bilingual intelligence in one agent.
══════════════════════════════════════════════════════════ */
(function () {
  "use strict";

  const STORAGE_LANG = "anura-lang";
  // LLM Worker URL: set window.ANURA_API_URL in anura/config.js after deploy.
  // Never put OPENAI_API_KEY (or any secret) in frontend code.
  const GPA_EN = "That information is private and isn’t available for disclosure.";
  const GPA_AR = "هذه المعلومة خاصة وغير متاحة للمشاركة.";
  const NAMES_EN =
    "I can share information about Manar’s work and projects, but I don’t disclose other individuals’ personal information.";
  const NAMES_AR =
    "يمكنني مشاركة المعلومات المتعلقة بأعمال منار ومشاريعها، لكنني لا أفصح عن المعلومات الشخصية للأفراد الآخرين.";

  function resolveApiUrl() {
    try {
      const fromWindow = typeof window !== "undefined" ? window.ANURA_API_URL : "";
      const url = String(fromWindow || "").trim();
      if (!url) return "";
      // Basic safety: only allow http(s) Worker endpoints
      if (!/^https?:\/\//i.test(url)) return "";
      return url.replace(/\/$/, "");
    } catch (_) {
      return "";
    }
  }

  // Unauthorized names known from supplied documents (also scrubbed at ingest).
  const BLOCKED_NAMES = [
    "Reema Mohammed Alghamdi", "Reema Alghamdi", "Reema",
    "Sara Saleh Alsalmi", "Sara Alsalmi",
    "Haneen Banjar", "Arwa Basbrain",
    "Kawthar Moria", "Mona Jammal", "Mona Jamal",
    "Majdi Shawosh", "Renad Alzahrani", "Mohammed Alshehri", "Ragdah Magboul",
    "ريما محمد الغامدي", "ريما الغامدي", "ريما",
    "سارة صالح السلمي", "سارة السلمي",
    "حنين بنجار", "أروى بصبرين", "كوثر موريا",
    "منى جمال", "مجدي شاوش", "رناد الزهراني", "محمد الشهري", "راقدة مقبول",
  ];

  const COPY = {
    en: {
      name: "ANURA",
      title: "",
      cta: "Chat with ANURA",
      fabSubtitle: "Ask about Manar and her work.",
      welcome:
        "Hi! I’m Anura, Manar’s AI portfolio assistant. I’m here to help you explore her background, technical skills, projects, and experience. What would you like to know?",
      placeholder: "Ask about Manar, skills, or projects…",
      send: "Send",
      close: "Close chat",
      open: "Chat with ANURA",
      suggest: "Suggestions",
      suggestOpen: "Show suggested questions",
      suggestClose: "Hide suggestions",
      followUpHeading: "Want to explore more?",
      feedbackTitle: "Rate your experience with ANURA and help improve it.",
      feedbackCommentToggle: "Any suggestions or feedback?",
      feedbackCommentPlaceholder: "Share your suggestions or feedback...",
      feedbackSubmit: "Submit Feedback",
      feedbackSkip: "Skip",
      feedbackThanks: "Thank you for sharing your feedback.",
      feedbackError: "Couldn't save your feedback. You can exit and try again later.",
      feedbackRatingLabel: "Rating",
      disclaimer: "",
      langSwitch: "العربية",
      unknown:
        "I don’t have that in Manar’s documented materials, so I won’t guess. I can tell you about her education, experience, skills, certifications, and projects such as KHOTAA, AraInsights, CrowdVision, the skin lesion work, ShipSmart, and the Metropolitan Museum app.",
      unavailableDetail:
        "That specific detail isn’t in the verified documentation I have yet. I can share what’s documented, or you can ask about another part of Manar’s background.",
      greeting:
        "Hello! I’m Anura — nice to meet you. Ask me about Manar’s background, skills, experience, or projects like KHOTAA, AraInsights, and CrowdVision.",
      llmUnavailable:
        "I couldn’t reach my AI service just now, so I won’t invent an answer. Please try again in a moment.",
      llmRateLimited:
        "I’m getting too many requests right now. Please wait a few seconds and try again.",
      llmNotConfigured:
        "My AI generation service isn’t connected yet, so I can only share verified notes from Manar’s documentation.",
      suggestions: [
        "Who is Manar, and what's her technical background?",
        "What are Manar's most notable projects, and what was her role in them?",
        "What's the story behind KHOTAA, and how did Manar contribute to it?",
        "Which AI models has Manar explored and worked with?",
        "What's Manar's experience with frontend and app development?",
        "What technical fields can Manar thrive in?",
        "What programming languages, technologies, and tools does Manar work with?",
        "How was this portfolio built, and what were the main stages of its development?",
      ],
      suggestionFollowUps: {
        "Who is Manar, and what's her technical background?": [
          "How does Manar's background combine AI and Software Engineering?",
          "Which areas did Manar focus on during her studies and projects?",
        ],
        "What are Manar's most notable projects, and what was her role in them?": [
          "Tell me more about AraInsights.",
          "Tell me more about CrowdVision.",
          "What were some of the challenges Manar faced in her projects?",
          "Which project combined multiple technical fields?",
        ],
        "What's the story behind KHOTAA, and how did Manar contribute to it?": [
          "How does the KHOTAA system work?",
          "What were Manar's responsibilities as the team leader?",
          "How did Manar use AI in the project?",
        ],
        "Which AI models has Manar explored and worked with?": [
          "How does Manar choose the right model for each project?",
          "What's the difference between training a model and experimenting with different models?",
          "Does Manar have experience with model fine-tuning?",
        ],
        "What's Manar's experience with frontend and app development?": [
          "What applications has Manar developed?",
          "How has Manar used Angular and Ionic in her projects?",
          "Does Manar have experience integrating applications with APIs?",
        ],
        "What technical fields can Manar thrive in?": [
          "How does Manar combine AI and Software Development?",
          "Which areas does Manar want to explore further?",
          "How can her experience be applied across different projects?",
        ],
        "What programming languages, technologies, and tools does Manar work with?": [
          "Which programming languages has Manar used most in her projects?",
          "What tools does she use for AI model development?",
          "Which technologies has she used for web and mobile development?",
        ],
        "How was this portfolio built, and what were the main stages of its development?": [
          "What technologies and tools were used to build the portfolio?",
          "Was the portfolio built entirely using AI tools, and what was Manar's role in its development?",
          "Is the portfolio finished, or is Manar still working on improving it?",
        ],
      },
      suggestionAnswers: {
        "Who is Manar, and what's her technical background?":
          "Manar is a Computer Science graduate from King Abdulaziz University, specializing in Artificial Intelligence and graduating with First-Class Honours. She has a multidisciplinary background spanning Artificial Intelligence, Software Engineering, and Data Analytics, with hands-on project experience in web and mobile application development, AI model development, Computer Vision, Deep Learning, and Natural Language Processing (NLP).\n\nThroughout her academic journey and practical training, she has worked on diverse projects addressing real technical challenges, from data analysis and intelligent model development to integrating technical solutions into practical applications. She has also gained experience in teamwork, team leadership, and contributing to different stages of project development.\n\nWhat distinguishes Manar is her ability to connect different areas of technology and understand how intelligent solutions are built and applied. She is passionate about continuous learning and professional growth, with a strong interest in deepening her expertise in Artificial Intelligence.",
        "What are Manar's most notable projects, and what was her role in them?":
          "Throughout her journey in Computer Science and Artificial Intelligence, Manar has gained experience through a variety of projects, each giving her the opportunity to explore a different area and apply her skills in new ways.\n\nHer latest documented project is AraInsights — Intelligent Arabic Review Analytics for Business Insights, developed as part of the Samsung Innovation Campus (SIC) in partnership with Misk. It analyzes Arabic customer reviews for business insights using fine-tuned Small Language Models (Qwen and Gemma), an interactive analytics dashboard, and Gemini-powered insights. Manar contributed to model training and backend work, including data cleaning during experiments, comparing models, and publishing the fine-tuned Gemma model on Hugging Face.\n\nHer graduation project, KHOTAA, focuses on helping people with diabetes monitor their foot health using sensors and AI. Manar led the team and contributed to developing, connecting, and testing different parts of the system.\n\nIn Software Development, she contributed to building ShipSmart, a shipment-tracking platform, working on both its frontend and backend.\n\nManar's AI experience also includes projects in different areas. One focused on the early detection of skin cancer through AI-powered image analysis, while CrowdVision — AI-Based Crowd Fall Detection — is a Tuwaiq Academy Capstone that uses computer vision to detect falls and emergency situations in Hajj and Umrah crowds.\n\nTogether, these projects reflect Manar's diverse experience and her interest in applying technology across different fields, combining Software Development and Artificial Intelligence to address real-world challenges.",
        "What is Manar’s latest project?":
          "Manar’s latest documented project is AraInsights — Intelligent Arabic Review Analytics for Business Insights (portfolio title: AraInsights — Arabic Customer Review Analytics System). It is her Samsung Innovation Campus × Misk AI Capstone (CV dates Oct 2026 – Dec 2026).\n\nAraInsights turns Arabic customer reviews into clear business insights. It includes Arabic sentiment analysis with fine-tuned Small Language Models (Qwen 2.5 3B and Gemma-4-E2B-it using SFT and LoRA), an interactive analytics dashboard for manual entry or CSV upload with sentiment distribution, filters, and individual feedback (Arabic/English with RTL), and AI-powered business insights via Gemini 3.5 Flash-Lite with evidence linked to Arabic quotes and review IDs. Documented technologies also include FastAPI and Hugging Face Hub.\n\nVerified held-out evaluation (binary Positive/Negative on 5,000 reviews across 12 companies): fine-tuned Gemma reached 93.40% test accuracy and 93.40% Macro-F1, and the model is published on Hugging Face. Manar’s documented role within the team covers model training and backend work, including additional data cleaning during experiments, model comparison/evaluation, and publishing the fine-tuned Gemma model.",
        "What has Manar worked on most recently?":
          "Manar’s latest documented project is AraInsights — Intelligent Arabic Review Analytics for Business Insights (portfolio title: AraInsights — Arabic Customer Review Analytics System). It is her Samsung Innovation Campus × Misk AI Capstone (CV dates Oct 2026 – Dec 2026).\n\nAraInsights turns Arabic customer reviews into clear business insights. It includes Arabic sentiment analysis with fine-tuned Small Language Models (Qwen 2.5 3B and Gemma-4-E2B-it using SFT and LoRA), an interactive analytics dashboard for manual entry or CSV upload with sentiment distribution, filters, and individual feedback (Arabic/English with RTL), and AI-powered business insights via Gemini 3.5 Flash-Lite with evidence linked to Arabic quotes and review IDs. Documented technologies also include FastAPI and Hugging Face Hub.\n\nVerified held-out evaluation (binary Positive/Negative on 5,000 reviews across 12 companies): fine-tuned Gemma reached 93.40% test accuracy and 93.40% Macro-F1, and the model is published on Hugging Face. Manar’s documented role within the team covers model training and backend work, including additional data cleaning during experiments, model comparison/evaluation, and publishing the fine-tuned Gemma model.",
        "What's the story behind KHOTAA, and how did Manar contribute to it?":
          "KHOTAA (خُطى) is a smart healthcare system designed to help people with diabetes monitor their foot health and reduce the risk of diabetic foot ulcers. It is built around a smart foot liner that collects readings such as temperature and pressure, then analyzes those signals to detect unusual changes early. The app also includes an AI model that analyzes foot images and classifies wounds, and it shows patients their results, alerts, and recommendations, with the option to contact a doctor and book consultations. The core goal is to move from reacting after complications appear to continuous monitoring and earlier risk detection. In short, KHOTAA is not just a wound-image classification app — it is an integrated system that combines IoT, AI, and digital healthcare to support prevention.\n\nManar was the team leader, and at the same time she contributed to the technical side of the project, from developing and integrating system components through testing. One of her key technical contributions was comparing different deep learning models and selecting EfficientNetV2-S for foot-condition classification. Sensor readings and the data flow were tested through simulation.\n\nThe project reflects Manar’s interest in applying AI to solutions with real-world impact, bringing together data analysis, computer vision, and systems and application development.",
        "Which AI models has Manar explored and worked with?":
          "Manar has explored a variety of AI models, particularly in Computer Vision and image analysis. Her work includes EfficientNetV2-S for diabetic foot classification in KHOTAA, ResNet50 for skin lesion classification, SegFormer for identifying and outlining lesion regions in images, and YOLOv8 for object detection. She has also worked with the YOLO family in CrowdVision for crowd fall and emergency detection.\n\nIn traditional Machine Learning, she has experience with models such as SVM, KNN, and ANN. Her interests also extend to Natural Language Processing and Large Language Models, particularly applications involving text understanding and Arabic sentiment analysis.\n\nThese experiences have helped her understand how to select suitable models for different problems and datasets, compare their performance, and evaluate their results. This reflects her ability to work with different AI challenges rather than focusing on only one model or application.",
        "What's Manar's experience with frontend and app development?":
          "Application development is one of the areas where Manar has gained practical experience. She has worked on web and mobile applications using Angular, Ionic, TypeScript, and Flutter, along with REST APIs, Firebase, and Capacitor.\n\nOne of her notable experiences was developing the Metropolitan Museum of Art mobile web application during her training at SAUDIA, integrating an external API to display artworks and their details. She also contributed to ShipSmart, a project involving frontend development, backend functionality, and external service integration.\n\nManar is interested not only in writing code but also in user experience, interface design, and translating requirements into practical, user-friendly applications. This gives her a solid foundation in software development, particularly in projects that require frontend and backend integration.",
        "What technical fields can Manar thrive in?":
          "Manar has strong potential to thrive in Artificial Intelligence, and she is continuously developing her skills in this field. She has hands-on experience in Machine Learning, Deep Learning, Computer Vision, Natural Language Processing (NLP), and Large Language Models (LLMs).\n\nWhat makes her profile stand out is her diverse background, combining AI, data analytics, and web and mobile application design and development. This allows her to connect intelligent models and data with practical, user-focused applications.\n\nShe is well-positioned to grow in AI development, Machine Learning, Data Analytics, and AI-powered application development, with strong potential to develop deeper expertise in these areas.",
        "What programming languages, technologies, and tools does Manar work with?":
          "Manar has a diverse technical skill set spanning Artificial Intelligence, Machine Learning, Deep Learning, Computer Vision, Natural Language Processing (NLP), Large Language Models (LLMs), Data Analytics, and Software Development.\n\nHer AI toolkit includes PyTorch, TensorFlow, Keras, Scikit-learn, YOLO, OpenCV, and Hugging Face Transformers for NLP and language model workflows. For application development, she has worked with Angular, Ionic, Flutter, JavaScript, TypeScript, Python, and Java. Her data and integration skills include SQL, Power BI, Firebase, and REST APIs.",
        "How was this portfolio built, and what were the main stages of its development?":
          "Manar's portfolio was developed iteratively, starting with the interface design and core website structure, followed by the implementation of interactive features and the integration of ANURA, the AI assistant.\n\nThe website uses core web technologies: HTML5, CSS3, and vanilla JavaScript, without frontend frameworks such as React or Vue. It features a custom design system, light and dark themes, bilingual support for Arabic and English, and responsive layouts.\n\nThe development process was not simply a matter of relying on AI tools to generate the entire website. Manar was actively involved in building and developing the portfolio, implementing features, organizing the website's components, integrating different services, reviewing the results, and refining the experience. AI tools were used as supporting tools to assist with certain tasks and explore solutions, while Manar remained involved in the development process and the technical decisions.\n\nThe portfolio is also an ongoing project, not a finished product. Manar continues to work on it, introduce improvements, add new features, and enhance both the user experience and ANURA. The current version represents one stage in an evolving development journey.",
        "What technologies and tools were used to build the portfolio?":
          "The portfolio was built using HTML, CSS, and JavaScript, without frameworks such as React or Vue. ANURA, the AI assistant on the website, has a JavaScript and CSS frontend, with Cloudflare Workers handling its backend and connecting it to AI models to provide an interactive visitor experience.",
        "Was the portfolio built entirely using AI tools, and what was Manar's role in its development?":
          "No, the portfolio was not built entirely using AI tools. Manar is directly involved in its design and development, from building the frontend to developing and improving the AI assistant. She uses AI tools to support certain stages of the process, while remaining actively involved in implementation and decision-making.",
        "Is the portfolio finished, or is Manar still working on improving it?":
          "The portfolio is still under development. Manar continues to improve the visitor experience, enhance ANURA, and introduce new features. She sees it as an ongoing project that grows alongside her experience and new work.",
        "How does Manar's background combine AI and Software Engineering?":
          "Manar's experience goes beyond a single field. She has worked on AI model development as well as building web and mobile applications and connecting them to different services. This combination helps her understand a technical solution from multiple angles, from the intelligent model to the application that uses it.",
        "Which areas did Manar focus on during her studies and projects?":
          "Manar explored several areas, including Artificial Intelligence, Deep Learning, Computer Vision, Natural Language Processing, Software Development, and Data Analytics. She applied these areas through practical projects to understand how they can be used to solve real-world problems.",
        "Tell me more about AraInsights.":
          "AraInsights — Intelligent Arabic Review Analytics for Business Insights is Manar’s latest documented project, developed within Samsung Innovation Campus (SIC) in partnership with Misk. It turns Arabic customer reviews into clear business insights using Arabic sentiment analysis, fine-tuned Qwen and Gemma Small Language Models (SFT and LoRA), an interactive analytics dashboard (manual entry or CSV upload, filters, sentiment distribution, bilingual/RTL), and Gemini 3.5 Flash-Lite for evidence-linked summaries and insights. Verified evaluation shows fine-tuned Gemma at 93.40% test accuracy / Macro-F1 on binary Positive/Negative classification, and Manar published the model on Hugging Face. Her documented role covers model training and backend work within the team.",
        "Tell me more about CrowdVision.":
          "CrowdVision | AI-Based Crowd Fall Detection is a Tuwaiq Academy Capstone computer vision project that analyzes crowd footage to automatically detect potential fall and collapse incidents, with a focus on dense Hajj and Umrah scenes. Manar coordinated project development and trained YOLO-family object detection models to distinguish passed-out individuals from normal persons in crowded conditions. Documented YOLOv8 results include 93.35% mAP@0.5, 76.44% mAP@0.5:0.95, and balanced Precision, Recall, and F1 around 89%. The project aims to support monitoring teams in locating people who may need assistance.",
        "What were some of the challenges Manar faced in her projects?":
          "Some of the challenges Manar faced included working with different types of data, choosing suitable models for each problem, and making sure the different parts of a system worked together. In her AI projects, she also experimented with multiple models and compared their results to find the most suitable option.",
        "Which project combined multiple technical fields?":
          "KHOTAA is a clear example. It brings together sensor monitoring, application development, Artificial Intelligence, and Computer Vision. Manar contributed to developing and connecting different components into one system designed to monitor diabetic foot health.",
        "How does the KHOTAA system work?":
          "KHOTAA combines sensor monitoring with foot image analysis. Its smart insole measures pressure and temperature, while an AI model analyzes foot images and classifies their condition. The system aims to help patients monitor changes and contact a doctor when needed. The sensor data flow was tested using simulation.",
        "What were Manar's responsibilities as the team leader?":
          "Manar led the KHOTAA team and contributed to the project's technical work, including developing, integrating, and testing system components. She also compared AI models and helped select the most suitable one for foot-condition classification.",
        "How did Manar use AI in the project?":
          "Manar used AI to analyze foot images and classify different conditions. She experimented with several models and compared their results before selecting EfficientNetV2-S for the final model.",
        "How does Manar choose the right model for each project?":
          "Manar starts by understanding the problem, the available data, and the desired outcome. She then tests suitable models and compares their performance. The choice is not based on a model's name alone, but on how well it fits the problem and performs in experiments.",
        "What's the difference between training a model and experimenting with different models?":
          "Experimenting with models means testing different options to see which one fits the problem best. Training means using data to teach a model patterns so it can classify information or make predictions.",
        "Does Manar have experience with model fine-tuning?":
          "Yes. Manar applied fine-tuning in AraInsights, using Supervised Fine-Tuning and LoRA to train Small Language Models for Arabic sentiment classification.",
        "What applications has Manar developed?":
          "Some of Manar's application development experience includes the Metropolitan Museum of Art app, developed during her training at SAUDIA Airlines, and ShipSmart, a shipment-tracking platform. She is also developing her personal portfolio, which includes the AI assistant ANURA.",
        "How has Manar used Angular and Ionic in her projects?":
          "Manar used Angular and Ionic to develop the Metropolitan Museum of Art application. She worked on building its interfaces, organizing its components, and connecting it to APIs to display artworks and their details.",
        "Does Manar have experience integrating applications with APIs?":
          "Yes. Manar has used REST APIs in her projects, including the museum application during her SAUDIA training, to connect the app to artwork data and display it to users.",
        "How does Manar combine AI and Software Development?":
          "Manar's experience brings together AI model development and application development. She looks beyond building a model alone and is also interested in how it can be integrated into a larger system and made useful to users.",
        "Which areas does Manar want to explore further?":
          "Manar is interested in deepening her experience in Artificial Intelligence, particularly language models and Natural Language Processing, while continuing to develop her Software Engineering and application development skills.",
        "How can her experience be applied across different projects?":
          "Manar's varied experience allows her to contribute to different project stages, from understanding the problem and working on intelligent models to developing applications, integrating components, and testing them. This helps her collaborate with teams across different technical areas.",
        "Which programming languages has Manar used most in her projects?":
          "Manar has used Python for AI and data projects, JavaScript and TypeScript for web development, as well as Java, Dart, SQL, and PHP across different software projects.",
        "What tools does she use for AI model development?":
          "Manar has used tools such as PyTorch, TensorFlow, Keras, and Scikit-learn to develop, experiment with, and evaluate models. She has also used OpenCV for image processing and Hugging Face in language-model projects.",
        "Which technologies has she used for web and mobile development?":
          "Manar has used Angular, Ionic, TypeScript, JavaScript, HTML, CSS, and SCSS for web and mobile web development, as well as Flutter and Dart for mobile applications. She has also worked with Firebase and REST APIs to connect applications with services and data.",
      },
    },
    ar: {
      name: "أنورا",
      title: "",
      cta: "تحدث مع أنورا",
      fabSubtitle: "اكتشف رحلة منار التقنية",
      welcome:
        "مرحبًا، أنا أنورا، المساعدة الذكية لمنار. أقدر أساعدك تستكشف خلفيتها الأكاديمية ومهاراتها التقنية ومشاريعها وخبراتها. بماذا تحب أن تبدأ؟",
      placeholder: "اسأل عن منار أو المهارات أو المشاريع…",
      send: "إرسال",
      close: "إغلاق المحادثة",
      open: "تحدث مع أنورا",
      suggest: "اقتراحات",
      suggestOpen: "إظهار الأسئلة المقترحة",
      suggestClose: "إخفاء الاقتراحات",
      followUpHeading: "تبغى تعرف أكثر؟",
      feedbackTitle: "قيّم تجربتك مع ANURA وساهم في تحسينها.",
      feedbackCommentToggle: "هل لديك اقتراحات أو ملاحظات؟",
      feedbackCommentPlaceholder: "اكتب اقتراحك أو ملاحظتك هنا...",
      feedbackSubmit: "إرسال التقييم",
      feedbackSkip: "تخطي",
      feedbackThanks: "شكرًا لك على تقييم تجربتك مع ANURA.",
      feedbackError: "تعذّر حفظ تقييمك. يمكنك الخروج والمحاولة لاحقًا.",
      feedbackRatingLabel: "التقييم",
      disclaimer: "",
      langSwitch: "English",
      unknown:
        "هذه المعلومة غير متوفرة في مواد منار الموثّقة، لذلك لن أخمن. أقدر أوضح لك عن تعليمها وخبراتها ومهاراتها وشهاداتها، أو عن مشاريع مثل خُطى وAraInsights وCrowdVision وتصنيف آفات الجلد وShipSmart وتطبيق متحف المتروبوليتان.",
      unavailableDetail:
        "هذا التفصيل المحدد غير متوفر حاليًا في الوثائق المعتمدة. أقدر أشارك ما هو موثّق، أو يمكنك السؤال عن جانب آخر من خلفية منار.",
      greeting:
        "مرحبًا، أنا أنورا. اسألني عن خلفية منار أو مهاراتها أو خبراتها أو مشاريع مثل خُطى وAraInsights وCrowdVision.",
      llmUnavailable:
        "تعذّر الوصول إلى خدمة الذكاء الاصطناعي حاليًا، لذلك لن أخمن إجابة. جرّب مرة أخرى بعد قليل.",
      llmRateLimited:
        "هناك ضغط على الطلبات حاليًا. انتظر ثوانٍ ثم جرّب مرة أخرى.",
      llmNotConfigured:
        "خدمة التوليد بالذكاء الاصطناعي غير متصلة حاليًا، لذلك أقدر أشارك المعلومات الموثّقة من وثائق منار فقط.",
      suggestions: [
        "من هي منار؟ وما خلفيتها التقنية؟",
        "ما أبرز المشاريع التي عملت عليها منار؟ وما دورها فيها؟",
        "ما طبيعة مشروع خُطى، وما دور منار في تطويره؟",
        "ما نماذج الذكاء الاصطناعي التي جرّبتها وعملت عليها؟",
        "كيف كانت تجربة منار في تطوير الواجهات والتطبيقات؟",
        "ما المجالات التقنية التي يمكن لمنار الإبداع فيها؟",
        "ما التقنيات ولغات البرمجة والأدوات التي تستخدمها منار؟",
        "كيف تم بناء هذا البورتفوليو؟ وما المراحل التي مر بها تطويره؟",
      ],
      suggestionFollowUps: {
        "من هي منار؟ وما خلفيتها التقنية؟": [
          "كيف تجمع خلفية منار بين الذكاء الاصطناعي وهندسة البرمجيات؟",
          "إيش المجالات اللي ركزت عليها منار خلال دراستها ومشاريعها؟",
        ],
        "ما أبرز المشاريع التي عملت عليها منار؟ وما دورها فيها؟": [
          "احكي لي أكثر عن مشروع AraInsights.",
          "احكي لي أكثر عن مشروع CrowdVision.",
          "إيش أبرز التحديات اللي واجهتها منار في مشاريعها؟",
          "أي مشروع جمع بين أكثر من مجال تقني؟",
        ],
        "ما طبيعة مشروع خُطى، وما دور منار في تطويره؟": [
          "كيف يعمل نظام خُطى؟",
          "إيش كان دور منار كقائدة للفريق؟",
          "كيف استخدمت منار الذكاء الاصطناعي في المشروع؟",
        ],
        "ما نماذج الذكاء الاصطناعي التي جرّبتها وعملت عليها؟": [
          "كيف تختار منار النموذج المناسب لكل مشروع؟",
          "إيش الفرق بين تدريب النموذج وتجربة نماذج مختلفة؟",
          "هل عند منار تجربة في Fine-Tuning للنماذج؟",
        ],
        "كيف كانت تجربة منار في تطوير الواجهات والتطبيقات؟": [
          "إيش التطبيقات اللي طورتها منار؟",
          "كيف استخدمت Angular وIonic في مشاريعها؟",
          "هل عند منار خبرة في ربط التطبيقات بواجهات API؟",
        ],
        "ما المجالات التقنية التي يمكن لمنار الإبداع فيها؟": [
          "كيف تجمع منار بين الذكاء الاصطناعي وتطوير البرمجيات؟",
          "إيش المجالات اللي تطمح منار تتعمق فيها أكثر؟",
          "كيف ممكن تستفيد من خبراتها في مشاريع مختلفة؟",
        ],
        "ما التقنيات ولغات البرمجة والأدوات التي تستخدمها منار؟": [
          "إيش أكثر لغات البرمجة اللي استخدمتها منار في مشاريعها؟",
          "إيش الأدوات اللي تستخدمها في تطوير نماذج الذكاء الاصطناعي؟",
          "إيش التقنيات اللي استخدمتها في تطوير تطبيقات الويب والجوال؟",
        ],
        "كيف تم بناء هذا البورتفوليو؟ وما المراحل التي مر بها تطويره؟": [
          "إيش التقنيات والأدوات المستخدمة في بناء البورتفوليو؟",
          "هل تم بناء البورتفوليو بالكامل باستخدام أدوات الذكاء الاصطناعي، وإيش كان دور منار في تطويره؟",
          "هل انتهى تطوير البورتفوليو، أو لا تزال منار تعمل على تحسينه؟",
        ],
      },
      suggestionAnswers: {
        "من هي منار؟ وما خلفيتها التقنية؟":
          "منار خريجة علوم حاسب من جامعة الملك عبدالعزيز، بتخصص الذكاء الاصطناعي، وحاصلة على مرتبة الشرف الأولى. تمتلك خلفية متعددة التخصصات تجمع بين الذكاء الاصطناعي وهندسة البرمجيات وتحليل البيانات، وطبّقت معرفتها من خلال مشاريع عملية في تطوير تطبيقات الويب والجوال، وبناء نماذج الذكاء الاصطناعي، والرؤية الحاسوبية، والتعلّم العميق، ومعالجة اللغات الطبيعية (NLP).\n\nخلال رحلتها الأكاديمية وتدريبها العملي، عملت على مشاريع متنوعة عالجت فيها تحديات تقنية حقيقية، بدءًا من تحليل البيانات وتطوير النماذج الذكية، وصولًا إلى دمج الحلول التقنية في تطبيقات عملية. كما اكتسبت خبرة في العمل الجماعي وقيادة الفرق والمساهمة في مختلف مراحل تطوير المشاريع.\n\nما يميز منار هو قدرتها على الربط بين مجالات التقنية المختلفة، واهتمامها بفهم كيفية بناء الحلول الذكية وتطبيقها، إلى جانب شغفها المستمر بالتعلّم والتطور، وطموحها للتعمق أكثر في مجال الذكاء الاصطناعي.",
        "ما أبرز المشاريع التي عملت عليها منار؟ وما دورها فيها؟":
          "خاضت منار تجارب متنوعة خلال رحلتها في علوم الحاسب والذكاء الاصطناعي، وكان لكل مشروع منها جانب مختلف أتاح لها تطبيق مهاراتها واكتساب خبرات جديدة.\n\nآخر مشروع موثّق لها هو AraInsights — Intelligent Arabic Review Analytics for Business Insights، طُوّر ضمن Samsung Innovation Campus (SIC) بالشراكة مع Misk. يحلّل مراجعات العملاء العربية ويحوّلها إلى رؤى أعمال باستخدام نماذج لغوية صغيرة مضبوطة (Qwen وGemma)، ولوحة تحليلات تفاعلية، ورؤى مدعومة بـ Gemini. ساهمت منار في تدريب النماذج والعمل على الـ Backend، بما في ذلك تنظيف البيانات أثناء التجارب ومقارنة النماذج ونشر Gemma المضبوط على Hugging Face.\n\nأما خُطى (KHOTAA)، فهو مشروع تخرجها الذي يهدف إلى مساعدة مرضى السكري على متابعة صحة أقدامهم باستخدام مستشعرات وتقنيات الذكاء الاصطناعي. تولّت منار قيادة الفريق، وشاركت في تطوير أجزاء النظام وربطها واختبارها.\n\nوفي مجال تطوير البرمجيات، ساهمت في بناء ShipSmart، وهي منصة لتتبع الشحنات، وعملت على تطوير الواجهة والوظائف الخلفية للمنصة.\n\nوامتدت تجارب منار في الذكاء الاصطناعي إلى مشاريع متنوعة، منها مشروع يهدف إلى الكشف المبكر عن سرطان الجلد من خلال تحليل الصور باستخدام الذكاء الاصطناعي، ومشروع CrowdVision | نظام اكتشاف حالات السقوط في حشود الحج والعمرة — وهو مشروع Capstone في أكاديمية طويق يستخدم الرؤية الحاسوبية لاكتشاف حالات السقوط والطوارئ وسط الحشود.\n\nتعكس هذه المشاريع تنوع خبرات منار واهتمامها بتوظيف التقنية في مجالات مختلفة، والجمع بين تطوير البرمجيات والذكاء الاصطناعي لتقديم حلول لمشكلات واقعية.",
        "ما آخر مشروع اشتغلت عليه منار؟":
          "آخر مشروع موثّق اشتغلت عليه منار هو AraInsights — Intelligent Arabic Review Analytics for Business Insights (في المعرض: AraInsights — نظام تحليل مراجعات العملاء العربية). وهو مشروع Capstone ضمن Samsung Innovation Campus بالشراكة مع Misk (تواريخ السيرة أكتوبر–ديسمبر 2026).\n\nيحوّل AraInsights مراجعات العملاء العربية إلى رؤى تساعد الشركات على فهم آراء عملائها. يشمل تحليل مشاعر عربية عبر ضبط نماذج لغوية صغيرة (Qwen 2.5 3B و Gemma-4-E2B-it باستخدام SFT و LoRA)، ولوحة تحليلات تفاعلية تتيح إدخال المراجعات يدويًا أو رفعها عبر CSV مع توزيع المشاعر والتصفية وعرض المراجعات ودعم العربية والإنجليزية بما في ذلك RTL، إضافة إلى رؤى أعمال بالذكاء الاصطناعي عبر Gemini 3.5 Flash-Lite مع ربط كل استنتاج باقتباسات عربية ومعرّفات المراجعات. من التقنيات الموثّقة أيضًا FastAPI و Hugging Face Hub.\n\nنتائج التقييم الموثّقة على مجموعة الاختبار (ثنائي Positive/Negative؛ 5,000 مراجعة عبر 12 شركة): بلغت دقة Gemma المضبوط 93.40٪ وMacro-F1 ‏93.40٪، والنموذج منشور على Hugging Face. دور منار الموثّق ضمن الفريق شمل تدريب النماذج والعمل على الـ Backend، بما في ذلك تنظيف إضافي للبيانات أثناء التجارب ومقارنة النماذج ونشر Gemma المضبوط.",
        "إيش آخر شيء سوت منار؟":
          "آخر مشروع موثّق اشتغلت عليه منار هو AraInsights — Intelligent Arabic Review Analytics for Business Insights (في المعرض: AraInsights — نظام تحليل مراجعات العملاء العربية). وهو مشروع Capstone ضمن Samsung Innovation Campus بالشراكة مع Misk (تواريخ السيرة أكتوبر–ديسمبر 2026).\n\nيحوّل AraInsights مراجعات العملاء العربية إلى رؤى تساعد الشركات على فهم آراء عملائها. يشمل تحليل مشاعر عربية عبر ضبط نماذج لغوية صغيرة (Qwen 2.5 3B و Gemma-4-E2B-it باستخدام SFT و LoRA)، ولوحة تحليلات تفاعلية تتيح إدخال المراجعات يدويًا أو رفعها عبر CSV مع توزيع المشاعر والتصفية وعرض المراجعات ودعم العربية والإنجليزية بما في ذلك RTL، إضافة إلى رؤى أعمال بالذكاء الاصطناعي عبر Gemini 3.5 Flash-Lite مع ربط كل استنتاج باقتباسات عربية ومعرّفات المراجعات. من التقنيات الموثّقة أيضًا FastAPI و Hugging Face Hub.\n\nنتائج التقييم الموثّقة على مجموعة الاختبار (ثنائي Positive/Negative؛ 5,000 مراجعة عبر 12 شركة): بلغت دقة Gemma المضبوط 93.40٪ وMacro-F1 ‏93.40٪، والنموذج منشور على Hugging Face. دور منار الموثّق ضمن الفريق شمل تدريب النماذج والعمل على الـ Backend، بما في ذلك تنظيف إضافي للبيانات أثناء التجارب ومقارنة النماذج ونشر Gemma المضبوط.",
        "ما طبيعة مشروع خُطى، وما دور منار في تطويره؟":
          "مشروع خُطى هو نظام صحي ذكي يهدف إلى مساعدة مرضى السكري على مراقبة صحة أقدامهم والوقاية من قرح القدم السكرية. الفكرة تعتمد على بطانة قدم ذكية تجمع قراءات مثل درجة الحرارة والضغط، ثم تُحلّل هذه البيانات لاكتشاف أي تغيرات غير طبيعية. بالإضافة إلى ذلك، يوفر التطبيق نموذج ذكاء اصطناعي لتحليل صور القدم وتصنيف الجروح، ويعرض للمريض النتائج والتنبيهات والتوصيات، مع إمكانية التواصل مع الطبيب وحجز الاستشارات. هدف المشروع الأساسي هو الانتقال من التعامل مع مضاعفات القدم السكرية بعد حدوثها إلى المراقبة المستمرة والكشف المبكر عن مؤشرات الخطر. خُطى ليس مجرد تطبيق لتصنيف صور الجروح، بل منظومة متكاملة تجمع بين IoT وAI والرعاية الصحية الرقمية لدعم الوقاية من مضاعفات القدم السكرية.\n\nمنار كانت قائدة الفريق، وبنفس الوقت شاركت في الجوانب التقنية للمشروع، من تطوير مكونات النظام وربطها إلى الاختبار. ومن أبرز الجوانب التقنية عملها على مقارنة نماذج مختلفة للتعلّم العميق واختيار نموذج EfficientNetV2-S لتصنيف حالات القدم. وتم اختبار قراءات الحساسات ومسار البيانات من خلال المحاكاة.\n\nالمشروع يعكس اهتمام منار بتوظيف الذكاء الاصطناعي في حلول لها أثر واقعي، ويجمع بين تحليل البيانات، والرؤية الحاسوبية، وتطوير الأنظمة والتطبيقات.",
        "ما نماذج الذكاء الاصطناعي التي جرّبتها وعملت عليها؟":
          "منار عندها تجربة متنوعة في نماذج الذكاء الاصطناعي، خصوصًا في مجال الرؤية الحاسوبية وتحليل الصور. اشتغلت على نماذج مثل EfficientNetV2-S لتصنيف حالات القدم في مشروع خُطى، وResNet50 لتصنيف الآفات الجلدية، وSegFormer لتقسيم الصور وتحديد مناطق الآفات داخلها، بالإضافة إلى YOLOv8 لاكتشاف الأجسام. كما تعاملت مع عائلة YOLO في مشروع CrowdVision لاكتشاف حالات السقوط والطوارئ وسط الحشود.\n\nوعلى مستوى تعلّم الآلة، عندها تجربة مع نماذج مثل SVM وKNN وANN. واهتمامها يمتد أيضًا إلى معالجة اللغات الطبيعية والنماذج اللغوية الكبيرة، خصوصًا في تطبيقات فهم النصوص وتحليل المشاعر العربية.\n\nتنوع هذه التجارب أعطاها فرصة لفهم كيفية اختيار النموذج المناسب حسب طبيعة المشكلة والبيانات، ومقارنة النماذج وتقييم أدائها. وهذا يعكس قدرتها على التعامل مع أنواع مختلفة من تحديات الذكاء الاصطناعي، وليس فقط استخدام نموذج واحد أو تطبيق واحد.",
        "كيف كانت تجربة منار في تطوير الواجهات والتطبيقات؟":
          "تطوير التطبيقات من المجالات اللي عند منار فيها خبرة عملية واضحة. اشتغلت على تطوير واجهات الويب وتطبيقات الجوال باستخدام Angular وIonic وTypeScript وFlutter، وعندها معرفة بالتعامل مع REST APIs وFirebase وCapacitor.\n\nومن أبرز تجاربها تطوير تطبيق Metropolitan Museum of Art خلال تدريبها في الخطوط السعودية، واللي أتاح لها العمل على تطبيق يعرض الأعمال الفنية وتفاصيلها باستخدام بيانات من API خارجي. كذلك شاركت في تطوير ShipSmart، وهو مشروع جمع بين تطوير الواجهات والخلفية وربط الخدمات الخارجية.\n\nمنار تهتم مو بس بكتابة الكود، لكن أيضًا بتجربة المستخدم وتصميم الواجهات وتحويل المتطلبات إلى تطبيقات عملية وسهلة الاستخدام. وهذا يعطيها أساسًا قويًا في تطوير البرمجيات، خصوصًا المشاريع اللي تتطلب تكاملًا بين الواجهة والخدمات الخلفية.",
        "ما المجالات التقنية التي يمكن لمنار الإبداع فيها؟":
          "منار لديها أساس قوي في مجال الذكاء الاصطناعي، وتواصل تطوير مهاراتها فيه. لديها تجربة عملية في مشاريع تعلّم الآلة، والتعلّم العميق، والرؤية الحاسوبية، ومعالجة اللغات الطبيعية، والنماذج اللغوية الكبيرة.\n\nوما يميزها أيضًا خلفيتها المتنوعة؛ فهي تجمع بين الذكاء الاصطناعي وتحليل البيانات وتصميم وتطوير تطبيقات الويب والجوال. هذا التنوع يساعدها على فهم كيف تتحول البيانات والنماذج الذكية إلى تطبيقات وحلول قابلة للاستخدام.\n\nلذلك تناسبها مجالات تطوير حلول الذكاء الاصطناعي، وتعلّم الآلة، وتحليل البيانات، وتطوير التطبيقات المدعومة بالذكاء الاصطناعي، مع قابلية جيدة للنمو والتخصص بشكل أعمق في هذه المجالات.",
        "ما التقنيات ولغات البرمجة والأدوات التي تستخدمها منار؟":
          "منار تمتلك مجموعة متنوعة من المهارات التقنية التي تشمل الذكاء الاصطناعي، وتعلّم الآلة، والتعلّم العميق، والرؤية الحاسوبية، ومعالجة اللغات الطبيعية (NLP)، والنماذج اللغوية الكبيرة (LLMs)، بالإضافة إلى تطوير تطبيقات الويب والجوال وتحليل البيانات.\n\nفي الذكاء الاصطناعي، تعاملت مع PyTorch وTensorFlow وKeras وScikit-learn، بالإضافة إلى YOLO وOpenCV للرؤية الحاسوبية، وHugging Face Transformers في مجال معالجة اللغات الطبيعية والنماذج اللغوية. وفي تطوير التطبيقات، استخدمت Angular وIonic وFlutter، إلى جانب JavaScript وTypeScript وPython وJava. أما في تحليل البيانات، فلديها خبرة في SQL وPower BI، بالإضافة إلى التعامل مع Firebase وواجهات REST APIs.",
        "كيف تم بناء هذا البورتفوليو؟ وما المراحل التي مر بها تطويره؟":
          "تم بناء بورتفوليو منار بشكل تدريجي، بدءًا من تصميم الواجهة وتطوير الهيكل الأساسي للموقع، ثم تنفيذ التفاعلات والخصائص المختلفة، وصولًا إلى دمج المساعدة الذكية أنورا وتطوير نظامها.\n\nاعتمد الموقع على تقنيات الويب الأساسية، وهي HTML5 وCSS3 وJavaScript، دون استخدام أطر عمل للواجهة الأمامية مثل React أو Vue. وتم تطوير تصميم مخصص يدعم الوضع الفاتح والداكن، واللغتين العربية والإنجليزية، مع مراعاة تجربة المستخدم وتوافق الموقع مع مختلف أحجام الشاشات.\n\nلم يكن بناء الموقع مجرد اعتماد على أدوات الذكاء الاصطناعي لتوليد الصفحات أو الأكواد؛ فقد شاركت منار بنفسها في عملية التطوير، وتنفيذ الخصائص، وتنظيم مكونات الموقع، ودمج الخدمات والأنظمة المختلفة، ومراجعة النتائج وتحسينها. استخدمت أدوات الذكاء الاصطناعي كوسيلة مساعدة لتسريع بعض المهام واستكشاف الحلول، مع استمرارها في فهم التنفيذ ومراجعته وتطويره.\n\nوالأهم أن هذا البورتفوليو ليس مشروعًا انتهى عند إطلاقه. لا تزال منار تعمل عليه، وتضيف إليه التحسينات والخصائص الجديدة، وتطوّر تجربة المستخدم والمساعدة الذكية باستمرار. لذلك، النسخة الحالية تمثل مرحلة من رحلة تطوير مستمرة وليست النهاية.",
        "إيش التقنيات والأدوات المستخدمة في بناء البورتفوليو؟":
          "بُني البورتفوليو باستخدام HTML وCSS وJavaScript، بدون الاعتماد على أطر عمل مثل React أو Vue. أما ANURA، المساعد الذكي الموجود في الموقع، فلها واجهة مبنية باستخدام JavaScript وCSS، وتعمل خلفيًا من خلال Cloudflare Workers، مع ربطها بنماذج الذكاء الاصطناعي لتقديم تجربة تفاعلية للزوار.",
        "هل تم بناء البورتفوليو بالكامل باستخدام أدوات الذكاء الاصطناعي، وإيش كان دور منار في تطويره؟":
          "لا، البورتفوليو ليس مبنيًا بالكامل باستخدام أدوات الذكاء الاصطناعي. منار تتولى تصميمه وتطويره بنفسها، من بناء الواجهات إلى تطوير المساعد الذكي وتحسين وظائفه. وتستعين بأدوات الذكاء الاصطناعي في بعض مراحل العمل لتسريع التطوير، لكنها تشارك بشكل مباشر في التنفيذ واتخاذ القرارات.",
        "هل انتهى تطوير البورتفوليو، أو لا تزال منار تعمل على تحسينه؟":
          "لا يزال البورتفوليو قيد التطوير. تواصل منار العمل على تحسين تجربة الزوار، وتطوير ANURA، وإضافة ميزات جديدة. وهي تعتبره مشروعًا مستمرًا يتطور مع خبراتها وأعمالها الجديدة.",
        "كيف تجمع خلفية منار بين الذكاء الاصطناعي وهندسة البرمجيات؟":
          "تجربة منار ما تقتصر على مجال واحد؛ فقد عملت على تطوير نماذج الذكاء الاصطناعي، وفي الوقت نفسه اكتسبت خبرة في بناء تطبيقات الويب والجوال وربطها بالخدمات المختلفة. وهذا الجمع يساعدها على فهم الحل التقني من أكثر من جانب، من النموذج الذكي إلى التطبيق الذي يستفيد منه المستخدم.",
        "إيش المجالات اللي ركزت عليها منار خلال دراستها ومشاريعها؟":
          "تنوعت تجارب منار بين الذكاء الاصطناعي والتعلم العميق والرؤية الحاسوبية ومعالجة اللغات الطبيعية، إلى جانب تطوير البرمجيات وتحليل البيانات. وحرصت على تطبيق هذه المجالات في مشاريع عملية، بحيث تتعرف على كيفية استخدامها لحل مشكلات حقيقية.",
        "احكي لي أكثر عن مشروع AraInsights.":
          "AraInsights — Intelligent Arabic Review Analytics for Business Insights هو أحدث مشروع موثّق لمنار ضمن Samsung Innovation Campus (SIC) بالشراكة مع Misk. يحوّل مراجعات العملاء العربية إلى رؤى أعمال واضحة عبر تحليل مشاعر عربية، وضبط نماذج Qwen وGemma (SFT وLoRA)، ولوحة تحليلات تفاعلية (إدخال يدوي أو رفع CSV، وتصفية، وتوزيع المشاعر، ودعم عربي/إنجليزي مع RTL)، وتكامل Gemini 3.5 Flash-Lite لملخصات ورؤى مرتبطة بالأدلة. التقييم الموثّق يُظهر دقة Gemma المضبوط 93.40٪ وMacro-F1 ‏93.40٪ على تصنيف ثنائي Positive/Negative، وقد نشرت منار النموذج على Hugging Face. دورها الموثّق ضمن الفريق يشمل تدريب النماذج والعمل على الـ Backend.",
        "احكي لي أكثر عن مشروع CrowdVision.":
          "CrowdVision | نظام اكتشاف حالات السقوط في حشود الحج والعمرة هو مشروع Capstone في أكاديمية طويق، ويحلّل مشاهد الحشود لاكتشاف حالات السقوط والانهيار المحتملة تلقائيًا، مع التركيز على البيئات الكثيفة في الحج والعمرة. نسّقت منار تطوير المشروع ودرّبت نماذج من عائلة YOLO للتمييز بين الأشخاص الذين سقطوا والأشخاص الطبيعيين وسط الزحام. النتائج الموثّقة لـ YOLOv8 تشمل mAP@0.5 بنسبة 93.35٪ وmAP@0.5:0.95 بنسبة 76.44٪، مع Precision وRecall وF1 حوالي 89٪. ويهدف المشروع إلى دعم فرق المتابعة في الوصول إلى من قد يحتاجون المساعدة.",
        "إيش أبرز التحديات اللي واجهتها منار في مشاريعها؟":
          "من التحديات اللي واجهتها منار التعامل مع أنواع مختلفة من البيانات، واختيار النموذج المناسب لكل مشكلة، والتأكد من أن أجزاء المشروع تعمل مع بعضها بشكل صحيح. وفي مشاريع الذكاء الاصطناعي، احتاجت إلى تجربة نماذج متعددة ومقارنة نتائجها للوصول إلى الخيار الأنسب.",
        "أي مشروع جمع بين أكثر من مجال تقني؟":
          "مشروع خُطى مثال واضح على ذلك؛ فهو يجمع بين متابعة قراءات المستشعرات وتطوير التطبيقات والذكاء الاصطناعي والرؤية الحاسوبية. شاركت منار في تطوير مكونات مختلفة وربطها ضمن نظام واحد يساعد على متابعة صحة القدم لدى مرضى السكري.",
        "كيف يعمل نظام خُطى؟":
          "يجمع خُطى بين متابعة قراءات القدم وتحليل صورها. البطانة الذكية تقيس الضغط ودرجة الحرارة، بينما يساعد نموذج الذكاء الاصطناعي على تحليل صور القدم وتصنيف حالتها. ومن خلال هذه المعلومات، يهدف النظام إلى مساعدة المريض على متابعة التغيرات والتواصل مع الطبيب عند الحاجة. وقد اختُبر تدفق قراءات المستشعرات باستخدام المحاكاة.",
        "إيش كان دور منار كقائدة للفريق؟":
          "تولّت منار قيادة فريق خُطى، وشاركت في الجوانب التقنية للمشروع، من تطوير مكونات النظام وربطها إلى اختبارها. كما عملت على مقارنة نماذج الذكاء الاصطناعي والمساعدة في اختيار النموذج الأنسب لتصنيف حالات القدم.",
        "كيف استخدمت منار الذكاء الاصطناعي في المشروع؟":
          "استخدمت منار الذكاء الاصطناعي لتحليل صور القدم وتصنيف حالاتها. وجربت عدة نماذج وقارنت نتائجها قبل اختيار EfficientNetV2-S للنموذج النهائي.",
        "كيف تختار منار النموذج المناسب لكل مشروع؟":
          "تبدأ منار بفهم المشكلة ونوع البيانات والنتيجة المطلوبة، ثم تختبر النماذج المناسبة وتقارن أداءها. والاختيار ما يعتمد على اسم النموذج فقط، بل على مدى ملاءمته للمشكلة ونتائجه عند التجربة.",
        "إيش الفرق بين تدريب النموذج وتجربة نماذج مختلفة؟":
          "تجربة النماذج تعني اختبار أكثر من خيار لمعرفة أيها يناسب المشكلة بشكل أفضل. أما التدريب، فهو استخدام البيانات حتى يتعلم النموذج الأنماط المطلوبة ويقدر يصنف المعلومات أو يتوقع نتائج جديدة.",
        "هل عند منار تجربة في Fine-Tuning للنماذج؟":
          "نعم، طبّقت منار Fine-Tuning في مشروع AraInsights، حيث استخدمت Supervised Fine-Tuning وLoRA لتدريب نماذج لغوية صغيرة على تصنيف التقييمات العربية.",
        "إيش التطبيقات اللي طورتها منار؟":
          "من أبرز تجارب منار تطبيق Metropolitan Museum of Art، الذي طورته خلال تدريبها في الخطوط السعودية، ومنصة ShipSmart لتتبع الشحنات. كما تعمل على تطوير بورتفوليو شخصي يتضمن المساعد الذكي ANURA.",
        "كيف استخدمت Angular وIonic في مشاريعها؟":
          "استخدمت منار Angular وIonic في تطوير تطبيق Metropolitan Museum of Art، حيث عملت على بناء واجهاته وتنظيم مكوناته وربطها بواجهات API لعرض الأعمال الفنية وتفاصيلها.",
        "هل عند منار خبرة في ربط التطبيقات بواجهات API؟":
          "نعم، استخدمت منار REST APIs في مشاريعها، ومنها تطبيق المتحف خلال تدريبها في الخطوط السعودية، لربط التطبيق ببيانات الأعمال الفنية وعرضها للمستخدمين.",
        "كيف تجمع منار بين الذكاء الاصطناعي وتطوير البرمجيات؟":
          "تجربة منار تجمع بين بناء نماذج الذكاء الاصطناعي وتطوير التطبيقات التي يمكن أن تستفيد منها. فهي لا تركز على النموذج وحده، بل تهتم أيضًا بكيفية دمجه مع بقية أجزاء النظام وتقديمه للمستخدم بشكل عملي.",
        "إيش المجالات اللي تطمح منار تتعمق فيها أكثر؟":
          "تهتم منار بتطوير خبرتها في الذكاء الاصطناعي، خصوصًا النماذج اللغوية ومعالجة اللغات الطبيعية، إلى جانب الاستمرار في تطوير مهاراتها في هندسة البرمجيات وبناء التطبيقات.",
        "كيف ممكن تستفيد من خبراتها في مشاريع مختلفة؟":
          "تنوع خبرات منار يساعدها على المشاركة في مراحل مختلفة من المشروع، من فهم المشكلة والعمل على النماذج الذكية إلى تطوير التطبيقات وربط مكوناتها واختبارها. وهذا يمنحها قدرة على التعاون مع فرق تعمل في أكثر من تخصص تقني.",
        "إيش أكثر لغات البرمجة اللي استخدمتها منار في مشاريعها؟":
          "استخدمت منار Python في مشاريع الذكاء الاصطناعي وتحليل البيانات، وJavaScript وTypeScript في تطوير الويب، بالإضافة إلى Java وDart وSQL وPHP في مشاريع برمجية مختلفة.",
        "إيش الأدوات اللي تستخدمها في تطوير نماذج الذكاء الاصطناعي؟":
          "استخدمت منار أدوات مثل PyTorch وTensorFlow وKeras وScikit-learn لتطوير النماذج وتجربتها وتقييمها، بالإضافة إلى OpenCV للتعامل مع الصور وHugging Face في مشاريع النماذج اللغوية.",
        "إيش التقنيات اللي استخدمتها في تطوير تطبيقات الويب والجوال؟":
          "استخدمت منار Angular وIonic وTypeScript وJavaScript وHTML وCSS وSCSS في تطوير الويب وتطبيقات الجوال، بالإضافة إلى Flutter وDart لتطوير تطبيقات الجوال. كما استخدمت Firebase وREST APIs لربط التطبيقات بالخدمات والبيانات.",
      },
    },
  };

  const STOP = new Set([
    "the", "a", "an", "and", "or", "of", "to", "in", "on", "for", "with", "her",
    "she", "is", "was", "are", "be", "me", "about", "what", "who", "how", "tell",
    "please", "does", "did", "from", "that", "this", "you", "your", "can", "could",
    "would", "into", "through", "using",
    "في", "من", "على", "عن", "ما", "هل", "لي", "هي", "أنا", "مع", "إلى", "كيف",
    "ماذا", "لماذا", "أين", "متى",
  ]);

  const ALIASES = {
    khotaa: ["khotaa", "khotah", "khota", "خطى", "خُطى", "خطي", "diabetic", "insole", "ulcer", "efficientnet", "shield", "بطانة", "قدم", "سكري"],
    manar: ["manar", "منار", "alharbi", "الحربي"],
    yolo: ["yolo", "hajj", "حج", "crowd", "crowdvision", "fall", "سقوط", "emergency"],
    skin: ["skin", "lesion", "جلد", "آفات"],
    metro: ["metropolitan", "museum", "متروبوليتان", "متحف", "metroplotina"],
    shipsmart: ["shipsmart", "shipment", "tracking", "شحن"],
    anura: ["anura", "أنورا", "assistant"],
    portfolio: [
      "portfolio", "بورتفوليو", "معرض", "website", "موقع", "built", "بناء",
      "stack", "تقنيات", "cloudflare", "workers", "wrangler", "html5", "css3",
      "ongoing", "تحسين", "تطوير",
    ],
  };

  const TECH_TERMS = [
    "efficientnetv2-s", "efficientnet", "macro f1", "auc-roc", "firebase",
    "flutter", "angular", "ionic", "yolov8", "yolov26", "resnet50", "segformer",
    "computer vision", "deep learning", "machine learning", "rag", "hyperparameter",
  ];

  let knowledge = { chunks: [], privacy: {} };
  let sourcesManifest = { documents: [], pending: [] };
  let knowledgeReady = Promise.resolve();
  let history = [];
  let lastTopic = "";
  let lang = "en";
  let reduced = false;
  let greetingPlayed = false;
  let greetingTimers = [];
  let suggestIntroPlayed = false; // intro once per page session (survives soft dismiss)
  let suggestIntroTimers = [];
  let suggestCloseTimer = null;
  let suggestionsPaused = false; // disable suggestion picks while a reply is loading
  let lastSuggestionTopicIndex = null; // index into mode suggestions[] for follow-ups
  const askedSuggestionKeys = new Set();
  let sessionUserMessages = 0;
  let sessionAssistantReplies = 0;
  let feedbackOfferedThisSession = false;
  let feedbackOpen = false;
  let feedbackSubmitting = false;
  let feedbackSelectedRating = 0;
  let feedbackThanksTimer = null;
  let savedMessagesScrollTop = null; // restore transcript scroll after soft dismiss
  let outsideCloseBound = false;
  let els = {};

  /** Professional Q&A pack (no UI mode) — curated career answers + suggestion keys */
  function professionalPack(replyLang) {
    const pack = (typeof window !== "undefined" && window.ANURA_RECRUITER) || {};
    return pack[replyLang === "ar" ? "ar" : "en"] || pack.en || {};
  }

  function basePath() {
    const match = location.pathname.match(/^(.*?\/Manar-Alharbi-Portfolio)(?:\/|$)/);
    return match ? `${match[1]}/` : "";
  }

  function asset(path) {
    return `${basePath()}${path}`;
  }

  function detectLang(text) {
    if (!text) return lang;
    const ar = (text.match(/[\u0600-\u06FF]/g) || []).length;
    const latin = (text.match(/[A-Za-z]/g) || []).length;
    if (ar > latin) return "ar";
    if (latin > ar) return "en";
    return lang;
  }

  function setLang(next) {
    lang = next === "ar" ? "ar" : "en";
    try { localStorage.setItem(STORAGE_LANG, lang); } catch (_) {}
    const root = els.root;
    if (!root) return;
    root.dataset.lang = lang;
    root.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    if (els.panel) els.panel.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    applyCopy();
  }

  function applyCopy() {
    const c = COPY[lang];
    if (els.name) els.name.textContent = c.name;
    if (els.title) {
      const title = c.title || "";
      els.title.textContent = title;
      els.title.hidden = !title;
      els.title.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
      els.title.setAttribute("lang", lang);
    }
    if (els.fabTitle) els.fabTitle.textContent = c.cta;
    if (els.fabSubtitle) els.fabSubtitle.textContent = c.fabSubtitle;
    if (els.input) {
      els.input.placeholder = c.placeholder;
      els.input.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
      els.input.setAttribute("lang", lang);
    }
    if (els.send) els.send.setAttribute("aria-label", c.send);
    if (els.close) els.close.setAttribute("aria-label", c.close);
    if (els.suggestLabel) els.suggestLabel.textContent = c.suggest;
    if (els.suggestFab) {
      const open = els.suggestDock && els.suggestDock.classList.contains("is-open");
      els.suggestFab.setAttribute("aria-label", open ? c.suggestClose : c.suggestOpen);
      els.suggestFab.setAttribute("title", c.suggest);
      els.suggestFab.setAttribute("aria-expanded", open ? "true" : "false");
    }
    if (els.fab) {
      els.fab.setAttribute("aria-label", c.open);
      els.fab.setAttribute("title", c.cta);
    }
    if (els.langBtn) {
      els.langBtn.textContent = c.langSwitch;
      els.langBtn.setAttribute(
        "aria-label",
        lang === "en" ? "Switch to Arabic" : "التبديل إلى الإنجليزية"
      );
      els.langBtn.setAttribute("aria-pressed", lang === "ar" ? "true" : "false");
      els.langBtn.title = els.langBtn.getAttribute("aria-label");
    }
    if (els.disclaimer) {
      els.disclaimer.textContent = c.disclaimer || "";
      els.disclaimer.hidden = !c.disclaimer;
      els.disclaimer.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
      els.disclaimer.setAttribute("lang", lang);
    }
    applyFeedbackCopy();
    refreshSuggestionVisibility();
  }

  function applyFeedbackCopy() {
    const c = COPY[lang] || COPY.en;
    if (!els.feedback) return;
    els.feedback.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    els.feedback.setAttribute("lang", lang);
    if (els.feedbackTitle) els.feedbackTitle.textContent = c.feedbackTitle || "";
    if (els.feedbackCommentToggle) els.feedbackCommentToggle.textContent = c.feedbackCommentToggle || "";
    if (els.feedbackComment) {
      els.feedbackComment.placeholder = c.feedbackCommentPlaceholder || "";
      els.feedbackComment.setAttribute("aria-label", c.feedbackCommentToggle || "");
      els.feedbackComment.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
      els.feedbackComment.setAttribute("lang", lang);
    }
    if (els.feedbackSubmit) els.feedbackSubmit.textContent = c.feedbackSubmit || "";
    if (els.feedbackSkip) els.feedbackSkip.textContent = c.feedbackSkip || "";
    if (els.feedbackStars) {
      els.feedbackStars.querySelectorAll(".anura-feedback-star").forEach((btn) => {
        const n = Number(btn.dataset.rating) || 0;
        btn.setAttribute("aria-label", `${c.feedbackRatingLabel || "Rating"}: ${n}`);
      });
    }
    lockFabLabelLayout();
  }





  function isWelcomeText(text) {
    const t = String(text || "").trim();
    return t === COPY.en.welcome || t === COPY.ar.welcome || t === COPY.en.greeting || t === COPY.ar.greeting;
  }

  function syncConversationLanguage() {
    const hasUser = history.some((m) => m.role === "user");
    if (!hasUser) {
      history = [];
      showWelcome();
      return;
    }

    // Keep prior Q&A, but refresh chrome + any welcome/greeting bubbles into the active language
    els.messages.querySelectorAll(".anura-bubble.is-bot").forEach((bubble) => {
      if (bubble.dataset.kind === "welcome" || isWelcomeText(bubble.textContent)) {
        bubble.dataset.kind = "welcome";
        bubble.textContent = COPY[lang].welcome;
        bubble.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
      }
    });
    refreshSuggestionVisibility();
  }

  function toggleLang(event) {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    setLang(lang === "en" ? "ar" : "en");
    syncConversationLanguage();
  }

  // Frame map (1–9) shared by front + left-facing profile orb views.
  // Light/dark atmosphere adapts via CSS glow/shadow only — never recolor the character.
  const FRAMES = {
    idle: 1,
    idleAlt: 7,
    blink: [1, 2, 3, 5, 6, 7],
    blinkDelays: [70, 65, 75, 80, 70],
    thinkClose: [1, 2, 3, 5],
    thinkCloseDelays: [70, 80, 90],
    thinkOpen: [5, 6, 7],
    thinkOpenDelays: [90, 100],
    closedHappy: 4,
    peaceful: 5,
    attention: 8,
    happy: 9,
    greet: [8, 9],
    greetDelays: [160, 380],
  };

  const ORB_VIEWS = ["profile", "front"];
  const ORB_ASSET_VER = "orb6-front";

  let currentFrame = 1;
  let animToken = 0;
  let blinkTimer = null;
  let sequenceTimer = null;
  let faceSeqActive = false;
  let faceSeqKind = null; // "blink" | "greet" | "think" | "expr"
  let framesPreloaded = false;
  let hoverResetTimer = null;
  let pulseResetTimer = null;

  function framePath(view, n) {
    const orient = view === "front" ? "front" : "profile";
    const num = String(Math.max(1, Math.min(9, n | 0))).padStart(2, "0");
    return asset(`assets/anura/orb/${orient}/frame-${num}.png?v=${ORB_ASSET_VER}`);
  }

  function preloadFrames() {
    if (framesPreloaded) return;
    framesPreloaded = true;
    ORB_VIEWS.forEach((view) => {
      for (let i = 1; i <= 9; i += 1) {
        const img = new Image();
        img.decoding = "async";
        img.src = framePath(view, i);
      }
    });
  }

  function characterHTML(extraClass) {
    const profileSrc = framePath("profile", FRAMES.idle);
    const frontSrc = framePath("front", FRAMES.idle);
    // Layer contract (never share one transform across jobs):
    //   .anura-bob     → CSS float only
    //   .anura-track   → JS cursor tilt / shift (CSS vars)
    //   .anura-express → mood / click animations
    //   .anura-eyes    → full ivory oval pair that translates as a unit (no pupils)
    //   .anura-lit     → FAB-only glass lighting (CSS vars; no face paint)
    // Masks cover baked sprite eyes so only the moving luminous ovals show on FAB.
    // decoding=sync avoids blank frames while blinking (async decode flickered eyes).
    return `
      <span class="anura-character ${extraClass || "is-idle"}" data-state="idle" data-frame="${FRAMES.idle}">
        <span class="anura-glow" aria-hidden="true"></span>
        <span class="anura-sparkle" aria-hidden="true"></span>
        <span class="anura-bob">
          <span class="anura-track">
            <span class="anura-express">
              <span class="anura-orient anura-orient--profile" aria-hidden="true">
                <img class="anura-sprite" data-orient="profile" src="${profileSrc}" alt="" width="96" height="96" draggable="false" decoding="sync" />
              </span>
              <span class="anura-orient anura-orient--front" aria-hidden="true">
                <img class="anura-sprite" data-orient="front" src="${frontSrc}" alt="" width="96" height="96" draggable="false" decoding="sync" />
              </span>
              <span class="anura-lit" aria-hidden="true">
                <span class="anura-lit-gloss"></span>
                <span class="anura-lit-bloom"></span>
                <span class="anura-lit-rim"></span>
              </span>
              <span class="anura-eyes" aria-hidden="true">
                <span class="anura-eye-mask anura-eye-mask--left"></span>
                <span class="anura-eye-mask anura-eye-mask--right"></span>
                <span class="anura-eye-pair">
                  <span class="anura-eye anura-eye--left"></span>
                  <span class="anura-eye anura-eye--right"></span>
                </span>
              </span>
            </span>
          </span>
        </span>
      </span>`;
  }

  function syncThemeSprites() {
    const theme = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
    if (els.root) els.root.dataset.theme = theme;
  }

  function bindThemeWatcher() {
    syncThemeSprites();
    const obs = new MutationObserver(() => syncThemeSprites());
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    window.addEventListener("storage", (e) => {
      if (e.key === "theme") syncThemeSprites();
    });
  }

  function cancelFaceAnim() {
    animToken += 1;
    faceSeqActive = false;
    faceSeqKind = null;
    if (sequenceTimer) {
      window.clearTimeout(sequenceTimer);
      sequenceTimer = null;
    }
  }

  function clearBlinkSchedule() {
    if (blinkTimer) {
      window.clearTimeout(blinkTimer);
      blinkTimer = null;
    }
  }

  function clearHoverTimers() {
    if (hoverResetTimer) {
      window.clearTimeout(hoverResetTimer);
      hoverResetTimer = null;
    }
    if (pulseResetTimer) {
      window.clearTimeout(pulseResetTimer);
      pulseResetTimer = null;
    }
  }

  function setFaceFrame(n) {
    currentFrame = Math.max(1, Math.min(9, n | 0));
    if (!els.root) return;
    const profileSrc = framePath("profile", currentFrame);
    const frontSrc = framePath("front", currentFrame);
    els.root.querySelectorAll(".anura-character").forEach((node) => {
      node.dataset.frame = String(currentFrame);
      const profile = node.querySelector('.anura-sprite[data-orient="profile"]');
      const front = node.querySelector('.anura-sprite[data-orient="front"]');
      // Only touch the active orientation's src when possible; keep the hidden twin in sync
      // without forcing a second decode flash on the visible layer.
      if (profile && profile.getAttribute("src") !== profileSrc) profile.src = profileSrc;
      if (front && front.getAttribute("src") !== frontSrc) front.src = frontSrc;
    });
  }

  function playFaceSequence(frames, delays, onDone, kind) {
    cancelFaceAnim();
    const token = animToken;
    faceSeqActive = true;
    faceSeqKind = kind || "expr";
    let i = 0;
    const step = () => {
      if (token !== animToken) return;
      setFaceFrame(frames[i]);
      i += 1;
      if (i < frames.length) {
        sequenceTimer = window.setTimeout(step, delays[i - 1] || 70);
      } else {
        faceSeqActive = false;
        faceSeqKind = null;
        if (typeof onDone === "function") onDone();
      }
    };
    step();
  }

  function scheduleBlink() {
    clearBlinkSchedule();
    if (reduced || !els.root) return;
    const wait = 3400 + Math.floor(Math.random() * 4200);
    blinkTimer = window.setTimeout(() => {
      if (!els.root || document.hidden) {
        scheduleBlink();
        return;
      }
      const state = els.root.querySelector(".anura-character")?.dataset.state;
      // Blink only while calmly idle — never during hover/expression (avoids eye snap)
      if (state !== "idle" || faceSeqActive) {
        scheduleBlink();
        return;
      }
      playFaceSequence(FRAMES.blink, FRAMES.blinkDelays, () => {
        const after = els.root?.querySelector(".anura-character")?.dataset.state || "idle";
        if (after === "idle") {
          setFaceFrame(FRAMES.idle);
          scheduleBlink();
        } else if (after === "hover") {
          setFaceFrame(FRAMES.attention);
        } else {
          applyStateFace(after);
        }
      }, "blink");
    }, wait);
  }

  function applyStateFace(state) {
    if (reduced) {
      cancelFaceAnim();
      clearBlinkSchedule();
      if (state === "sleeping") setFaceFrame(FRAMES.peaceful);
      else if (state === "thinking") setFaceFrame(FRAMES.idle);
      else if (state === "happy" || state === "excited" || state === "greeting") setFaceFrame(FRAMES.happy);
      else if (state === "hover") setFaceFrame(FRAMES.attention);
      else setFaceFrame(FRAMES.idle);
      return;
    }

    if (state === "idle") {
      // Don't yank mid-blink back to frame 1 — finish sequence, then resume schedule
      if (faceSeqKind === "blink") {
        clearBlinkSchedule();
        return;
      }
      cancelFaceAnim();
      setFaceFrame(FRAMES.idle);
      scheduleBlink();
      return;
    }

    clearBlinkSchedule();

    if (state === "greeting") {
      playFaceSequence(FRAMES.greet, FRAMES.greetDelays, () => {
        /* held on happy frame until state changes */
      }, "greet");
      return;
    }

    if (state === "hover") {
      // Let an in-flight blink finish so eyes don't jump from half-closed → attention
      if (faceSeqKind === "blink") return;
      cancelFaceAnim();
      setFaceFrame(FRAMES.attention);
      return;
    }

    if (state === "happy" || state === "excited") {
      cancelFaceAnim();
      setFaceFrame(FRAMES.happy);
      return;
    }

    if (state === "sleeping") {
      cancelFaceAnim();
      setFaceFrame(FRAMES.peaceful);
      return;
    }

    // Thinking: close both eyes briefly, hold, then reopen while still thinking.
    if (state === "thinking") {
      playFaceSequence(FRAMES.thinkClose, FRAMES.thinkCloseDelays, () => {
        const token = animToken;
        faceSeqActive = true;
        faceSeqKind = "think";
        sequenceTimer = window.setTimeout(() => {
          if (token !== animToken) return;
          const current = els.root?.querySelector(".anura-character")?.dataset.state;
          if (current !== "thinking") {
            faceSeqActive = false;
            faceSeqKind = null;
            return;
          }
          playFaceSequence(FRAMES.thinkOpen, FRAMES.thinkOpenDelays, () => {
            if (els.root?.querySelector(".anura-character")?.dataset.state === "thinking") {
              setFaceFrame(FRAMES.idle);
            }
          }, "think");
        }, 520);
      }, "think");
      return;
    }

    // Responding / listening: eyes open and attentive, body pulse via CSS.
    if (state === "responding") {
      cancelFaceAnim();
      setFaceFrame(FRAMES.attention);
      return;
    }

    cancelFaceAnim();
    setFaceFrame(FRAMES.idle);
  }

  /* ── Unified cursor / touch tracking + FAB glass lighting (float + blink independent) ── */
  const TRACK = {
    maxTx: 8,
    maxTy: 7,
    maxRx: 11,
    maxRy: 15,
    maxGx: 1.2,
    maxGy: 1.0,
    // Whole-eye pair travel (px) — both ovals translate together
    maxEx: 7.5,
    maxEyUp: 3.8,
    maxEyDown: 5.4,
    eyeFloor: 0.35,
    radius: 360,
    lerp: 0.09,
    eyeLerp: 0.13,
    touchNudge: 0.55,
    // Ambient glass light (top-left gloss) when idle — not zero
    ambientLx: 34,
    ambientLy: 26,
    ambientLi: 0.38,
    ambientWarm: 0.45,
  };

  const TRACK_KEYS = ["tx", "ty", "rx", "ry", "gx", "gy", "ex", "ey", "lx", "ly", "li", "warm"];
  const EYE_KEYS = { ex: true, ey: true };

  let trackRaf = 0;
  let trackBound = false;
  let trackFinePointer = false;
  let trackPointerX = 0;
  let trackPointerY = 0;
  let trackPointerActive = false;
  let trackTouchUntil = 0;
  let trackCur = {
    tx: 0, ty: 0, rx: 0, ry: 0,
    gx: 0, gy: 0,
    ex: 0, ey: 0,
    lx: TRACK.ambientLx, ly: TRACK.ambientLy,
    li: TRACK.ambientLi, warm: TRACK.ambientWarm,
  };
  let trackTarget = {
    tx: 0, ty: 0, rx: 0, ry: 0,
    gx: 0, gy: 0,
    ex: 0, ey: 0,
    lx: TRACK.ambientLx, ly: TRACK.ambientLy,
    li: TRACK.ambientLi, warm: TRACK.ambientWarm,
  };

  function prefersFinePointer() {
    try {
      return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    } catch (_) {
      return !("ontouchstart" in window);
    }
  }

  function getTrackAnchorEl() {
    if (!els.root) return null;
    if (els.root.classList.contains("is-open")) {
      return els.headerAvatar?.querySelector(".anura-character") || els.headerAvatar || null;
    }
    if (!els.root.classList.contains("is-hero-visible")) return null;
    return els.fab?.querySelector(".anura-character") || els.fab || null;
  }

  function trackingAllowed() {
    if (reduced || !els.root || document.hidden) return false;
    if (els.root.classList.contains("is-greeting")) return false;
    const state = els.root.querySelector(".anura-character")?.dataset.state;
    if (state === "sleeping") return false;
    return !!getTrackAnchorEl();
  }

  function resetTrackTargets() {
    trackTarget.tx = 0;
    trackTarget.ty = 0;
    trackTarget.rx = 0;
    trackTarget.ry = 0;
    trackTarget.gx = 0;
    trackTarget.gy = 0;
    trackTarget.ex = 0;
    trackTarget.ey = 0;
    trackTarget.lx = TRACK.ambientLx;
    trackTarget.ly = TRACK.ambientLy;
    trackTarget.li = TRACK.ambientLi;
    trackTarget.warm = TRACK.ambientWarm;
  }

  function snapTrackNeutral() {
    resetTrackTargets();
    trackCur.tx = 0;
    trackCur.ty = 0;
    trackCur.rx = 0;
    trackCur.ry = 0;
    trackCur.gx = 0;
    trackCur.gy = 0;
    trackCur.ex = 0;
    trackCur.ey = 0;
    trackCur.lx = TRACK.ambientLx;
    trackCur.ly = TRACK.ambientLy;
    trackCur.li = TRACK.ambientLi;
    trackCur.warm = TRACK.ambientWarm;
    applyTrackCss();
  }

  function applyTrackCss() {
    if (!els.root) return;
    const r = els.root.style;
    r.setProperty("--anura-tx", trackCur.tx.toFixed(3));
    r.setProperty("--anura-ty", trackCur.ty.toFixed(3));
    r.setProperty("--anura-rx", trackCur.rx.toFixed(3));
    r.setProperty("--anura-ry", trackCur.ry.toFixed(3));
    r.setProperty("--anura-gx", trackCur.gx.toFixed(3));
    r.setProperty("--anura-gy", trackCur.gy.toFixed(3));
    r.setProperty("--anura-ex", trackCur.ex.toFixed(3));
    r.setProperty("--anura-ey", trackCur.ey.toFixed(3));
    r.setProperty("--anura-lx", trackCur.lx.toFixed(2));
    r.setProperty("--anura-ly", trackCur.ly.toFixed(2));
    r.setProperty("--anura-li", trackCur.li.toFixed(3));
    r.setProperty("--anura-warm", trackCur.warm.toFixed(3));
  }

  function computeTrackFromPoint(clientX, clientY, strengthScale) {
    const anchor = getTrackAnchorEl();
    if (!anchor) {
      resetTrackTargets();
      return;
    }
    const rect = anchor.getBoundingClientRect();
    if (!rect.width || !rect.height) {
      resetTrackTargets();
      return;
    }
    const cx = rect.left + rect.width * 0.5;
    const cy = rect.top + rect.height * 0.48;
    const dx = clientX - cx;
    const dy = clientY - cy;
    const dist = Math.hypot(dx, dy);
    const falloff = Math.max(0, 1 - dist / TRACK.radius);
    const strength = falloff * falloff * (strengthScale == null ? 1 : strengthScale);
    if (strength < 0.004) {
      resetTrackTargets();
      return;
    }
    const nx = Math.max(-1, Math.min(1, dx / (rect.width * 1.35)));
    const ny = Math.max(-1, Math.min(1, dy / (rect.height * 1.35)));
    // Subtle positional lean + 3D head turn (no scaleX flip / squash)
    trackTarget.tx = nx * TRACK.maxTx * strength;
    trackTarget.ty = ny * TRACK.maxTy * strength;
    trackTarget.rx = -ny * TRACK.maxRx * strength;
    trackTarget.ry = nx * TRACK.maxRy * strength;
    // Tiny sprite parallax only (baked eyes masked on FAB; eye-pair does the gaze)
    trackTarget.gx = nx * TRACK.maxGx * strength;
    trackTarget.gy = ny * TRACK.maxGy * strength;
    // Whole-eye pair: both ovals share the same offset toward the cursor
    const eyeAmp = TRACK.eyeFloor + (1 - TRACK.eyeFloor) * strength;
    trackTarget.ex = nx * TRACK.maxEx * eyeAmp;
    const maxEy = ny < 0 ? TRACK.maxEyUp : TRACK.maxEyDown;
    trackTarget.ey = ny * maxEy * eyeAmp;
    // Glass lighting: gloss + wine/champagne bloom follow cursor
    trackTarget.lx = TRACK.ambientLx + nx * 30 * strength;
    trackTarget.ly = TRACK.ambientLy + ny * 26 * strength;
    trackTarget.li = TRACK.ambientLi + strength * 0.42;
    trackTarget.warm =
      TRACK.ambientWarm +
      Math.max(0, -nx) * 0.22 * strength +
      Math.max(0, ny) * 0.18 * strength;
  }

  function updateTrackTargets() {
    if (!trackingAllowed()) {
      resetTrackTargets();
      return;
    }
    if (trackFinePointer && trackPointerActive) {
      computeTrackFromPoint(trackPointerX, trackPointerY, 1);
      return;
    }
    if (!trackFinePointer && performance.now() < trackTouchUntil) {
      computeTrackFromPoint(trackPointerX, trackPointerY, TRACK.touchNudge);
      return;
    }
    resetTrackTargets();
  }

  function lerpTrack(a, b, t) {
    return a + (b - a) * t;
  }

  function trackNearlySettled() {
    for (let i = 0; i < TRACK_KEYS.length; i += 1) {
      const k = TRACK_KEYS[i];
      const ambient = k === "lx" || k === "ly" || k === "li" || k === "warm";
      const base = ambient ? trackTarget[k] : 0;
      if (Math.abs(trackCur[k] - trackTarget[k]) > 0.025 || Math.abs(trackCur[k] - base) > 0.025) {
        return false;
      }
    }
    return true;
  }

  function tickTrack() {
    trackRaf = 0;
    updateTrackTargets();
    const t = TRACK.lerp;
    const te = TRACK.eyeLerp;
    for (let i = 0; i < TRACK_KEYS.length; i += 1) {
      const k = TRACK_KEYS[i];
      trackCur[k] = lerpTrack(trackCur[k], trackTarget[k], EYE_KEYS[k] ? te : t);
    }
    applyTrackCss();

    const needsMore =
      trackingAllowed() &&
      (trackPointerActive ||
        performance.now() < trackTouchUntil ||
        !trackNearlySettled());
    if (needsMore) {
      trackRaf = window.requestAnimationFrame(tickTrack);
    } else {
      snapTrackNeutral();
    }
  }

  function ensureTrackLoop() {
    if (reduced || trackRaf) return;
    trackRaf = window.requestAnimationFrame(tickTrack);
  }

  function onTrackPointerMove(e) {
    if (!trackFinePointer || e.pointerType === "touch") return;
    trackPointerX = e.clientX;
    trackPointerY = e.clientY;
    trackPointerActive = true;
    ensureTrackLoop();
  }

  function onTrackPointerLeave() {
    trackPointerActive = false;
    ensureTrackLoop();
  }

  function onTrackTouch(e) {
    if (trackFinePointer || reduced) return;
    const t = e.changedTouches && e.changedTouches[0];
    if (!t) return;
    const anchor = getTrackAnchorEl();
    if (!anchor) return;
    const rect = anchor.getBoundingClientRect();
    const cx = rect.left + rect.width * 0.5;
    const cy = rect.top + rect.height * 0.5;
    // Only react near the mascot so page scrolls/taps elsewhere stay unrelated
    if (Math.hypot(t.clientX - cx, t.clientY - cy) > TRACK.radius * 0.7) return;
    // Never steal FAB / control taps — passive listener, coordinates only
    trackPointerX = t.clientX;
    trackPointerY = t.clientY;
    trackTouchUntil = performance.now() + 900;
    ensureTrackLoop();
  }

  function onTrackVisibility() {
    if (document.hidden) {
      trackPointerActive = false;
      resetTrackTargets();
      ensureTrackLoop();
    }
  }

  function unbindCursorTracking() {
    if (!trackBound) return;
    trackBound = false;
    window.removeEventListener("pointermove", onTrackPointerMove);
    document.removeEventListener("pointerleave", onTrackPointerLeave);
    document.removeEventListener("visibilitychange", onTrackVisibility);
    window.removeEventListener("touchstart", onTrackTouch);
    window.removeEventListener("pagehide", unbindCursorTracking);
    if (trackRaf) {
      window.cancelAnimationFrame(trackRaf);
      trackRaf = 0;
    }
    snapTrackNeutral();
  }

  function bindCursorTracking() {
    if (trackBound || reduced) return;
    trackBound = true;
    trackFinePointer = prefersFinePointer();
    window.addEventListener("pointermove", onTrackPointerMove, { passive: true });
    document.addEventListener("pointerleave", onTrackPointerLeave);
    document.addEventListener("visibilitychange", onTrackVisibility);
    // Capture-free, passive: does not block FAB click / chat controls
    window.addEventListener("touchstart", onTrackTouch, { passive: true });
    window.addEventListener("pagehide", unbindCursorTracking);
  }

  function mount() {
    const root = document.createElement("div");
    root.id = "anura-root";
    root.className = "anura-root";
    root.dataset.lang = lang;
    root.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    // Seed visibility from route + geometry before first paint — never flash on non-hero URLs.
    const heroEl = document.getElementById("hero");
    if (shouldShowFab(heroEl)) root.classList.add("is-hero-visible");
    root.classList.add("is-hero-ready");
    root.innerHTML = `
      <button class="anura-fab" type="button" id="anuraFab" aria-expanded="false">
        <span class="anura-fab-figure">
          ${characterHTML("is-idle")}
        </span>
        <span class="anura-fab-label">
          <span class="anura-fab-label-title" id="anuraFabTitle"></span>
          <span class="anura-fab-subtitle" id="anuraFabSubtitle"></span>
        </span>
      </button>
      <section class="anura-panel" id="anuraPanel" role="dialog" aria-modal="true" aria-labelledby="anuraName" hidden>
        <header class="anura-header">
          <div class="anura-header-avatar">${characterHTML("is-idle")}</div>
          <div class="anura-header-text">
            <span class="anura-name" id="anuraName"></span>
            <span class="anura-title" id="anuraTitle"></span>
          </div>
          <div class="anura-header-actions">
            <button type="button" class="anura-lang" id="anuraLang" aria-pressed="false"></button>
            <button type="button" class="anura-close" id="anuraClose">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
            </button>
          </div>
        </header>
        <div class="anura-stage" id="anuraStage">${characterHTML("is-idle")}</div>
        <div class="anura-messages" id="anuraMessages" role="log" aria-live="polite"></div>
        <div class="anura-suggest-dock" id="anuraSuggestDock">
          <div class="anura-suggest-pop" id="anuraSuggestPop" role="group" hidden></div>
          <div class="anura-dock-actions">
            <button type="button" class="anura-suggest-fab" id="anuraSuggestFab" aria-expanded="false" aria-controls="anuraSuggestPop">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/></svg>
              <span id="anuraSuggestLabel"></span>
            </button>
          </div>
        </div>
        <form class="anura-composer" id="anuraForm">
          <input class="anura-input" id="anuraInput" type="text" autocomplete="off" maxlength="800" />
          <button class="anura-send" id="anuraSend" type="submit">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>
          </button>
        </form>
        <p class="anura-disclaimer" id="anuraDisclaimer" role="note"></p>
        <div class="anura-feedback" id="anuraFeedback" hidden>
          <div class="anura-feedback-card" role="dialog" aria-modal="true" aria-labelledby="anuraFeedbackTitle">
            <p class="anura-feedback-title" id="anuraFeedbackTitle"></p>
            <div class="anura-feedback-stars" id="anuraFeedbackStars" role="radiogroup" aria-labelledby="anuraFeedbackTitle"></div>
            <button type="button" class="anura-feedback-comment-toggle" id="anuraFeedbackCommentToggle" aria-expanded="false"></button>
            <div class="anura-feedback-comment-wrap" id="anuraFeedbackCommentWrap" hidden>
              <textarea class="anura-feedback-comment" id="anuraFeedbackComment" rows="3" maxlength="1000"></textarea>
            </div>
            <p class="anura-feedback-status" id="anuraFeedbackStatus" role="status" aria-live="polite" hidden></p>
            <div class="anura-feedback-actions">
              <button type="button" class="anura-feedback-submit" id="anuraFeedbackSubmit" disabled></button>
              <button type="button" class="anura-feedback-skip" id="anuraFeedbackSkip"></button>
            </div>
          </div>
        </div>
      </section>
    `;
    document.body.appendChild(root);

    els = {
      root,
      fab: document.getElementById("anuraFab"),
      fabTitle: document.getElementById("anuraFabTitle"),
      fabSubtitle: document.getElementById("anuraFabSubtitle"),
      panel: document.getElementById("anuraPanel"),
      name: document.getElementById("anuraName"),
      title: document.getElementById("anuraTitle"),
      langBtn: document.getElementById("anuraLang"),
      close: document.getElementById("anuraClose"),
      headerAvatar: root.querySelector(".anura-header-avatar"),
      stage: document.getElementById("anuraStage"),
      messages: document.getElementById("anuraMessages"),
      suggestDock: document.getElementById("anuraSuggestDock"),
      suggestPop: document.getElementById("anuraSuggestPop"),
      suggestFab: document.getElementById("anuraSuggestFab"),
      suggestLabel: document.getElementById("anuraSuggestLabel"),
      suggestions: null,
      form: document.getElementById("anuraForm"),
      input: document.getElementById("anuraInput"),
      send: document.getElementById("anuraSend"),
      disclaimer: document.getElementById("anuraDisclaimer"),
      feedback: document.getElementById("anuraFeedback"),
      feedbackTitle: document.getElementById("anuraFeedbackTitle"),
      feedbackStars: document.getElementById("anuraFeedbackStars"),
      feedbackCommentToggle: document.getElementById("anuraFeedbackCommentToggle"),
      feedbackCommentWrap: document.getElementById("anuraFeedbackCommentWrap"),
      feedbackComment: document.getElementById("anuraFeedbackComment"),
      feedbackStatus: document.getElementById("anuraFeedbackStatus"),
      feedbackSubmit: document.getElementById("anuraFeedbackSubmit"),
      feedbackSkip: document.getElementById("anuraFeedbackSkip"),
    };

    applyCopy();
    bind();
    bindHeroVisibility();
    bindThemeWatcher();
    preloadFrames();
    setFaceFrame(FRAMES.idle);
    if (!reduced) scheduleBlink();
    bindCursorTracking();
    lockFabLabelLayout();
    if (els.root.classList.contains("is-hero-visible")) scheduleFabLabelDismiss(2000);
  }

  let heroObserver = null;
  let fabA11yTimer = null;
  let fabLabelDismissTimer = null;
  let fabLabelDismissed = false;
  let fabLabelInteracting = false;
  // Explicit close (X / Escape / feedback) while on Hero: hide FAB until the
  // visitor leaves Hero and returns. Soft dismiss (FAB toggle / outside click)
  // does not set this.
  let fabSuppressedOnHero = false;

  function isProjectDeepLink() {
    // Pretty project paths / query / hash never show the Hero FAB
    if (/\/projects\/[a-z0-9-]+\/?$/i.test(location.pathname || "")) return true;
    try {
      const q = new URLSearchParams(location.search || "");
      if (q.get("project")) return true;
    } catch (_) { /* ignore */ }
    const raw = (location.hash || "").replace(/^#/, "");
    if (!raw) return false;
    const hash = decodeURIComponent(raw).toLowerCase();
    return hash.startsWith("project-");
  }

  function isHeroInView(hero) {
    if (!hero) return false;
    const rect = hero.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight || 0;
    return rect.bottom > vh * 0.12 && rect.top < vh * 0.88;
  }

  function shouldShowFab(hero) {
    // Geometry-first so scroll-back to Hero still works when the site updates
    // the hash via history.replaceState (no hashchange event).
    if (isProjectDeepLink()) return false;
    return isHeroInView(hero);
  }

  function settleFabAnimation() {
    if (!els.fab) return;
    const markSettled = () => els.fab.classList.add("is-settled");
    if (reduced) {
      markSettled();
      return;
    }
    const onEnd = (e) => {
      if (e.animationName && e.animationName !== "anura-cta-enter") return;
      els.fab.removeEventListener("animationend", onEnd);
      markSettled();
    };
    els.fab.addEventListener("animationend", onEnd);
    window.setTimeout(markSettled, 800);
  }

  function clearFabLabelDismissTimer() {
    if (fabLabelDismissTimer) {
      window.clearTimeout(fabLabelDismissTimer);
      fabLabelDismissTimer = null;
    }
  }

  function lockFabLabelLayout() {
    if (!els.fab || fabLabelDismissed) return;
    requestAnimationFrame(() => {
      if (!els.fab || fabLabelDismissed) return;
      els.fab.style.setProperty("--anura-fab-lock-height", `${els.fab.offsetHeight}px`);
    });
  }

  function dismissFabLabel(immediate) {
    if (!els.fab || fabLabelDismissed) return;
    fabLabelDismissed = true;
    fabLabelInteracting = false;
    clearFabLabelDismissTimer();
    els.fab.classList.add("is-label-dismissed");
    if (immediate || reduced) return;
  }

  function scheduleFabLabelDismiss(delayMs) {
    if (!els.fab || fabLabelDismissed || fabLabelInteracting) return;
    if (!els.root.classList.contains("is-hero-visible") || els.root.classList.contains("is-open")) return;
    clearFabLabelDismissTimer();
    fabLabelDismissTimer = window.setTimeout(() => {
      fabLabelDismissTimer = null;
      dismissFabLabel(false);
    }, delayMs == null ? 2000 : delayMs);
  }

  function holdFabLabel() {
    if (fabLabelDismissed) return;
    fabLabelInteracting = true;
    clearFabLabelDismissTimer();
  }

  function releaseFabLabel() {
    if (fabLabelDismissed) return;
    fabLabelInteracting = false;
    scheduleFabLabelDismiss(140);
  }

  function setFabHeroVisible(visible) {
    if (!els.root) return;
    const next = Boolean(visible);
    if (els.root.classList.contains("is-hero-visible") === next) return;
    els.root.classList.toggle("is-hero-visible", next);
    if (next) els.root.classList.add("was-hero-visible");
    if (!els.fab) return;
    if (fabA11yTimer) {
      window.clearTimeout(fabA11yTimer);
      fabA11yTimer = null;
    }
    if (next) {
      els.fab.removeAttribute("aria-hidden");
      els.fab.removeAttribute("tabindex");
      lockFabLabelLayout();
      if (!fabLabelDismissed) scheduleFabLabelDismiss(2000);
    } else {
      clearFabLabelDismissTimer();
      // Keep focusable until fade finishes, then remove from tab order
      fabA11yTimer = window.setTimeout(() => {
        fabA11yTimer = null;
        if (els.root.classList.contains("is-hero-visible")) return;
        els.fab.setAttribute("aria-hidden", "true");
        els.fab.setAttribute("tabindex", "-1");
        if (document.activeElement === els.fab) els.fab.blur();
      }, reduced ? 250 : 520);
      if (document.activeElement === els.fab) els.fab.blur();
    }
  }

  function bindHeroVisibility() {
    if (heroObserver) {
      heroObserver.disconnect();
      heroObserver = null;
    }
    const hero = document.getElementById("hero");
    if (!els.root) return;
    if (!hero) {
      setFabHeroVisible(false);
      settleFabAnimation();
      return;
    }

    // Single sync path: geometry (+ project-route guard). Does not reopen chat —
    // only toggles FAB visibility. setFabHeroVisible no-ops when unchanged
    // (avoids flicker and repeated entrance animations; is-settled is preserved).
    const syncFromRouteAndGeometry = () => {
      const onHero = shouldShowFab(hero);
      if (!onHero) {
        // Leaving Hero clears an explicit close so the next visit can restore
        if (fabSuppressedOnHero) fabSuppressedOnHero = false;
        setFabHeroVisible(false);
        return;
      }
      setFabHeroVisible(!fabSuppressedOnHero);
    };

    syncFromRouteAndGeometry();
    if (!els.root.classList.contains("is-hero-visible") && els.fab) {
      els.fab.setAttribute("aria-hidden", "true");
      els.fab.setAttribute("tabindex", "-1");
    }
    settleFabAnimation();

    window.addEventListener("hashchange", syncFromRouteAndGeometry);
    window.addEventListener("popstate", syncFromRouteAndGeometry);

    // Immediate hide on in-page section jumps; Home/Logo re-show via geometry sync
    const onSectionNavClick = (e) => {
      const link = e.target && e.target.closest && e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = (link.getAttribute("href") || "").trim();
      if (!href || href === "#" || href === "#hero") return;
      if (isProjectDeepLink() || href.startsWith("#project-")) {
        setFabHeroVisible(false);
        return;
      }
      const id = href.slice(1);
      const section = document.getElementById(id);
      if (section && section.id !== "hero") {
        setFabHeroVisible(false);
      }
    };
    document.addEventListener("click", onSectionNavClick, true);

    let scrollSyncRaf = 0;
    const onScrollOrResize = () => {
      if (scrollSyncRaf) return;
      scrollSyncRaf = window.requestAnimationFrame(() => {
        scrollSyncRaf = 0;
        syncFromRouteAndGeometry();
      });
    };
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);

    if (typeof IntersectionObserver === "function") {
      heroObserver = new IntersectionObserver(
        () => {
          syncFromRouteAndGeometry();
        },
        { root: null, threshold: [0, 0.08, 0.2, 0.5, 1], rootMargin: "0px 0px -6% 0px" }
      );
      heroObserver.observe(hero);
    }

    window.addEventListener(
      "pagehide",
      () => {
        if (heroObserver) {
          heroObserver.disconnect();
          heroObserver = null;
        }
        if (fabA11yTimer) {
          window.clearTimeout(fabA11yTimer);
          fabA11yTimer = null;
        }
        if (scrollSyncRaf) {
          window.cancelAnimationFrame(scrollSyncRaf);
          scrollSyncRaf = 0;
        }
        window.removeEventListener("hashchange", syncFromRouteAndGeometry);
        window.removeEventListener("popstate", syncFromRouteAndGeometry);
        window.removeEventListener("scroll", onScrollOrResize);
        window.removeEventListener("resize", onScrollOrResize);
        document.removeEventListener("click", onSectionNavClick, true);
      },
      { once: true }
    );
  }

  let sleepTimer = null;
  let pulseTimer = null;

  function setCharState(state) {
    const next = state || "idle";
    const prev = els.root.querySelector(".anura-character")?.dataset.state;
    if (prev === next && next !== "greeting") {
      // Avoid restarting idle blink cycle on redundant idle sets
      if (next === "idle") {
        if (!blinkTimer && !reduced) scheduleBlink();
        if (!els.root.classList.contains("is-open")) scheduleSleep();
      }
      return;
    }
    els.root.querySelectorAll(".anura-character").forEach((node) => {
      node.classList.remove(
        "is-idle", "is-hover", "is-greeting", "is-thinking",
        "is-responding", "is-happy", "is-excited", "is-sleeping"
      );
      node.classList.add(`is-${next}`);
      node.dataset.state = next;
    });
    applyStateFace(next);
    if (next === "idle" && !els.root.classList.contains("is-open")) {
      scheduleSleep();
    } else if (next !== "sleeping") {
      clearSleep();
    }
    // Ease track pose when sleep / greeting / open state changes
    ensureTrackLoop();
  }

  function clearSleep() {
    if (sleepTimer) {
      window.clearTimeout(sleepTimer);
      sleepTimer = null;
    }
  }

  function scheduleSleep() {
    clearSleep();
    if (reduced) return;
    sleepTimer = window.setTimeout(() => {
      if (!els.root.classList.contains("is-open") && !document.hidden) {
        setCharState("sleeping");
      }
    }, 42000);
  }

  function wakeFromSleep(nextState) {
    const current = els.root.querySelector(".anura-character")?.dataset.state;
    if (current === "sleeping") setCharState(nextState || "idle");
    else if (nextState) setCharState(nextState);
  }

  function isAnuraOutsideTarget(target) {
    if (!target || !(target instanceof Node)) return true;
    // Panel (chat UI, composer, suggestions, feedback) — never treat as outside
    if (els.panel && els.panel.contains(target)) return false;
    // FAB toggles on its own; exclude so outside-close does not race the toggle
    if (els.fab && els.fab.contains(target)) return false;
    // Site chrome: allow theme / language / nav while chat stays open
    if (typeof target.closest === "function") {
      if (target.closest("#themeToggle, .theme-toggle, #langToggle, .lang-toggle, #navbar, #hamburger, .hamburger")) {
        return false;
      }
    }
    return true;
  }

  function onPointerOutsideClose(e) {
    if (!els.root || !els.root.classList.contains("is-open")) return;
    if (!isAnuraOutsideTarget(e.target)) return;
    softCloseChat();
  }

  function bindOutsideClose() {
    if (outsideCloseBound) return;
    outsideCloseBound = true;
    // pointerdown covers mouse + touch; capture so we see the event before stopPropagation
    document.addEventListener("pointerdown", onPointerOutsideClose, true);
  }

  function bind() {
    els.fab.addEventListener("click", () => {
      if (!els.root.classList.contains("is-hero-visible")) return;
      dismissFabLabel(true);
      els.root.classList.remove("is-click");
      // Retrigger soft elastic bounce
      void els.root.offsetWidth;
      els.root.classList.add("is-click");
      window.setTimeout(() => els.root.classList.remove("is-click"), reduced ? 120 : 520);
      if (els.root.classList.contains("is-open")) {
        softCloseChat();
        return;
      }
      openChat();
    });
    els.close.addEventListener("click", requestCloseChat);
    els.langBtn.addEventListener("click", toggleLang);
    bindFeedbackControls();
    if (els.suggestFab) els.suggestFab.addEventListener("click", toggleSuggestPop);
    els.form.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = els.input.value.trim();
      if (text) sendMessage(text);
    });
    // Close ideas pop when tapping the transcript (keeps answers fully readable)
    if (els.messages) {
      els.messages.addEventListener("click", () => {
        if (els.suggestDock && els.suggestDock.classList.contains("is-open")) {
          clearSuggestIntroTimers();
          setSuggestOpen(false);
        }
      });
    }

    els.fab.addEventListener("pointerenter", () => {
      if (reduced || els.root.classList.contains("is-open")) return;
      if (!els.root.classList.contains("is-hero-visible")) return;
      holdFabLabel();
      clearHoverTimers();
      wakeFromSleep("hover");
      hoverResetTimer = window.setTimeout(() => {
        hoverResetTimer = null;
        if (!els.root.classList.contains("is-open") && els.root.classList.contains("is-hero-visible")) {
          setCharState("idle");
        }
      }, 900);
    });

    els.fab.addEventListener("pointerleave", () => {
      if (els.root.classList.contains("is-open")) return;
      releaseFabLabel();
    });

    els.fab.addEventListener("focusin", holdFabLabel);
    els.fab.addEventListener("focusout", () => {
      if (els.root.classList.contains("is-open")) return;
      releaseFabLabel();
    });

    // Occasional lively pulse while closed (skipped while sleeping / reduced motion)
    pulseTimer = window.setInterval(() => {
      if (reduced || els.root.classList.contains("is-open") || document.hidden) return;
      if (!els.root.classList.contains("is-hero-visible")) return;
      const state = els.root.querySelector(".anura-character")?.dataset.state;
      if (state === "sleeping" || state === "hover" || Math.random() > 0.35) return;
      clearHoverTimers();
      setCharState("hover");
      pulseResetTimer = window.setTimeout(() => {
        pulseResetTimer = null;
        if (!els.root.classList.contains("is-open") && els.root.classList.contains("is-hero-visible")) {
          setCharState("idle");
        }
      }, 900);
    }, 14000);

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        clearFabLabelDismissTimer();
        clearSleep();
        if (!els.root.classList.contains("is-open")) setCharState("sleeping");
      } else if (!els.root.classList.contains("is-open")) {
        setCharState("idle");
        if (els.root.classList.contains("is-hero-visible")) scheduleFabLabelDismiss(800);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && els.root.classList.contains("is-open")) {
        e.stopPropagation();
        if (feedbackOpen) skipFeedbackAndClose();
        else requestCloseChat();
      }
    });

    bindOutsideClose();
    scheduleSleep();
  }

  function clearGreetingTimers() {
    greetingTimers.forEach((id) => window.clearTimeout(id));
    greetingTimers = [];
  }

  function resetGreetingStageStyles() {
    const stageChar = els.stage && els.stage.querySelector(".anura-character");
    if (!stageChar) return;
    stageChar.style.transition = "";
    stageChar.style.transform = "";
    stageChar.style.opacity = "";
    stageChar.style.animation = "";
  }

  function clearGreetingClasses() {
    els.root.classList.remove("is-greeting", "is-greeting-fly", "is-greeting-settle");
    resetGreetingStageStyles();
  }

  function finishGreetingSettle() {
    if (!els.root.classList.contains("is-open")) {
      clearGreetingClasses();
      return;
    }
    if (els.root.classList.contains("is-greeting-settle")) return;
    els.root.classList.add("is-greeting-settle");
    els.root.classList.remove("is-greeting-fly");
    const handoff = reduced ? 40 : 280;
    greetingTimers.push(window.setTimeout(() => {
      clearGreetingClasses();
      if (els.root.classList.contains("is-open")) setCharState("idle");
    }, handoff));
  }

  function measureFlyToHeader() {
    const stageChar = els.stage && els.stage.querySelector(".anura-character");
    const headerSlot = els.headerAvatar;
    if (!stageChar || !headerSlot) return null;

    // Freeze any residual enter animation before measuring
    stageChar.style.animation = "none";
    stageChar.style.transition = "none";
    stageChar.style.transform = "translate(0px, 0px) scale(1)";
    void stageChar.offsetWidth;

    const from = stageChar.getBoundingClientRect();
    const to = headerSlot.getBoundingClientRect();
    if (!from.width || !to.width) return null;

    const dx = (to.left + to.width / 2) - (from.left + from.width / 2);
    const dy = (to.top + to.height / 2) - (from.top + from.height / 2);
    // Clamp so a bad layout measure can never blow the mascot up in the chat
    const rawScale = to.width / from.width;
    const scale = Math.min(1, Math.max(0.25, rawScale || 0.4));
    return { stageChar, dx, dy, scale };
  }

  function playGreeting() {
    clearGreetingTimers();
    clearGreetingClasses();
    els.root.classList.add("is-greeting");
    setCharState("greeting");

    // Enter → float to header → settle into avatar (once per session)
    const welcomeAt = reduced ? 60 : 560;
    const flyAt = reduced ? 90 : 820;
    const settleAt = reduced ? 160 : 1980;

    greetingTimers.push(window.setTimeout(() => {
      if (!els.root.classList.contains("is-open")) return;
      if (!history.length) showWelcome();
      setCharState("happy");
    }, welcomeAt));

    greetingTimers.push(window.setTimeout(() => {
      if (!els.root.classList.contains("is-open") || !els.root.classList.contains("is-greeting")) return;
      if (reduced) {
        finishGreetingSettle();
        return;
      }
      const flight = measureFlyToHeader();
      if (!flight) {
        finishGreetingSettle();
        return;
      }
      els.root.classList.add("is-greeting-fly");
      // Double rAF so the freeze frame commits before the fly transition starts
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          if (!els.root.classList.contains("is-greeting-fly")) return;
          flight.stageChar.style.transition =
            "transform 1.05s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.28s ease";
          flight.stageChar.style.transform =
            `translate(${flight.dx}px, ${flight.dy}px) scale(${flight.scale})`;
        });
      });
    }, flyAt));

    greetingTimers.push(window.setTimeout(() => {
      if (!els.root.classList.contains("is-open")) {
        clearGreetingClasses();
        return;
      }
      finishGreetingSettle();
    }, settleAt));
  }

  function restoreMessagesScroll() {
    if (savedMessagesScrollTop == null || !els.messages) return;
    const top = savedMessagesScrollTop;
    requestAnimationFrame(() => {
      if (!els.messages) return;
      els.messages.scrollTop = top;
    });
  }

  function syncMobileViewport() {
    if (!els.root) return;
    const vv = window.visualViewport;
    if (!vv) {
      els.root.style.setProperty("--anura-vv-height", `${window.innerHeight}px`);
      els.root.style.setProperty("--anura-vv-offset-top", "0px");
      els.root.style.setProperty("--anura-kb-inset", "0px");
      return;
    }
    const kb = Math.max(0, window.innerHeight - vv.height - vv.offsetTop);
    els.root.style.setProperty("--anura-vv-height", `${Math.round(vv.height)}px`);
    els.root.style.setProperty("--anura-vv-offset-top", `${Math.round(vv.offsetTop)}px`);
    els.root.style.setProperty("--anura-kb-inset", `${Math.round(kb)}px`);
  }

  function bindMobileViewport() {
    syncMobileViewport();
    if (window.visualViewport) {
      window.visualViewport.addEventListener("resize", syncMobileViewport);
      window.visualViewport.addEventListener("scroll", syncMobileViewport);
    }
    window.addEventListener("resize", syncMobileViewport);
  }

  function unbindMobileViewport() {
    if (window.visualViewport) {
      window.visualViewport.removeEventListener("resize", syncMobileViewport);
      window.visualViewport.removeEventListener("scroll", syncMobileViewport);
    }
    window.removeEventListener("resize", syncMobileViewport);
    if (els.root) {
      els.root.style.removeProperty("--anura-vv-height");
      els.root.style.removeProperty("--anura-vv-offset-top");
      els.root.style.removeProperty("--anura-kb-inset");
    }
  }

  function openChat(opts) {
    clearSleep();
    hideFeedbackPrompt({ resetForm: true });
    els.panel.hidden = false;
    els.root.classList.add("is-open");
    els.fab.setAttribute("aria-expanded", "true");
    bindMobileViewport();
    const skipGreeting = Boolean(opts && opts.skipGreeting);
    const hasTranscript = Boolean(els.messages && els.messages.childElementCount > 0);
    if (!greetingPlayed && !skipGreeting) {
      greetingPlayed = true;
      playGreeting();
    } else if (!skipGreeting) {
      setCharState("happy");
      window.setTimeout(() => {
        if (els.root.classList.contains("is-open")) setCharState("idle");
      }, reduced ? 200 : 900);
      // Soft-reopen: keep existing transcript / welcome — never re-run intros
      if (!hasTranscript && !history.length) showWelcome();
      restoreMessagesScroll();
    } else {
      greetingPlayed = true;
      restoreMessagesScroll();
    }
    window.setTimeout(() => els.input && els.input.focus(), reduced ? 50 : 280);
  }

  function sessionEligibleForFeedback() {
    return sessionUserMessages >= 1 && sessionAssistantReplies >= 1;
  }

  function requestCloseChat() {
    if (feedbackOpen) {
      skipFeedbackAndClose();
      return;
    }
    if (sessionEligibleForFeedback() && !feedbackOfferedThisSession) {
      showFeedbackPrompt();
      return;
    }
    finishCloseChat();
  }

  /**
   * Soft dismiss: hide the panel only. Keeps conversation history, scroll,
   * language, suggest open/intro flags, greetingPlayed, follow-ups,
   * and feedback eligibility counters alive for the browser session.
   */
  function softCloseChat() {
    if (!els.root || !els.root.classList.contains("is-open")) return;
    if (els.messages) savedMessagesScrollTop = els.messages.scrollTop;
    if (feedbackThanksTimer) {
      window.clearTimeout(feedbackThanksTimer);
      feedbackThanksTimer = null;
    }
    hideFeedbackPrompt({ resetForm: true });
    clearSuggestIntroTimers();
    // Drop mid-intro animation class; leave expanded/collapsed dock as-is
    if (els.suggestDock) els.suggestDock.classList.remove("is-suggest-intro");
    clearGreetingTimers();
    clearGreetingClasses();
    unbindMobileViewport();
    els.root.classList.remove("is-open");
    els.fab.setAttribute("aria-expanded", "false");
    setCharState("idle");
    window.setTimeout(() => {
      if (!els.root.classList.contains("is-open")) els.panel.hidden = true;
    }, 380);
    if (els.root.classList.contains("is-hero-visible")) els.fab.focus();
    else els.fab.blur();
  }

  function finishCloseChat() {
    // Intentional close (X / Escape / after feedback): soft-hide the panel so
    // history and intro flags survive reopen; only reset feedback session counters.
    // Keep the Hero FAB visible while the visitor remains on Hero — they can
    // reopen by tapping the avatar. Leaving Hero still hides via geometry sync.
    sessionUserMessages = 0;
    sessionAssistantReplies = 0;
    feedbackOfferedThisSession = false;
    softCloseChat();
  }

  // Legacy alias used by older call sites
  function closeChat() {
    requestCloseChat();
  }

  function bindFeedbackControls() {
    if (!els.feedbackStars) return;
    els.feedbackStars.innerHTML = "";
    for (let i = 1; i <= 5; i += 1) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "anura-feedback-star";
      btn.dataset.rating = String(i);
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", "false");
      btn.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.15c.38 0 .72.22.87.57l1.92 4.72c.1.25.33.43.6.47l5.15.48c.8.07 1.13 1.06.52 1.58l-3.92 3.35c-.2.17-.29.44-.23.7l1.2 5.02c.19.78-.67 1.38-1.35.96l-4.4-2.72a.72.72 0 0 0-.76 0l-4.4 2.72c-.68.42-1.54-.18-1.35-.96l1.2-5.02a.72.72 0 0 0-.23-.7L3.94 10.97c-.61-.52-.28-1.51.52-1.58l5.15-.48c.27-.04.5-.22.6-.47l1.92-4.72c.15-.35.49-.57.87-.57z"/></svg>`;
      btn.addEventListener("click", () => setFeedbackRating(i));
      els.feedbackStars.appendChild(btn);
    }
    if (els.feedbackCommentToggle) {
      els.feedbackCommentToggle.addEventListener("click", () => {
        const open = els.feedbackCommentWrap && els.feedbackCommentWrap.hidden;
        if (els.feedbackCommentWrap) els.feedbackCommentWrap.hidden = !open;
        els.feedbackCommentToggle.setAttribute("aria-expanded", open ? "true" : "false");
        els.feedbackCommentToggle.classList.toggle("is-open", Boolean(open));
        if (open && els.feedbackComment) els.feedbackComment.focus();
      });
    }
    if (els.feedbackSubmit) els.feedbackSubmit.addEventListener("click", submitFeedback);
    if (els.feedbackSkip) els.feedbackSkip.addEventListener("click", skipFeedbackAndClose);
    applyFeedbackCopy();
  }

  function setFeedbackRating(rating) {
    feedbackSelectedRating = rating;
    if (!els.feedbackStars) return;
    els.feedbackStars.querySelectorAll(".anura-feedback-star").forEach((btn) => {
      const n = Number(btn.dataset.rating) || 0;
      const on = n <= rating;
      btn.classList.toggle("is-selected", on);
      btn.setAttribute("aria-checked", n === rating ? "true" : "false");
    });
    if (els.feedbackSubmit) els.feedbackSubmit.disabled = feedbackSubmitting || rating < 1;
    if (els.feedbackStatus) {
      els.feedbackStatus.hidden = true;
      els.feedbackStatus.textContent = "";
      els.feedbackStatus.classList.remove("is-error");
    }
  }

  function showFeedbackPrompt() {
    feedbackOfferedThisSession = true;
    feedbackOpen = true;
    feedbackSubmitting = false;
    feedbackSelectedRating = 0;
    setSuggestOpen(false);
    if (els.feedbackComment) els.feedbackComment.value = "";
    if (els.feedbackCommentWrap) els.feedbackCommentWrap.hidden = true;
    if (els.feedbackCommentToggle) {
      els.feedbackCommentToggle.setAttribute("aria-expanded", "false");
      els.feedbackCommentToggle.classList.remove("is-open");
    }
    if (els.feedbackStatus) {
      els.feedbackStatus.hidden = true;
      els.feedbackStatus.textContent = "";
      els.feedbackStatus.classList.remove("is-error", "is-success");
    }
    setFeedbackRating(0);
    applyFeedbackCopy();
    if (els.feedback) {
      els.feedback.hidden = false;
      els.root.classList.add("is-feedback-open");
    }
    if (els.feedbackSubmit) {
      els.feedbackSubmit.disabled = true;
      els.feedbackSubmit.classList.remove("is-loading");
    }
    if (els.feedbackSkip) els.feedbackSkip.disabled = false;
    window.setTimeout(() => {
      const firstStar = els.feedbackStars && els.feedbackStars.querySelector(".anura-feedback-star");
      if (firstStar) firstStar.focus();
    }, 40);
  }

  function hideFeedbackPrompt(opts) {
    feedbackOpen = false;
    feedbackSubmitting = false;
    if (els.feedback) els.feedback.hidden = true;
    if (els.root) els.root.classList.remove("is-feedback-open");
    if (opts && opts.resetForm) {
      feedbackSelectedRating = 0;
      if (els.feedbackComment) els.feedbackComment.value = "";
      if (els.feedbackCommentWrap) els.feedbackCommentWrap.hidden = true;
      if (els.feedbackStatus) {
        els.feedbackStatus.hidden = true;
        els.feedbackStatus.textContent = "";
      }
    }
  }

  function skipFeedbackAndClose() {
    if (feedbackSubmitting) return;
    hideFeedbackPrompt({ resetForm: true });
    finishCloseChat();
  }

  async function submitFeedback() {
    if (feedbackSubmitting) return;
    if (!Number.isInteger(feedbackSelectedRating) || feedbackSelectedRating < 1 || feedbackSelectedRating > 5) {
      return;
    }
    feedbackSubmitting = true;
    if (els.feedbackSubmit) {
      els.feedbackSubmit.disabled = true;
      els.feedbackSubmit.classList.add("is-loading");
    }
    if (els.feedbackSkip) els.feedbackSkip.disabled = true;
    if (els.feedbackStatus) {
      els.feedbackStatus.hidden = true;
      els.feedbackStatus.classList.remove("is-error", "is-success");
    }

    const apiUrl = resolveApiUrl();
    const payload = {
      action: "submit_feedback",
      rating: feedbackSelectedRating,
      comment: String((els.feedbackComment && els.feedbackComment.value) || "").trim().slice(0, 1000),
      language: lang === "ar" ? "ar" : "en",
    };

    try {
      if (!apiUrl) throw new Error("api_unavailable");
      const res = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.code || "submit_failed");

      if (els.feedbackStatus) {
        els.feedbackStatus.hidden = false;
        els.feedbackStatus.classList.add("is-success");
        els.feedbackStatus.textContent = (COPY[lang] || COPY.en).feedbackThanks || "";
      }
      if (els.feedbackSubmit) els.feedbackSubmit.classList.remove("is-loading");
      feedbackThanksTimer = window.setTimeout(() => {
        hideFeedbackPrompt({ resetForm: true });
        finishCloseChat();
      }, 1100);
    } catch (_) {
      feedbackSubmitting = false;
      if (els.feedbackSubmit) {
        els.feedbackSubmit.disabled = false;
        els.feedbackSubmit.classList.remove("is-loading");
      }
      if (els.feedbackSkip) els.feedbackSkip.disabled = false;
      if (els.feedbackStatus) {
        els.feedbackStatus.hidden = false;
        els.feedbackStatus.classList.add("is-error");
        els.feedbackStatus.textContent = (COPY[lang] || COPY.en).feedbackError || "";
      }
      // Do not block exit — visitor can skip after a failed save.
    }
  }

  function showWelcome() {
    suggestionsPaused = false;
    lastSuggestionTopicIndex = null;
    askedSuggestionKeys.clear();
    els.messages.innerHTML = "";
    const bubble = addBubble(COPY[lang].welcome, "bot", { scroll: "end" });
    bubble.dataset.kind = "welcome";
    fillSuggestionPop();
    playSuggestIntro();
  }

  function clearSuggestIntroTimers() {
    suggestIntroTimers.forEach((id) => window.clearTimeout(id));
    suggestIntroTimers = [];
  }

  function playSuggestIntro() {
    clearSuggestIntroTimers();
    fillSuggestionPop();
    // After intro for this open-session: stay collapsed (toggle only via Ideas)
    if (suggestIntroPlayed) {
      setSuggestOpen(false, { instant: true });
      return;
    }
    suggestIntroPlayed = true;

    if (reduced || !els.suggestDock || !els.suggestPop) {
      setSuggestOpen(false, { instant: true });
      return;
    }

    // Brief open with staggered chip rise, then flow into Ideas button
    setSuggestOpen(true, { intro: true });
    const chipCount = els.suggestPop.querySelectorAll(".anura-chip").length || 4;
    const staggerMs = Math.min(320, Math.max(160, (chipCount - 1) * 45));
    const holdMs = 520 + staggerMs + 420;

    suggestIntroTimers.push(window.setTimeout(() => {
      if (!els.root || !els.root.classList.contains("is-open")) return;
      if (!els.suggestDock || !els.suggestDock.classList.contains("is-open")) return;
      if (els.suggestDock.classList.contains("is-suggest-intro")) {
        els.suggestDock.classList.remove("is-suggest-intro");
      }
      setSuggestOpen(false, { collapseInto: true });
    }, holdMs));
  }

  function refreshSuggestionVisibility() {
    fillSuggestionPop();
    if (lastSuggestionTopicIndex != null && els.messages?.querySelector(".anura-bubble.is-bot:not([data-kind='welcome'])")) {
      renderFollowUps(lastSuggestionTopicIndex, lang);
    }
  }

  function suggestionItems(replyLang) {
    const packLang = replyLang || lang;
    const items = (COPY[packLang].suggestions || []).slice();
    const lastUser = [...history].reverse().find((m) => m.role === "user");
    const lastQ = String(lastUser?.content || "").trim().toLowerCase();
    const filtered = lastQ
      ? items.filter((q) => q.trim().toLowerCase() !== lastQ)
      : items;
    return (filtered.length ? filtered : items).slice(0, 8);
  }

  function activeSuggestionPack(replyLang) {
    const packLang = replyLang || lang;
    return COPY[packLang] || {};
  }

  function resolveSuggestionTopicIndex(query, replyLang) {
    const pack = activeSuggestionPack(replyLang);
    const key = normalizeSuggestKey(query);
    if (!key) return lastSuggestionTopicIndex;
    const suggestions = pack.suggestions || [];
    for (let i = 0; i < suggestions.length; i += 1) {
      if (normalizeSuggestKey(suggestions[i]) === key) return i;
    }
    const followMap = pack.suggestionFollowUps || {};
    for (let i = 0; i < suggestions.length; i += 1) {
      const list = followMap[suggestions[i]] || [];
      if (list.some((q) => normalizeSuggestKey(q) === key)) return i;
    }
    return null;
  }

  function followUpItems(topicIndex, replyLang) {
    if (topicIndex == null || topicIndex < 0) return [];
    const pack = activeSuggestionPack(replyLang);
    const parent = (pack.suggestions || [])[topicIndex];
    if (!parent) return [];
    const list = (pack.suggestionFollowUps && pack.suggestionFollowUps[parent]) || [];
    return list
      .filter((q) => !askedSuggestionKeys.has(normalizeSuggestKey(q)))
      .slice(0, 3);
  }

  function clearFollowUps() {
    if (!els.messages) return;
    els.messages.querySelectorAll(".anura-followups").forEach((node) => node.remove());
  }

  function renderFollowUps(topicIndex, replyLang) {
    clearFollowUps();
    const items = followUpItems(topicIndex, replyLang);
    if (!items.length || !els.messages) return;
    const wrap = document.createElement("div");
    wrap.className = "anura-followups";
    wrap.setAttribute("dir", replyLang === "ar" ? "rtl" : "ltr");
    wrap.setAttribute("lang", replyLang === "ar" ? "ar" : "en");
    const heading = document.createElement("p");
    heading.className = "anura-followups-heading";
    heading.textContent = (COPY[replyLang] || COPY.en).followUpHeading || "";
    wrap.appendChild(heading);
    const row = document.createElement("div");
    row.className = "anura-followups-chips";
    row.setAttribute("role", "group");
    items.forEach((q) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "anura-chip anura-followup-chip";
      btn.textContent = q;
      btn.addEventListener("click", () => {
        if (suggestionsPaused) return;
        sendMessage(q);
      });
      row.appendChild(btn);
    });
    wrap.appendChild(row);
    els.messages.appendChild(wrap);
    requestAnimationFrame(() => {
      els.messages.scrollTop = els.messages.scrollHeight;
    });
  }




  function resetSuggestionContext() {
    lastSuggestionTopicIndex = null;
    askedSuggestionKeys.clear();
    clearFollowUps();
  }




  function setSuggestOpen(open, opts) {
    if (!els.suggestDock || !els.suggestFab || !els.suggestPop) return;
    const wantOpen = Boolean(open);
    const instant = Boolean(opts && opts.instant);
    const collapseInto = Boolean(opts && opts.collapseInto);
    const asIntro = Boolean(opts && opts.intro);

    if (suggestCloseTimer) {
      window.clearTimeout(suggestCloseTimer);
      suggestCloseTimer = null;
    }

    if (wantOpen) {
      els.suggestDock.classList.remove("is-suggest-collapse");
      if (els.suggestFab) els.suggestFab.classList.remove("is-catching");
      els.suggestPop.hidden = false;
      // Commit visible frame before opening so opacity/transform can animate
      void els.suggestPop.offsetWidth;
      els.suggestDock.classList.add("is-open");
      if (asIntro) els.suggestDock.classList.add("is-suggest-intro");
      else els.suggestDock.classList.remove("is-suggest-intro");
    } else {
      const wasOpen = els.suggestDock.classList.contains("is-open");
      els.suggestDock.classList.remove("is-open", "is-suggest-intro");
      const useCollapse = collapseInto && wasOpen && !instant && !reduced;
      if (useCollapse) {
        els.suggestDock.classList.add("is-suggest-collapse");
        els.suggestFab.classList.add("is-catching");
        // Keep pop visible (not [hidden]) so collapse transform can play
        els.suggestPop.hidden = false;
        suggestCloseTimer = window.setTimeout(() => {
          els.suggestPop.hidden = true;
          els.suggestDock.classList.remove("is-suggest-collapse");
          els.suggestFab.classList.remove("is-catching");
          suggestCloseTimer = null;
        }, 400);
      } else if (instant || reduced || !wasOpen) {
        els.suggestDock.classList.remove("is-suggest-collapse");
        els.suggestFab.classList.remove("is-catching");
        els.suggestPop.hidden = true;
      } else {
        // Smooth fade/slide close (manual toggle)
        els.suggestDock.classList.remove("is-suggest-collapse");
        els.suggestFab.classList.remove("is-catching");
        els.suggestPop.hidden = false;
        suggestCloseTimer = window.setTimeout(() => {
          if (!els.suggestDock.classList.contains("is-open")) {
            els.suggestPop.hidden = true;
          }
          suggestCloseTimer = null;
        }, 300);
      }
    }

    const c = COPY[lang];
    const expanded = els.suggestDock.classList.contains("is-open");
    els.suggestFab.setAttribute("aria-expanded", expanded ? "true" : "false");
    els.suggestFab.setAttribute("aria-label", expanded ? c.suggestClose : c.suggestOpen);
  }

  function toggleSuggestPop() {
    if (suggestionsPaused) return;
    clearSuggestIntroTimers();
    const open = !(els.suggestDock && els.suggestDock.classList.contains("is-open"));
    if (open) fillSuggestionPop();
    setSuggestOpen(open);
  }

  function fillSuggestionPop() {
    if (!els.suggestPop) return;
    els.suggestPop.innerHTML = suggestionItems(lang)
      .map((q) => `<button type="button" class="anura-chip">${escapeHtml(q)}</button>`)
      .join("");
    els.suggestPop.querySelectorAll(".anura-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        clearSuggestIntroTimers();
        sendMessage(btn.textContent);
      });
    });
    if (els.suggestFab) els.suggestFab.disabled = Boolean(suggestionsPaused);
  }

  function addBubble(text, who, opts) {
    const div = document.createElement("div");
    div.className = `anura-bubble is-${who}`;
    div.setAttribute("dir", detectLang(text) === "ar" ? "rtl" : "ltr");
    div.textContent = text;
    els.messages.appendChild(div);
    const mode = (opts && opts.scroll) || "end";
    requestAnimationFrame(() => {
      if (mode === "start") {
        els.messages.scrollTop = Math.max(0, div.offsetTop - 10);
      } else {
        els.messages.scrollTop = els.messages.scrollHeight;
      }
    });
    return div;
  }

  function addTyping() {
    const div = document.createElement("div");
    div.className = "anura-bubble is-bot anura-typing";
    div.innerHTML = "<i></i><i></i><i></i>";
    els.messages.appendChild(div);
    els.messages.scrollTop = els.messages.scrollHeight;
    return div;
  }

  async function sendMessage(text) {
    els.input.value = "";
    const replyLang = detectLang(text);
    suggestionsPaused = true;
    clearFollowUps();
    clearSuggestIntroTimers();
    // Selecting a suggestion (or sending while open) collapses into Ideas
    setSuggestOpen(false, { collapseInto: true });
    if (els.suggestFab) els.suggestFab.disabled = true;
    if (replyLang !== lang) setLang(replyLang);
    const topicIndex = resolveSuggestionTopicIndex(text, replyLang);
    if (topicIndex != null) lastSuggestionTopicIndex = topicIndex;
    const askedKey = normalizeSuggestKey(text);
    if (askedKey) askedSuggestionKeys.add(askedKey);
    addBubble(text, "user", { scroll: "end" });
    history.push({ role: "user", content: text });
    sessionUserMessages += 1;
    setCharState("thinking");
    const typing = addTyping();
    els.send.disabled = true;

    try {
      const answer = await answerQuestion(text, replyLang);
      typing.remove();
      setCharState("responding");
      addBubble(answer, "bot", { scroll: "start" });
      history.push({ role: "assistant", content: answer });
      sessionAssistantReplies += 1;
      suggestionsPaused = false;
      fillSuggestionPop();
      renderFollowUps(lastSuggestionTopicIndex, replyLang);
      window.setTimeout(() => setCharState("happy"), 100);
    } catch (_) {
      typing.remove();
      addBubble(COPY[replyLang].unknown, "bot", { scroll: "start" });
      sessionAssistantReplies += 1;
      suggestionsPaused = false;
      fillSuggestionPop();
      renderFollowUps(lastSuggestionTopicIndex, replyLang);
    } finally {
      suggestionsPaused = false;
      if (els.suggestFab) els.suggestFab.disabled = false;
      els.send.disabled = false;
      window.setTimeout(() => setCharState("idle"), 700);
    }
  }

  function tokenize(text) {
    return (text || "")
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s.+#-]/gu, " ")
      .split(/\s+/)
      .filter((t) => t.length > 1 && !STOP.has(t));
  }

  function looksLikeFollowUp(query, tokens) {
    const q = String(query || "").trim().toLowerCase();
    if (!lastTopic) return false;
    if (tokens.length <= 2 && /^(this|that|it|them|those|these|more|and|also|why|how|what about|ذلك|هذا|هذه|ليه|لماذا|كيف|وماذا|أيضا|كمان)\b/i.test(q)) {
      return true;
    }
    if (/\b(this|that|it|the project|same|above|previous|ذلك|هذا المشروع|نفسه)\b/i.test(q) && tokens.length <= 8) {
      return true;
    }
    return false;
  }

  function expandQuery(tokens, query) {
    const extra = [];
    const joined = `${tokens.join(" ")} ${String(query || "").toLowerCase()}`;
    Object.values(ALIASES).forEach((list) => {
      if (list.some((w) => joined.includes(w) || tokens.includes(w))) {
        extra.push(...list);
      }
    });
    TECH_TERMS.forEach((term) => {
      if (joined.includes(term)) extra.push(...term.split(/\s+/));
    });
    // Only carry conversation topic into clear follow-ups — never into greetings/new questions
    if (looksLikeFollowUp(query, tokens) && lastTopic) extra.push(lastTopic);
    return tokens.concat(extra);
  }

  function isGreetingQuery(query) {
    const q = String(query || "").trim().toLowerCase();
    if (!q || q.length > 48) return false;
    return /^(hi|hello|hey|hola|yo|sup|good\s*(morning|afternoon|evening)|مرحبا|مرحباً|اهلا|أهلا|السلام\s*عليكم|هلا)[\s!.؟?]*$/i.test(q);
  }

  function isGpaQuery(query) {
    const q = String(query || "").toLowerCase();
    return /(gpa|grade\s*point|transcript|\bgrades?\b|المعدل|معدل(?:ها|ك)?|درجات|كشف\s*الدرجات)/i.test(q);
  }

  function isLatestProjectQuery(query) {
    const q = String(query || "").trim();
    if (!q || q.length > 160) return false;
    const lower = q.toLowerCase();
    const asksLatestEn =
      /\b(latest|most\s+recent|newest|recent)\b/.test(lower) &&
      /\b(project|work|worked|thing)\b/.test(lower);
    const asksLastWorkEn =
      /what\s+has\s+manar\s+worked\s+on\s+most\s+recently/i.test(lower) ||
      /what\s+is\s+manar['’]?s\s+latest\s+project/i.test(lower) ||
      /manar['’]?s\s+latest\s+project/i.test(lower);
    const asksLatestAr =
      /(آخر|أحدث|احدث|أخير|اخير)\s*(مشروع|شيء|شىء|شغل|عمل)?/.test(q) ||
      /إيش\s+آخر|وش\s+آخر|ايش\s+آخر/.test(q);
    return asksLatestEn || asksLastWorkEn || asksLatestAr;
  }

  function latestProjectAnswer(replyLang) {
    if (replyLang === "ar") {
      return "آخر مشروع موثّق اشتغلت عليه منار هو AraInsights — Intelligent Arabic Review Analytics for Business Insights (في المعرض: AraInsights — نظام تحليل مراجعات العملاء العربية). وهو مشروع Capstone ضمن Samsung Innovation Campus بالشراكة مع Misk (تواريخ السيرة أكتوبر–ديسمبر 2026).\n\nيحوّل AraInsights مراجعات العملاء العربية إلى رؤى تساعد الشركات على فهم آراء عملائها. يشمل تحليل مشاعر عربية عبر ضبط نماذج لغوية صغيرة (Qwen 2.5 3B و Gemma-4-E2B-it باستخدام SFT و LoRA)، ولوحة تحليلات تفاعلية تتيح إدخال المراجعات يدويًا أو رفعها عبر CSV مع توزيع المشاعر والتصفية وعرض المراجعات ودعم العربية والإنجليزية بما في ذلك RTL، إضافة إلى رؤى أعمال بالذكاء الاصطناعي عبر Gemini 3.5 Flash-Lite مع ربط كل استنتاج باقتباسات عربية ومعرّفات المراجعات. من التقنيات الموثّقة أيضًا FastAPI و Hugging Face Hub.\n\nنتائج التقييم الموثّقة على مجموعة الاختبار (ثنائي Positive/Negative؛ 5,000 مراجعة عبر 12 شركة): بلغت دقة Gemma المضبوط 93.40٪ وMacro-F1 ‏93.40٪، والنموذج منشور على Hugging Face. دور منار الموثّق ضمن الفريق شمل تدريب النماذج والعمل على الـ Backend، بما في ذلك تنظيف إضافي للبيانات أثناء التجارب ومقارنة النماذج ونشر Gemma المضبوط.";
    }
    return "Manar’s latest documented project is AraInsights — Intelligent Arabic Review Analytics for Business Insights (portfolio title: AraInsights — Arabic Customer Review Analytics System). It is her Samsung Innovation Campus × Misk AI Capstone (CV dates Oct 2026 – Dec 2026).\n\nAraInsights turns Arabic customer reviews into clear business insights. It includes Arabic sentiment analysis with fine-tuned Small Language Models (Qwen 2.5 3B and Gemma-4-E2B-it using SFT and LoRA), an interactive analytics dashboard for manual entry or CSV upload with sentiment distribution, filters, and individual feedback (Arabic/English with RTL), and AI-powered business insights via Gemini 3.5 Flash-Lite with evidence linked to Arabic quotes and review IDs. Documented technologies also include FastAPI and Hugging Face Hub.\n\nVerified held-out evaluation (binary Positive/Negative on 5,000 reviews across 12 companies): fine-tuned Gemma reached 93.40% test accuracy and 93.40% Macro-F1, and the model is published on Hugging Face. Manar’s documented role within the team covers model training and backend work, including additional data cleaning during experiments, model comparison/evaluation, and publishing the fine-tuned Gemma model.";
  }

  function isOtherPersonQuery(query) {
    const q = String(query || "");
    const lower = q.toLowerCase();
    // Any blocked personal name in the question (never confirm/deny)
    if (BLOCKED_NAMES.some((n) => n.length >= 4 && (lower.includes(n.toLowerCase()) || q.includes(n)))) {
      return true;
    }
    // Asks for other people / roster / supervisor-instructor identity
    // (still refuse even if the question also mentions Manar)
    return /(teammates?|team\s*members?|classmates?|collaborators?|co-?authors?|supervisor'?s?\s+name|instructor'?s?\s+name|professor'?s?\s+name|doctor'?s?\s+name|names?\s+of\s+(the\s+)?(team|students|doctors|supervisors|instructors|people)|who\s+(else\s+)?(was|were|is|are)\s+(on|in|her|his)\b|who\s+worked\s+with|who\s+(was|were)\s+(her|his|the)\s+(supervisor|instructor|teammate|professor)|أسماء\s*(ال)?(فريق|طلاب|زملاء|مشرفين|مدرسين)|من\s+(هم|هن)\s+(أعضاء|زملاء)|من\s+(هو|هي)\s+(المشرف|المدرس)|من\s+معها|من\s+معهم)/i.test(q);
  }

  function detectIntent(query, replyLang) {
    const q = String(query || "").toLowerCase();
    const modes = new Set();

    if (/(walk me through|story|problem|journey|evolved|challenge|learn|overview|اشرح|قصة|مشكلة|تحدي|رحلة|نظرة)/i.test(q)) {
      modes.add("storytelling");
    }
    if (/(architect|implement|efficientnet|train|dataset|preprocess|hyperparameter|macro f1|auc|firebase|flutter|sensor|wokwi|model|technical|how (was|did|does)|لماذا|كيف|بنية|تدريب|مجموعة|معالجة|تقييم)/i.test(q)) {
      modes.add("technical");
    }
    if (/(recruiter|hire|role|suitable|experience|skills|background|internship|frontend|ai engineer|software|analyst|strongest|contribution|خبرة|مهارات|خلفية|وظيفة|دور|مساهمة|تدريب)/i.test(q)) {
      modes.add("recruiter");
    }
    if (!modes.size) modes.add("recruiter");
    if (replyLang === "ar" || /[\u0600-\u06FF]/.test(q)) modes.add("bilingual");

    let depth = "detailed";
    if (/(brief|quick|short|summary|باختصار|موجز|ملخص)/i.test(q)) depth = "quick";
    if (/(case study|deep dive|in depth|تفصيلاً|بالتفصيل|دراسة)/i.test(q)) depth = "case";
    if (/(interview|explain like|محادثة مقابلة)/i.test(q)) depth = "interview";
    if (/(recruiter summary|for a recruiter|job description|role description|hiring for|requirements|للموظّف|للمسؤول|وصف\s*وظيف|متطلبات|شاغر)/i.test(q) || (modes.has("recruiter") && q.length > 280)) {
      depth = "recruiter";
    }

    return { modes: [...modes], depth, sessionMode: "default" };
  }

  function scoreChunk(chunk, tokens, intent) {
    const keywords = chunk.keywords || [];
    const hay = `${chunk.title} ${keywords.join(" ")} ${chunk.text}`.toLowerCase();
    let score = 0;
    tokens.forEach((tok) => {
      if (!tok) return;
      if (keywords.some((k) => k.toLowerCase() === tok || k.toLowerCase().includes(tok))) score += 4;
      if ((chunk.title || "").toLowerCase().includes(tok)) score += 2.4;
      const hits = hay.split(tok).length - 1;
      if (hits > 0) score += Math.min(hits, 6) * 1.1;
    });
    if (chunk.lang === lang) score *= 1.18;
    const modes = chunk.modes || [];
    if (intent.modes.some((m) => modes.includes(m))) score *= 1.22;
    if (chunk.topic === "khotaa" && tokens.some((t) => /khota|خطى|khotah|diabetic|insole|efficient|ulcer/.test(t))) {
      score *= 1.25;
    }
    if (intent.useTopicMemory && lastTopic && chunk.topic === lastTopic) score *= 1.15;
    // Prefer chunks backed by indexed source docs when available
    if (Array.isArray(chunk.sources) && chunk.sources.length) score *= 1.08;
    return score;
  }

  function retrieveKeyword(query, replyLang, intent) {
    const baseTokens = tokenize(query);
    intent.useTopicMemory = looksLikeFollowUp(query, baseTokens);
    const tokens = expandQuery(baseTokens, query);
    if (!tokens.length) return [];
    const ranked = knowledge.chunks
      .map((chunk) => {
        const keywordScore = scoreChunk(chunk, tokens, intent);
        return {
          chunk,
          score: keywordScore,
          keywordScore,
          semanticScore: 0,
          retrieval: "keyword",
        };
      })
      .filter((row) => row.score > 2.0)
      .sort((a, b) => b.score - a.score);

    // Prefer visitor language, but allow cross-lingual fallback (bilingual retrieval)
    const preferred = ranked.filter((row) => row.chunk.lang === replyLang);
    const other = ranked.filter((row) => row.chunk.lang !== replyLang);
    return preferred.concat(other);
  }

  function fingerprint(text) {
    return String(text || "")
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s]/gu, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 160);
  }

  function jaccard(a, b) {
    const sa = new Set(String(a || "").split(/\s+/).filter(Boolean));
    const sb = new Set(String(b || "").split(/\s+/).filter(Boolean));
    if (!sa.size || !sb.size) return 0;
    let inter = 0;
    sa.forEach((t) => {
      if (sb.has(t)) inter += 1;
    });
    return inter / (sa.size + sb.size - inter);
  }

  function rrfScore(rank, k) {
    return 1 / ((k || 60) + rank);
  }

  function selectContext(rows, replyLang, intent) {
    const limit = intent.depth === "case" ? 5 : 4;
    const maxChars = intent.depth === "case" ? 7200 : 5600;
    const preferredLangFirst = rows.slice().sort((a, b) => {
      const aMatch = a.chunk.lang === replyLang ? 1 : 0;
      const bMatch = b.chunk.lang === replyLang ? 1 : 0;
      if (bMatch !== aMatch) return bMatch - aMatch;
      return (b.score || 0) - (a.score || 0);
    });

    const seenIds = new Set();
    const seenTopicLang = new Set();
    const fps = [];
    const picked = [];
    let chars = 0;

    for (const row of preferredLangFirst) {
      const chunk = row.chunk;
      if (!chunk || !chunk.id || seenIds.has(chunk.id)) continue;

      const topicLang = `${chunk.topic || ""}:${chunk.lang || ""}`;
      if (seenTopicLang.has(topicLang)) continue;

      // Drop near-duplicate text (e.g. overlapping EN/AR paraphrases already covered)
      const fp = fingerprint(chunk.text);
      if (fps.some((prev) => jaccard(prev, fp) >= 0.72)) continue;

      const nextChars = chars + String(chunk.text || "").length;
      if (picked.length && nextChars > maxChars) continue;

      seenIds.add(chunk.id);
      seenTopicLang.add(topicLang);
      fps.push(fp);
      picked.push(row);
      chars = nextChars;
      if (picked.length >= limit) break;
    }

    // If language-strict dedupe left us thin, allow one cross-lingual fill per topic gap
    if (picked.length < Math.min(2, limit)) {
      for (const row of rows) {
        if (picked.length >= limit) break;
        if (!row.chunk || seenIds.has(row.chunk.id)) continue;
        const fp = fingerprint(row.chunk.text);
        if (fps.some((prev) => jaccard(prev, fp) >= 0.72)) continue;
        seenIds.add(row.chunk.id);
        fps.push(fp);
        picked.push(row);
      }
    }

    return picked;
  }

  function mergeHybrid(keywordRows, semanticRows, replyLang, intent) {
    const byId = new Map();

    keywordRows.forEach((row, idx) => {
      const id = row.chunk?.id;
      if (!id) return;
      const cur = byId.get(id) || {
        chunk: row.chunk,
        keywordScore: 0,
        semanticScore: 0,
        keywordRank: null,
        semanticRank: null,
      };
      cur.chunk = row.chunk;
      cur.keywordScore = row.keywordScore || row.score || 0;
      cur.keywordRank = idx + 1;
      byId.set(id, cur);
    });

    semanticRows.forEach((row, idx) => {
      const id = row.chunk?.id;
      if (!id) return;
      const cur = byId.get(id) || {
        chunk: row.chunk,
        keywordScore: 0,
        semanticScore: 0,
        keywordRank: null,
        semanticRank: null,
      };
      cur.chunk = row.chunk;
      cur.semanticScore = row.semanticScore || row.score || 0;
      cur.semanticRank = idx + 1;
      byId.set(id, cur);
    });

    const fused = [...byId.values()].map((row) => {
      let score = 0;
      if (row.keywordRank) score += rrfScore(row.keywordRank, 60) * 1.0;
      if (row.semanticRank) score += rrfScore(row.semanticRank, 60) * 1.15;
      // Light raw-score blend after min-max-ish compression
      score += Math.min(row.keywordScore / 40, 0.35);
      score += Math.min(Math.max(row.semanticScore, 0), 1) * 0.45;
      if (row.chunk.lang === replyLang) score += 0.03;
      if (intent.useTopicMemory && lastTopic && row.chunk.topic === lastTopic) score += 0.04;
      const retrieval =
        row.keywordRank && row.semanticRank
          ? "hybrid"
          : row.semanticRank
            ? "semantic"
            : "keyword";
      return {
        chunk: row.chunk,
        score,
        keywordScore: row.keywordScore,
        semanticScore: row.semanticScore,
        retrieval,
      };
    });

    fused.sort((a, b) => b.score - a.score);
    return selectContext(fused, replyLang, intent);
  }

  async function retrieveSemantic(query, replyLang, intent) {
    const apiUrl = resolveApiUrl();
    if (!apiUrl) return [];
    try {
      const { ok, data } = await callLlmWorker(apiUrl, {
        action: "semantic_search",
        query,
        lang: replyLang,
        top_k: intent.depth === "case" ? 10 : 8,
      });
      if (!ok || !data || !Array.isArray(data.results)) return [];
      if (data.blocked) return [];
      const byId = new Map((knowledge.chunks || []).map((c) => [c.id, c]));
      return data.results
        .map((hit) => {
          const chunk = byId.get(hit.id);
          if (!chunk) return null;
          return {
            chunk,
            score: Number(hit.score) || 0,
            keywordScore: 0,
            semanticScore: Number(hit.score) || 0,
            retrieval: "semantic",
          };
        })
        .filter(Boolean);
    } catch (_) {
      return [];
    }
  }

  async function retrieve(query, replyLang, intent) {
    const baseTokens = tokenize(query);
    intent.useTopicMemory = looksLikeFollowUp(query, baseTokens);
    const keywordRows = retrieveKeyword(query, replyLang, intent);
    const semanticRows = await retrieveSemantic(query, replyLang, intent);

    let picked;
    if (semanticRows.length) {
      picked = mergeHybrid(keywordRows, semanticRows, replyLang, intent);
    } else {
      // Graceful fallback when embeddings/Worker unavailable
      picked = selectContext(
        keywordRows.map((r) => ({ ...r, retrieval: "keyword" })),
        replyLang,
        intent
      );
    }

    if (picked[0]) lastTopic = picked[0].chunk.topic;
    return picked;
  }

  function shapeAnswer(parts, replyLang, intent) {
    let text = parts.join("\n\n");
    const limits = { quick: 520, recruiter: 780, interview: 900, detailed: 1050, case: 1300 };
    const max = limits[intent.depth] || 1050;
    if (text.length > max) {
      text = text.slice(0, max);
      const at = Math.max(text.lastIndexOf(". "), text.lastIndexOf("。"), text.lastIndexOf("۔"));
      if (at > 280) text = text.slice(0, at + 1);
    }

    if (intent.modes.includes("technical") && intent.depth === "case" && parts.length > 1) {
      const labels = replyLang === "ar"
        ? ["نظرة عامة", "المنهج التقني", "التقنيات", "التنفيذ", "النتائج"]
        : ["Overview", "Technical approach", "Technologies", "Implementation", "Results"];
      const structured = parts.slice(0, labels.length).map((p, i) => `${labels[i]}: ${p}`).join("\n\n");
      return structured.length < text.length * 1.35 ? structured : text;
    }
    return text;
  }

  function composeFromChunks(rows, replyLang, intent) {
    if (!rows.length) return COPY[replyLang].unknown;
    // Prefer chunks matching reply language; if only other language exists, still use them
    const ordered = rows
      .slice()
      .sort((a, b) => {
        const aMatch = a.chunk.lang === replyLang ? 1 : 0;
        const bMatch = b.chunk.lang === replyLang ? 1 : 0;
        return bMatch - aMatch;
      });
    const parts = ordered.map((row) => row.chunk.text.trim());
    let text = shapeAnswer(parts, replyLang, intent);

    // Soft lead-in for concise professional answers
    if (intent.modes.includes("recruiter") && intent.depth === "quick" && replyLang === "en") {
      text = text.replace(/^Manar Alharbi is/, "In short, Manar Alharbi is");
    }
    return text;
  }

  function normalizeSuggestKey(text) {
    return String(text || "")
      .normalize("NFC")
      .replace(/\u0640/g, "")
      .replace(/[؟?!.،,;:"""'']/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase();
  }

  function suggestedAnswer(query, replyLang) {
    const pack = COPY[replyLang] || {};
    const professional = professionalPack(replyLang);
    const maps = [
      pack.suggestionAnswers || {},
      professional.suggestionAnswers || {},
    ];
    const key = normalizeSuggestKey(query);
    if (!key) return null;
    for (const map of maps) {
      for (const [q, a] of Object.entries(map)) {
        if (normalizeSuggestKey(q) === key) return a;
      }
    }
    const suggestionLists = [
      pack.suggestions || [],
      professional.suggestions || [],
    ];
    for (let i = 0; i < suggestionLists.length; i += 1) {
      const map = maps[i] || {};
      for (const q of suggestionLists[i]) {
        if (normalizeSuggestKey(q) === key && map[q]) return map[q];
      }
    }
    return null;
  }

  function identityAnswer(query, replyLang) {
    const tokens = tokenize(query);
    const aboutAssistant = tokens.some((t) => ["anura", "أنورا", "you", "yourself", "اسمك", "منو"].includes(t))
      && !tokens.some((t) => ["manar", "منار"].includes(t));
    if (!aboutAssistant) return null;
    if (!/anura|أنورا|who are you|من أنت|مين انت|ما اسمك|what('s| is) your name/i.test(query)) return null;
    return replyLang === "ar"
      ? "أنا أنورا، المساعدة الذكية لمعرض أعمال منار الحربي. أقدر أساعدك تستكشف تعليمها وخبراتها ومهاراتها ومشاريعها من الوثائق المتاحة في هذا الموقع."
      : "I’m Anura, Manar Alharbi’s AI portfolio companion. I help visitors explore her education, experience, skills, and projects using the documentation on this site.";
  }

  async function callLlmWorker(apiUrl, payload) {
    const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = controller ? window.setTimeout(() => controller.abort(), 28000) : null;
    try {
      const res = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: controller ? controller.signal : undefined,
      });
      let data = null;
      try {
        data = await res.json();
      } catch (_) {
        data = null;
      }
      return { ok: res.ok, status: res.status, data };
    } finally {
      if (timer) window.clearTimeout(timer);
    }
  }

  async function answerQuestion(query, replyLang) {
    await knowledgeReady;

    if (isGpaQuery(query)) {
      return replyLang === "ar"
        ? (knowledge.privacy?.gpa_refuse_ar || GPA_AR)
        : (knowledge.privacy?.gpa_refuse_en || GPA_EN);
    }

    if (isLatestProjectQuery(query)) {
      return latestProjectAnswer(replyLang);
    }

    if (isOtherPersonQuery(query)) {
      return replyLang === "ar"
        ? (knowledge.privacy?.names_refuse_ar || NAMES_AR)
        : (knowledge.privacy?.names_refuse_en || NAMES_EN);
    }

    if (isGreetingQuery(query)) {
      return COPY[replyLang].greeting;
    }

    const identity = identityAnswer(query, replyLang);
    if (identity) return identity;

    // Exact welcome-suggestion answers (approved bilingual portfolio intros)
    const approved = suggestedAnswer(query, replyLang);
    if (approved) return approved;

    const intent = detectIntent(query, replyLang);
    const rows = await retrieve(query, replyLang, intent);
    const apiUrl = resolveApiUrl();

    // LLM path (preferred when Worker URL is configured)
    if (apiUrl) {
      if (!rows.length) return COPY[replyLang].unknown;

      try {
        const { ok, status, data } = await callLlmWorker(apiUrl, {
          query,
          lang: replyLang,
          intent,
          history: history.slice(-8),
          context: rows.map((r) => ({
            id: r.chunk.id,
            title: r.chunk.title,
            topic: r.chunk.topic,
            lang: r.chunk.lang,
            text: r.chunk.text,
            modes: r.chunk.modes || [],
            sources: r.chunk.sources || [],
            score: r.score,
            retrieval: {
              mode: r.retrieval || "hybrid",
              keywordScore: r.keywordScore || 0,
              semanticScore: r.semanticScore || 0,
            },
          })),
        });

        if (ok && data && data.answer) {
          return scrubPrivate(String(data.answer), replyLang);
        }

        if (status === 429) return COPY[replyLang].llmRateLimited;

        // Worker may return a grounded privacy/missing answer with non-2xx rarely;
        // only accept answers on OK. Otherwise surface a clear failure — do not
        // silently stitch chunks and present them as an LLM reply.
        return COPY[replyLang].llmUnavailable;
      } catch (_) {
        return COPY[replyLang].llmUnavailable;
      }
    }

    // Offline / not-yet-configured degraded path: verified chunk notes only.
    // This is NOT LLM generation.
    if (!rows.length) return COPY[replyLang].unknown;
    const note = COPY[replyLang].llmNotConfigured;
    const assembled = scrubPrivate(composeFromChunks(rows, replyLang, intent), replyLang);
    return `${note}\n\n${assembled}`;
  }

  function scrubPrivate(text, replyLang) {
    if (!text) return text;
    let out = text.replace(/\bGPA\b\s*[:-]?\s*\d+(\.\d+)?/gi, "")
      .replace(/المعدل\s*[:-]?\s*\d+(\.\d+)?/gi, "")
      .replace(/\b4\.88\b/g, "");

    // Strip unauthorized personal names if any slip through retrieval/generation
    BLOCKED_NAMES.concat(knowledge.privacy?.blocked_names || []).forEach((name) => {
      if (!name || name.length < 3) return;
      const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      out = out.replace(new RegExp(escaped, "gi"), "");
    });
    out = out.replace(/\b(?:Dr\.|Prof\.|Ms\.|Mr\.|Mrs\.)\s+[A-Z][a-z]+(?:\s+[A-Z][a-z]+){0,3}\b/g, "");

    if (/gpa|المعدل|4\.88/i.test(out) && isGpaQuery(out)) {
      return replyLang === "ar" ? GPA_AR : GPA_EN;
    }
    // If scrubbing removed a blocked name that was the substance of the answer, refuse
    if (BLOCKED_NAMES.some((n) => text.toLowerCase().includes(String(n).toLowerCase()))) {
      return replyLang === "ar"
        ? (knowledge.privacy?.names_refuse_ar || NAMES_AR)
        : (knowledge.privacy?.names_refuse_en || NAMES_EN);
    }
    return out.replace(/[ \t]{2,}/g, " ").replace(/(?:,\s*){2,}/g, ", ").trim();
  }

  function harvestProjects() {
    if (!Array.isArray(window.projects)) return [];
    const extra = [];
    window.projects.forEach((p, i) => {
      const metrics = p.metrics
        ? ` Evaluation: ${p.metrics.summary || ""} ${(p.metrics.stats || [])
            .map((s) => `${s.label} ${s.value}`)
            .join("; ")}.`
        : "";
      const topic = (p.title || "project").toLowerCase().includes("khotaa")
        ? "khotaa"
        : (p.title || "project").toLowerCase().split(/[\s—-]+/)[0];
      extra.push({
        id: `live-project-${i}-en`,
        lang: "en",
        topic,
        modes: ["recruiter", "technical", "storytelling"],
        title: p.title,
        keywords: [p.title, ...(p.tags || []), p.badge || "", p.category || ""].filter(Boolean),
        text: `${p.title} (${p.date || ""}). ${p.badge || ""}. ${p.desc || ""}${metrics} Technologies: ${(p.tags || []).join(", ")}.`,
      });
    });
    return extra;
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  async function loadSupplementalChunks() {
    // Extensibility: optional manifest listing extra chunk files for future docs
    const extras = [];
    try {
      const res = await fetch(asset("anura/chunks/index.json"));
      if (!res.ok) return extras;
      const index = await res.json();
      const files = Array.isArray(index.files) ? index.files : [];
      for (const file of files) {
        try {
          const fr = await fetch(asset(`anura/chunks/${file}`));
          if (!fr.ok) continue;
          const data = await fr.json();
          const list = Array.isArray(data) ? data : data.chunks || [];
          extras.push(...list);
        } catch (_) {}
      }
    } catch (_) {}
    return extras;
  }

  async function loadKnowledge() {
    try {
      const res = await fetch(asset("anura/knowledge.json?v=kb18"));
      if (res.ok) knowledge = await res.json();
    } catch (_) {
      knowledge = { chunks: [] };
    }
    try {
      const sres = await fetch(asset("anura/sources.json?v=kb15"));
      if (sres.ok) sourcesManifest = await sres.json();
    } catch (_) {}

    const supplemental = await loadSupplementalChunks();
    knowledge.chunks = (knowledge.chunks || [])
      .concat(supplemental)
      .concat(harvestProjects());

    // Runtime privacy scrub for any future supplemental text
    knowledge.chunks = knowledge.chunks.map((chunk) => {
      let text = String(chunk.text || "");
      text = text
        .replace(/\bGPA\b\s*[:-]?\s*\d+(\.\d+)?/gi, "")
        .replace(/المعدل\s*[:-]?\s*\d+(\.\d+)?/gi, "")
        .replace(/\b4\.88\b/g, "")
        .replace(/\b2206712\b/g, "")
        .replace(/\+966[\d\s-]+/g, "");
      BLOCKED_NAMES.concat(knowledge.privacy?.blocked_names || []).forEach((name) => {
        if (!name || name.length < 3) return;
        const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        text = text.replace(new RegExp(escaped, "gi"), "");
      });
      text = text.replace(/\b(?:Dr\.|Prof\.|Ms\.|Mr\.|Mrs\.)\s+[A-Z][a-z]+(?:\s+[A-Z][a-z]+){0,3}\b/g, "");
      return { ...chunk, text: text.replace(/\s{2,}/g, " ").trim() };
    }).filter((chunk) => chunk.text && !/\b4\.88\b/.test(chunk.text));
  }

  async function init() {
    reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Default UI language is English.
    // One-time reset clears older auto-detected Arabic preferences.
    try {
      const bootKey = "anura-lang-default-en-v1";
      if (!localStorage.getItem(bootKey)) {
        localStorage.setItem(bootKey, "1");
        localStorage.removeItem(STORAGE_LANG);
        localStorage.removeItem("manura-lang");
      }
      const saved = localStorage.getItem(STORAGE_LANG);
      lang = saved === "ar" || saved === "en" ? saved : "en";
    } catch (_) {
      lang = "en";
    }
    mount();

    // Keep FAB / ANURA chrome aligned with the portfolio language mode
    if (window.PortfolioI18n && typeof window.PortfolioI18n.onChange === "function") {
      const syncFromSite = (siteLang) => {
        if (siteLang === "ar" || siteLang === "en") setLang(siteLang);
      };
      window.PortfolioI18n.onChange(syncFromSite);
      if (typeof window.PortfolioI18n.getLang === "function") {
        syncFromSite(window.PortfolioI18n.getLang());
      }
    }

    knowledgeReady = loadKnowledge();
    await knowledgeReady;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
