/* Certifications — modal detail data (EN / AR). Cards stay compact. */
(function (global) {
  const L = (en, ar) => ({ en, ar });

  global.PortfolioCerts = [
    {
      id: "microsoft-power-bi-data-analyst",
      group: "professional",
      logo: "assets/microsoft-certified-associate-badge.svg",
      logoAlt: "Microsoft Certified: Power BI Data Analyst Associate",
      badgeSize: 80,
      issuer: L("Microsoft", "Microsoft"),
      cardIssuer: L("Microsoft", "Microsoft"),
      title: L(
        "Microsoft Certified: Power BI Data Analyst Associate",
        "شهادة Microsoft المعتمدة: محلل بيانات Power BI"
      ),
      cardTitle: L(
        "Microsoft Certified: Power BI Data Analyst Associate",
        "شهادة Microsoft المعتمدة: محلل بيانات Power BI"
      ),
      type: L("Professional Certification", "شهادة مهنية"),
      status: L("Completed", "مكتمل"),
      topicsTitle: L("Skills Covered", "المهارات المشمولة"),
      topics: [
        L("Data Preparation & Transformation", "تجهيز البيانات وتحويلها"),
        L("Data Cleaning", "تنظيف البيانات"),
        L("Data Modeling", "نمذجة البيانات"),
        L("DAX (Data Analysis Expressions)", "DAX (تعبيرات تحليل البيانات)"),
        L("Power Query", "Power Query"),
        L("Data Visualization", "تصور البيانات"),
        L("Interactive Dashboard Development", "تطوير لوحات المعلومات التفاعلية"),
        L("Data Analysis & Exploration", "تحليل البيانات واستكشافها"),
        L("Report Design & Development", "تصميم التقارير وتطويرها"),
        L("Power BI Service", "Power BI Service"),
        L("Workspace Management", "إدارة مساحات العمل"),
        L("Row-Level Security (RLS)", "الأمان على مستوى الصفوف (RLS)"),
      ],
      link: {
        url: "https://learn.microsoft.com/api/credentials/share/en-us/manaralharbi-3208/562DFB583A11D247?sharingId=FC1D0D45DAE72610",
        label: L("View Credential", "عرض الشهادة"),
      },
    },
    {
      id: "nvidia-nca-genl",
      group: "professional",
      logo: "assets/badge.png",
      logoAlt: "NVIDIA Certified Associate: Generative AI LLMs",
      badgeSize: 80,
      issuer: L("NVIDIA", "NVIDIA"),
      cardIssuer: L("NVIDIA", "NVIDIA"),
      title: L(
        "NVIDIA Certified Associate – Generative AI and LLMs (NCA-GENL)",
        "شهادة NVIDIA Certified Associate – Generative AI and LLMs (NCA-GENL)"
      ),
      cardTitle: L(
        "Certified Associate: Generative AI LLMs",
        "Certified Associate: Generative AI LLMs"
      ),
      type: L("Professional Certification", "شهادة مهنية"),
      status: L("Completed", "مكتمل"),
      description: L(
        "An associate-level certification validating foundational knowledge of generative AI and large language models, including the development, integration, and maintenance of AI-powered applications using NVIDIA technologies.",
        "شهادة بمستوى Associate تثبت المعرفة الأساسية بالذكاء الاصطناعي التوليدي والنماذج اللغوية الكبيرة، بما في ذلك تطوير تطبيقات مدعومة بالذكاء الاصطناعي ودمجها وصيانتها باستخدام تقنيات NVIDIA."
      ),
      topics: [
        L("Machine Learning and Neural Network Fundamentals", "أساسيات تعلم الآلة والشبكات العصبية"),
        L("Generative AI and Large Language Models", "الذكاء الاصطناعي التوليدي والنماذج اللغوية الكبيرة"),
        L("Prompt Engineering and Model Alignment", "هندسة الأوامر ومواءمة النماذج"),
        L("Data Analysis and Visualization", "تحليل البيانات وتصوّرها"),
        L("Data Preprocessing and Feature Engineering", "تهيئة البيانات وهندسة السمات"),
        L("Experimentation and Experiment Design", "التجريب وتصميم التجارب"),
        L("LLM Application Development, Integration, and Deployment", "تطوير تطبيقات النماذج اللغوية ودمجها ونشرها"),
        L("Python Libraries for LLMs", "مكتبات بايثون للنماذج اللغوية الكبيرة"),
      ],
      link: {
        url: "https://www.credly.com/badges/a54298cf-d8b7-4120-8a33-09445f338bd3/public_url",
        label: L("View Credential", "عرض الشهادة"),
      },
      official: {
        url: "https://www.nvidia.com/en-us/learn/certification/generative-ai-llm-associate/",
        label: L("Official Certification Page", "الصفحة الرسمية للشهادة"),
      },
    },
    {
      id: "samsung-sic-ai",
      group: "training",
      logo: "assets/sic-misk.png",
      logoAlt: "Misk Foundation × Saudi Leadership Society",
      logoWide: true,
      badgeSize: 120,
      issuer: L(
        "Samsung Innovation Campus × Misk Foundation",
        "Samsung Innovation Campus × مؤسسة مسك"
      ),
      cardIssuer: L("Samsung × Misk Foundation", "Samsung × مؤسسة مسك"),
      title: L(
        "Samsung Innovation Campus – AI Program",
        "برنامج Samsung Innovation Campus للذكاء الاصطناعي"
      ),
      cardTitle: L(
        "Samsung Innovation Campus AI Program",
        "برنامج Samsung Innovation Campus للذكاء الاصطناعي"
      ),
      type: L("Training Program", "برنامج تدريبي"),
      status: L("Completed", "مكتمل"),
      cohort: L("Cohort 2", "الدفعة ٢"),
      period: L("October 5 – December 5, 2026", "٥ أكتوبر – ٥ ديسمبر ٢٠٢٦"),
      hours: L("215 hours", "٢١٥ ساعة"),
      format: L("Online, instructor-paced", "عن بُعد بإشراف مدرب"),
      language: L("English", "الإنجليزية"),
      description: L(
        "An intensive AI program covering machine learning, data processing, deep learning, and generative AI, combining theoretical learning with hands-on exercises and a capstone project.",
        "برنامج مكثف في الذكاء الاصطناعي يغطي تعلم الآلة ومعالجة البيانات والتعلم العميق والذكاء الاصطناعي التوليدي، ويجمع بين التعلم النظري والتمارين العملية ومشروع تخرج تطبيقي."
      ),
      topics: [
        L("Supervised and Unsupervised Machine Learning", "تعلم الآلة الخاضع وغير الخاضع للإشراف"),
        L("Deep Learning and Generative Models", "التعلم العميق والنماذج التوليدية"),
        L("Natural Language Processing", "معالجة اللغات الطبيعية"),
        L("LLM Engineering", "هندسة النماذج اللغوية الكبيرة"),
        L("Python Data Processing and Visualization", "معالجة البيانات وتصوّرها بايثون"),
        L("Capstone Project", "مشروع التخرج"),
        L("Mathematics for Data Science", "الرياضيات لعلم البيانات"),
        L("Probability and Statistics", "الاحتمالات والإحصاء"),
        L("TensorFlow and Keras", "TensorFlow وKeras"),
      ],
      project: {
        slug: "arainsights",
        label: L("See the project", "الانتقال للمشروع"),
      },
      link: {
        url: "https://hub.misk.org.sa/programs/skills/samsung-innovation-campus-ai-program/",
        label: L("View Program Details", "عرض تفاصيل البرنامج"),
      },
    },
    {
      id: "sdaia-nvidia-llm",
      group: "training",
      logo: "assets/Sdaia.png",
      logoAlt: "SDAIA",
      badgeSize: 80,
      issuer: L(
        "SDAIA Generative AI Academy × NVIDIA",
        "أكاديمية سدايا للذكاء الاصطناعي التوليدي × NVIDIA"
      ),
      cardIssuer: L("SDAIA × NVIDIA", "سدايا × NVIDIA"),
      title: L(
        "Professional Training Program in Large Language Models",
        "البرنامج التدريبي المهني في النماذج اللغوية الكبيرة"
      ),
      cardTitle: L(
        "Professional Training Program in Large Language Models",
        "البرنامج التدريبي المهني في النماذج اللغوية الكبيرة"
      ),
      type: L("Professional Training Program", "برنامج تدريبي مهني"),
      status: L("Completed", "مكتمل"),
      period: L("June 28 – July 8, 2026", "٢٨ يونيو – ٨ يوليو ٢٠٢٦"),
      language: L("English", "الإنجليزية"),
      description: L(
        "A specialized training program covering deep learning, accelerated data science, transformer-based natural language processing, prompt engineering, and practical large language model application development.",
        "برنامج تدريبي متخصص يغطي التعلم العميق، وعلم البيانات المسرَّع، ومعالجة اللغات الطبيعية القائمة على المحوّلات، وهندسة الأوامر، وتطوير تطبيقات عملية للنماذج اللغوية الكبيرة."
      ),
      modules: [
        L(
          "Fundamentals of Deep Learning — June 28, 2026",
          "أساسيات التعلم العميق — ٢٨ يونيو ٢٠٢٦"
        ),
        L(
          "Fundamentals of Accelerating End-to-End Data Science — June 30, 2026",
          "أساسيات تسريع علم البيانات من البداية إلى النهاية — ٣٠ يونيو ٢٠٢٦"
        ),
        L(
          "Building Transformer-Based Natural Language Processing Applications — July 2, 2026",
          "بناء تطبيقات معالجة اللغات الطبيعية القائمة على المحوّلات — ٢ يوليو ٢٠٢٦"
        ),
        L(
          "Building LLM Applications with Prompt Engineering — July 6, 2026",
          "بناء تطبيقات النماذج اللغوية بهندسة الأوامر — ٦ يوليو ٢٠٢٦"
        ),
        L(
          "Rapid Application Development with Large Language Models — July 8, 2026",
          "التطوير السريع للتطبيقات باستخدام النماذج اللغوية الكبيرة — ٨ يوليو ٢٠٢٦"
        ),
      ],
      topics: [
        L("Deep Learning Fundamentals", "أساسيات التعلم العميق"),
        L("GPU-Accelerated Data Science", "علم البيانات المسرَّع بوحدة معالجة الرسوميات"),
        L("Transformer-Based NLP", "معالجة اللغات الطبيعية القائمة على المحوّلات"),
        L("Prompt Engineering", "هندسة الأوامر"),
        L("LLM Application Development", "تطوير تطبيقات النماذج اللغوية الكبيرة"),
      ],
    },
    {
      id: "sdaia-cv",
      group: "training",
      logo: "assets/Sdaia.png",
      logoAlt: "SDAIA",
      badgeSize: 80,
      issuer: L(
        "Saudi Data and AI Authority (SDAIA)",
        "الهيئة السعودية للبيانات والذكاء الاصطناعي (سدايا)"
      ),
      cardIssuer: L("SDAIA", "سدايا"),
      title: L("Computer Vision for Developers", "الرؤية الحاسوبية للمطوّرين"),
      cardTitle: L("Computer Vision for Developers", "الرؤية الحاسوبية للمطوّرين"),
      type: L(
        "Training Program / Hackathons & Challenges",
        "برنامج تدريبي / هاكاثونات وتحديات"
      ),
      status: L("Completed", "مكتمل"),
      period: L("March 5 – July 5, 2026", "٥ مارس – ٥ يوليو ٢٠٢٦"),
      description: L(
        "A practical program focused on developing and deploying computer vision solutions using the Ultralytics framework, covering image processing, model development, and the implementation of computer vision tasks.",
        "برنامج عملي يركّز على تطوير حلول الرؤية الحاسوبية ونشرها باستخدام إطار Ultralytics، ويغطي معالجة الصور وتطوير النماذج وتنفيذ مهام الرؤية الحاسوبية."
      ),
      topics: [
        L("Image Processing with OpenCV", "معالجة الصور باستخدام OpenCV"),
        L("Image Classification", "تصنيف الصور"),
        L("Object Detection", "كشف الأجسام"),
        L("Image Segmentation", "تجزئة الصور"),
        L("Multi-Object Tracking", "تتبّع الأجسام المتعددة"),
        L("Model Evaluation and Optimization", "تقييم النماذج وتحسينها"),
        L("Oriented Bounding Boxes (OBB)", "الصناديق المحيطة الموجَّهة (OBB)"),
        L("Pose Estimation", "تقدير الوضعية"),
        L("Practical Computer Vision Applications", "تطبيقات عملية في الرؤية الحاسوبية"),
      ],
      project: {
        slug: "crowdvision",
        label: L("See the project", "الانتقال للمشروع"),
      },
    },
    {
      id: "deeplearning-nn",
      group: "courses",
      logo: "assets/deep.png",
      logoAlt: "DeepLearning.AI",
      badgeSize: 60,
      issuer: L("DeepLearning.AI", "DeepLearning.AI"),
      title: L(
        "Neural Networks and Deep Learning",
        "Neural Networks and Deep Learning"
      ),
      cardTitle: L(
        "Neural Networks and Deep Learning",
        "Neural Networks and Deep Learning"
      ),
      type: L("Online Course", "دورة إلكترونية"),
      status: L("Completed", "مكتمل"),
      description: L(
        "A foundational course introducing neural networks and deep learning, covering neural network architectures, their training process, and the fundamentals of building deep learning models.",
        "دورة تأسيسية تقدّم الشبكات العصبية والتعلم العميق، وتغطي بُنى الشبكات العصبية وعملية تدريبها وأساسيات بناء نماذج التعلم العميق."
      ),
      topics: [
        L("Neural Networks", "الشبكات العصبية"),
        L("Deep Learning Fundamentals", "أساسيات التعلم العميق"),
        L("Neural Network Architectures", "بنى الشبكات العصبية"),
        L("Training Deep Learning Models", "تدريب نماذج التعلم العميق"),
      ],
      link: {
        url: "https://www.deeplearning.ai/courses/neural-networks-deep-learning",
        label: L("Visit Official Course", "زيارة الدورة الرسمية"),
      },
    },
    {
      id: "ibm-eda",
      group: "courses",
      logo: "assets/ibm.png",
      logoAlt: "IBM",
      badgeSize: 60,
      issuer: L("IBM", "IBM"),
      title: L(
        "Exploratory Data Analysis for Machine Learning",
        "Exploratory Data Analysis for Machine Learning"
      ),
      cardTitle: L(
        "Exploratory Data Analysis for Machine Learning",
        "Exploratory Data Analysis for Machine Learning"
      ),
      type: L("Online Course", "دورة إلكترونية"),
      status: L("Completed", "مكتمل"),
      platform: L("Coursera", "Coursera"),
      level: L("Intermediate", "متوسط"),
      structure: L("5 modules", "٥ وحدات"),
      estimated: L("1 week at 10 hours per week", "أسبوع واحد بمعدّل ١٠ ساعات أسبوعيًا"),
      description: L(
        "A practical course focused on preparing and exploring data for machine learning, including data retrieval, cleaning, exploratory analysis, feature engineering, and statistical analysis.",
        "دورة عملية تركّز على إعداد البيانات واستكشافها لتعلّم الآلة، بما في ذلك استرجاع البيانات وتنظيفها والتحليل الاستكشافي وهندسة السمات والتحليل الإحصائي."
      ),
      topics: [
        L("Data Retrieval from Multiple Sources", "استرجاع البيانات من مصادر متعددة"),
        L("Data Cleaning and Missing Values", "تنظيف البيانات والقيم المفقودة"),
        L("Outlier Detection and Treatment", "كشف القيم الشاذة ومعالجتها"),
        L("Exploratory Data Analysis and Visualization", "التحليل الاستكشافي وتصوّر البيانات"),
        L("Feature Engineering", "هندسة السمات"),
        L("Feature Scaling and Transformation", "تحجيم السمات وتحويلها"),
        L("Statistical Analysis and Hypothesis Testing", "التحليل الإحصائي واختبار الفرضيات"),
      ],
      link: {
        url: "https://www.coursera.org/learn/ibm-exploratory-data-analysis-for-machine-learning",
        label: L("Visit Official Course", "زيارة الدورة الرسمية"),
      },
    },
    {
      id: "datacamp-powerbi",
      group: "courses",
      logo: "assets/datacampp.png",
      logoAlt: "DataCamp",
      badgeSize: 80,
      issuer: L("DataCamp", "DataCamp"),
      cardIssuer: L("DataCamp", "DataCamp"),
      title: L("Introduction to Power BI", "مقدمة إلى Power BI"),
      cardTitle: L("Introduction to Power BI", "Introduction to Power BI"),
      type: L("Online Course", "دورة إلكترونية"),
      status: L("Completed", "مكتمل"),
      collaboration: L("Microsoft", "Microsoft"),
      level: L("Beginner (Basic)", "مبتدئ"),
      duration: L("3 hours 30 minutes", "٣ ساعات و٣٠ دقيقة"),
      prerequisites: L("None", "لا توجد"),
      description: L(
        "A beginner-friendly, hands-on course introducing Microsoft Power BI and its core features. It covers data preparation, data modeling, report creation, and interactive data visualization.",
        "دورة تطبيقية للمبتدئين تقدم أساسيات استخدام Power BI، بدءًا من استيراد البيانات وتجهيزها وتحويلها، وصولًا إلى بناء نماذج البيانات وإنشاء التقارير والتصورات التفاعلية."
      ),
      topicsTitle: L("Key Topics", "المحاور"),
      topics: [
        L("Power BI Fundamentals and Interface", "أساسيات Power BI والتعرف على واجهته"),
        L("Data, Model, and Report Views", "واجهات البيانات والنموذج والتقرير"),
        L("Data Import and Preparation", "استيراد البيانات وتجهيزها"),
        L("Data Transformation using Power Query Editor", "تنظيف البيانات وتحويلها باستخدام Power Query"),
        L("Building Data Models and Understanding Relationships", "بناء نماذج البيانات وفهم العلاقات بين الجداول"),
        L("Creating and Formatting Data Visualizations", "إنشاء التصورات البيانية وتنسيقها"),
        L("Data Hierarchies and Drill-Down Analysis", "التسلسل الهرمي والتنقل بين مستويات البيانات"),
        L("Filters and Interactive Reports", "استخدام عوامل التصفية والتقارير التفاعلية"),
        L("Introduction to DAX and M Code", "مقدمة في DAX وM Code"),
        L("Power BI Service, Workspaces, and Dashboards", "خدمة Power BI ومساحات العمل ولوحات المعلومات"),
      ],
      learned: [
        L(
          "Navigate Power BI and understand its main components.",
          "التنقّل في Power BI وفهم مكوّناته الرئيسية."
        ),
        L(
          "Import, prepare, and transform datasets using Power Query.",
          "استيراد مجموعات البيانات وتجهيزها وتحويلها باستخدام Power Query."
        ),
        L(
          "Build data models and understand table relationships.",
          "بناء نماذج البيانات وفهم العلاقات بين الجداول."
        ),
        L(
          "Create interactive reports using visualizations, filters, and slicers.",
          "إنشاء تقارير تفاعلية باستخدام التصورات وعوامل التصفية ومقسمات العرض."
        ),
        L(
          "Understand the differences between DAX and M code.",
          "فهم الفروق بين DAX وM Code."
        ),
      ],
      link: {
        url: "https://www.datacamp.com/courses/introduction-to-power-bi",
        label: L("Visit Official Course", "زيارة الدورة الرسمية"),
      },
    },
  ];
})(typeof window !== "undefined" ? window : globalThis);
