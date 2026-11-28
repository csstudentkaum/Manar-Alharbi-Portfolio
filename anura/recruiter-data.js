/* ANURA Recruiter Mode — bilingual welcome + 5 suggested Q&A */
(function (global) {
  global.ANURA_RECRUITER = {
    en: {
      label: "Recruiter Mode",
      labelSub: "Explore Manar's professional profile",
      exitLabel: "Exit Recruiter Mode",
      activeTitle: "Recruiter Mode · Discover Manar's Tech Journey",
      modeBadge: "Recruiter Mode",
      welcomeTitle: "Explore Manar's Professional Profile",
      welcomeDesc:
        "Discover Manar's academic background, technical skills, key projects, and practical experience, and explore how her background aligns with different career opportunities.",
      intro:
        "Welcome! I'm ANURA, and I can help you explore Manar's professional and technical background.\n\nFrom her academic foundation and technical skills to the projects she has worked on and the challenges she has tackled, I can highlight her strengths, practical experience, and potential career fit.\n\nAsk me about any aspect of her experience, or share a job description to explore how well it aligns with her background.",
      suggestions: [
        "What value could Manar bring to a technical team?",
        "Which projects demonstrate her ability to apply her technical skills?",
        "What distinguishes Manar as a recent graduate?",
      ],
      suggestionFollowUps: {
        "What value could Manar bring to a technical team?": [
          "How could a team benefit from Manar's background in AI and Software Development?",
          "What strengths could Manar bring to a technical team?",
          "How could Manar contribute to developing new technical solutions?",
        ],
        "Which projects demonstrate her ability to apply her technical skills?": [
          "Which project best demonstrates Manar's AI skills?",
          "How has Manar applied her technical skills in practical projects?",
          "What were her main contributions to team projects?",
        ],
        "What distinguishes Manar as a recent graduate?": [
          "Which technical skills distinguish Manar?",
          "How does her experience combine application development and AI?",
          "Which technical roles align with her background?",
        ],
      },
      suggestionAnswers: {
        "What value could Manar bring to a technical team?":
          "Manar brings a multidisciplinary technical background spanning Artificial Intelligence, Software Engineering, and Data Analytics. This allows her to approach technical challenges from different perspectives and contribute to the development of integrated solutions.\n\nHer experience goes beyond studying AI concepts. She has worked on practical tasks involving data preparation, model experimentation and evaluation, as well as web and mobile application development and backend integration.\n\nHer project experience, including leading the team behind KHOTAA, also demonstrates collaboration, responsibility, and involvement in technical decision-making.\n\nShe can bring a diverse technical foundation, adaptability across different areas, and a strong willingness to learn and contribute to practical engineering solutions.",
        "How does Manar's experience combine AI and Software Engineering?":
          "Manar's background combines the development of intelligent solutions with the engineering of applications and systems that can put those solutions into practice.\n\nIn AI, she has worked on projects involving Deep Learning, Computer Vision, and Natural Language Processing. Her experience includes image classification, object detection, image segmentation, and Arabic sentiment analysis.\n\nOn the Software Engineering side, she has experience developing web and mobile applications using technologies such as Angular, Ionic, and Flutter, alongside REST API integration, Firebase, and backend services.\n\nThis combination is particularly evident in KHOTAA, a smart healthcare system integrating AI and Computer Vision with a mobile application and simulated sensor data.\n\nHer multidisciplinary background provides a foundation for roles that require both an understanding of AI and the ability to contribute to the software systems built around it.",
        "Which projects demonstrate her ability to apply her technical skills?":
          "Manar has worked on several projects that demonstrate how she applies her technical knowledge across different areas. Some of the most relevant examples include:\n\n1. KHOTAA – Smart Diabetic Foot Shield\nA smart healthcare system designed to support diabetic foot monitoring by combining IoT, AI, and digital healthcare. Manar led the team and contributed to developing, integrating, and testing system components. She also compared different Deep Learning models and selected EfficientNetV2-S for foot-condition classification. Sensor readings and data flow were tested through simulation.\n\n2. Metropolitan Museum of Art Application\nDeveloped during her training at SAUDIA using Angular, Ionic, and TypeScript. Her work involved frontend development and REST API integration, demonstrating practical exposure to web and mobile application development.\n\n3. Skin Lesion Analysis\nA Computer Vision project involving skin lesion analysis through image classification, object detection, and segmentation, using models including ResNet50, YOLOv8, and SegFormer.\n\n4. AraInsights — Intelligent Arabic Review Analytics for Business Insights\nAn AI Capstone Project in the Samsung Innovation Campus (SIC × Misk). AraInsights is an AI-powered platform concept for analyzing Arabic customer reviews with NLP and Small Language Models (Qwen 2.5 3B and Gemma 4 E2B, fine-tuned with SFT and LoRA). Documented experiments used binary Positive/Negative classification on 5,000 reviews. Manar contributed additional data cleaning during experimentation, model training and evaluation, and backend responsibilities, and published the fine-tuned Gemma model on Hugging Face Hub (Manarbhhh/arainsights-gemma4-sentiment-lora). The broader vision connects classification results to an LLM for business recommendations; the full platform is still under development.\n\n5. ShipSmart\nA shipment management and tracking application. Manar contributed to frontend and backend development using PHP, MySQL, and JavaScript, with integration of the TrackingMore API.\n\nTogether, these projects demonstrate her ability to apply technical knowledge to different problems and contribute to the implementation of practical software and AI solutions.",
        "What distinguishes Manar as a recent graduate?":
          "What distinguishes Manar as a recent graduate is the combination of strong academic achievement and practical project experience across multiple technical disciplines.\n\nShe graduated in Computer Science with an Artificial Intelligence specialization from King Abdulaziz University, earning First-Class Honours. Her background spans AI, Software Engineering, and Data Analytics.\n\nBeyond her academic studies, she has worked on diverse projects involving application development, Deep Learning model experimentation and evaluation, data analysis, and Natural Language Processing.\n\nHer role as the team leader of KHOTAA, alongside her technical contributions, also demonstrates initiative, responsibility, and the ability to work collaboratively.\n\nThis combination of academic strength, practical exposure, and technical versatility provides a solid foundation for the beginning of her professional career.",
        "Which job titles best align with her technical background?":
          "Based on Manar's specialization, skills, and project experience, her background aligns with several early-career technical paths, including:\n\nArtificial Intelligence:\n• Junior AI Engineer\n• Junior Machine Learning Engineer\n• Junior Computer Vision Engineer\n• Junior NLP Engineer\n\nSoftware Engineering and Application Development:\n• Junior Software Engineer\n• Frontend Developer\n• Junior Web Developer\n• Junior Application Developer\n\nData and Analytics:\n• Junior Data Analyst\n• Junior BI Analyst\n\nThe level of alignment depends on each position's specific requirements. Some roles may require deeper specialization or particular professional experience. However, Manar's multidisciplinary foundation provides a basis for pursuing suitable graduate and entry-level opportunities.",
        "How could a team benefit from Manar's background in AI and Software Development?":
          "Manar's experience combines AI and Software Development, allowing her to understand different parts of a technical solution. She has worked on model development as well as application development and integration, helping her collaborate with multidisciplinary teams.",
        "What strengths could Manar bring to a technical team?":
          "Manar brings a diverse technical background, practical experience across different projects, and experience leading her graduation project team. She is also comfortable learning and exploring new tools and technologies based on project needs.",
        "How could Manar contribute to developing new technical solutions?":
          "Manar can contribute to multiple stages of solution development, from understanding the problem and working on a suitable model or application to integrating components, testing, and improving the solution. Her varied experience allows her to approach challenges from different angles.",
        "Which project best demonstrates Manar's AI skills?":
          "AraInsights demonstrates Manar's experience in AI and Natural Language Processing through training, testing, and comparing Small Language Models. KHOTAA also shows how she applied AI to image analysis as part of a larger system.",
        "How has Manar applied her technical skills in practical projects?":
          "Manar has applied her skills across several areas. In AraInsights, she worked on training language models; in KHOTAA, she contributed to a system combining sensors and AI; and she also helped develop applications and platforms such as the Metropolitan Museum of Art app and ShipSmart.",
        "What were her main contributions to team projects?":
          "One of her key contributions was leading the KHOTAA team and participating in system development, integration, and testing. She also worked on comparing AI models and selecting the most suitable one for the project.",
        "Which technical skills distinguish Manar?":
          "Manar's technical skills span Python and AI model development, Computer Vision, Natural Language Processing, and web and mobile application development using technologies such as Angular, Ionic, and Flutter.",
        "How does her experience combine application development and AI?":
          "Manar has worked on projects involving intelligent model development as well as application development and service integration. KHOTAA is one example that brings sensors, applications, and AI together in one system.",
        "Which technical roles align with her background?":
          "Manar's background aligns with roles in Software Development, Frontend Engineering, web and mobile application development, Artificial Intelligence, and Data Analytics, especially positions that combine application development with AI.",
      },
    },
    ar: {
      label: "مسؤولو التوظيف",
      labelSub: "تعرّف على منار مهنيًا",
      exitLabel: "الخروج من وضع مسؤولي التوظيف",
      activeTitle: "وضع مسؤولي التوظيف · اكتشف رحلة منار التقنية",
      modeBadge: "مسؤولو التوظيف",
      welcomeTitle: "اكتشف الجانب المهني والتقني لمنار",
      welcomeDesc:
        "تعرّف على خلفية منار الأكاديمية، مهاراتها التقنية، أبرز مشاريعها، وتجاربها العملية، ومدى توافق خلفيتها مع الفرص الوظيفية المختلفة.",
      intro:
        "أهلًا، أنا أنورا. أقدر أساعدك تتعرّف على منار من ناحية مهنية وتقنية.\n\nمن خلفيتها الأكاديمية ومهاراتها، إلى المشاريع اللي اشتغلت عليها والتحديات التقنية اللي واجهتها، أقدر أوضح لك نقاط قوتها وتجربتها العملية والمجالات المناسبة لخلفيتها.\n\nاسألني عن أي جانب من تجربتها، أو شارك وصفًا وظيفيًا وأساعدك في تقييم مدى توافقه مع مؤهلاتها.",
      suggestions: [
        "إيش القيمة اللي ممكن تضيفها منار لفريق تقني؟",
        "إيش المشاريع اللي تثبت قدرتها على تطبيق مهاراتها عمليًا؟",
        "إيش المهارات والخبرات اللي تميز منار كحديثة تخرج؟",
      ],
      suggestionFollowUps: {
        "إيش القيمة اللي ممكن تضيفها منار لفريق تقني؟": [
          "كيف ممكن تستفيد الفرق من خلفية منار في الذكاء الاصطناعي وتطوير البرمجيات؟",
          "إيش نقاط القوة اللي ممكن تضيفها منار للفريق؟",
          "كيف ممكن تساهم منار في تطوير حلول تقنية جديدة؟",
        ],
        "إيش المشاريع اللي تثبت قدرتها على تطبيق مهاراتها عمليًا؟": [
          "أي مشروع يوضح مهارات منار في الذكاء الاصطناعي بشكل أكبر؟",
          "كيف طبّقت منار مهاراتها التقنية في مشاريع عملية؟",
          "إيش أبرز مساهماتها في المشاريع الجماعية؟",
        ],
        "إيش المهارات والخبرات اللي تميز منار كحديثة تخرج؟": [
          "إيش أكثر المهارات التقنية اللي تميز منار؟",
          "كيف تجمع خبرتها بين تطوير التطبيقات والذكاء الاصطناعي؟",
          "إيش نوع الأدوار التقنية اللي تتناسب مع خلفيتها؟",
        ],
      },
      suggestionAnswers: {
        "إيش القيمة اللي ممكن تضيفها منار لفريق تقني؟":
          "منار لديها خلفية تقنية تجمع بين الـ AI و Software Engineering وتحليل البيانات، وهذا يساعدها على فهم المشكلات التقنية من أكثر من زاوية والمساهمة في تطوير حلول متكاملة.\n\nتجربتها لا تقتصر على دراسة مفاهيم الـ AI؛ فقد عملت على إعداد البيانات، وتجربة النماذج وتقييمها، بالإضافة إلى تطوير تطبيقات الويب والجوال وربطها بالخدمات الخلفية.\n\nوتجربتها في المشاريع، ومنها قيادتها لفريق مشروع خُطى، تعكس قدرتها على التعاون وتحمل المسؤولية والمشاركة في القرارات التقنية.\n\nيمكنها أن تضيف للفريق أساسًا تقنيًا متنوعًا، ومرونة في التعامل مع مجالات مختلفة، واستعدادًا للتعلم والمساهمة في بناء حلول عملية.",
        "كيف تجمع خبرة منار بين الـ AI و Software Engineering؟":
          "خلفية منار تجمع بين تطوير حلول ذكية وبناء التطبيقات والأنظمة التي يمكن أن توظّف هذه الحلول عمليًا.\n\nفي مجال الـ AI، اشتغلت على مشاريع في Deep Learning و Computer Vision و Natural Language Processing، وشملت تجاربها تصنيف الصور واكتشاف الأجسام وتقسيم الصور وتحليل المشاعر باللغة العربية.\n\nوفي جانب Software Engineering، لديها تجربة في تطوير تطبيقات الويب والجوال باستخدام تقنيات مثل Angular و Ionic و Flutter، مع التعامل مع REST APIs و Firebase والخدمات الخلفية.\n\nويظهر الجمع بين المجالين بوضوح في مشروع خُطى، الذي يدمج الـ AI و Computer Vision مع تطبيق جوال وبيانات حساسات بالمحاكاة ضمن منظومة صحية ذكية.\n\nهذا التنوع يجعل خلفيتها مناسبة للفرص التي تتطلب فهمًا للـ AI وقدرة على المساهمة في تطوير الأنظمة والتطبيقات التي تستفيد منه.",
        "إيش المشاريع اللي تثبت قدرتها على تطبيق مهاراتها عمليًا؟":
          "منار اشتغلت على مجموعة مشاريع توضح قدرتها على تطبيق معرفتها التقنية في مجالات مختلفة، ومن أبرزها:\n\n1. خُطى (KHOTAA) – Smart Diabetic Foot Shield\nنظام صحي ذكي لمراقبة صحة أقدام مرضى السكري، يجمع بين IoT والـ AI والرعاية الصحية الرقمية. كانت منار قائدة الفريق، وشاركت في تطوير مكونات النظام وربطها واختبارها، وقارنت بين نماذج Deep Learning مختلفة واختارت EfficientNetV2-S لتصنيف حالات القدم. وتم اختبار قراءات الحساسات ومسار البيانات عن طريق المحاكاة.\n\n2. Metropolitan Museum of Art Application\nاشتغلت عليه خلال تدريبها في الخطوط السعودية، باستخدام Angular و Ionic و TypeScript، مع تطوير الواجهات والتعامل مع REST APIs. ويعكس تجربتها في تطوير تطبيقات الويب والجوال ضمن بيئة تدريب عملية.\n\n3. Skin Lesion Analysis\nمشروع في Computer Vision لتحليل الآفات الجلدية، استخدمت فيه نماذج مختلفة لمهام تصنيف الصور واكتشافها وتقسيمها، منها ResNet50 و YOLOv8 و SegFormer.\n\n4. AraInsights — Intelligent Arabic Review Analytics for Business Insights\nمشروع Capstone في الذكاء الاصطناعي ضمن Samsung Innovation Campus (SIC × Misk). فكرة المنصة تحليل مراجعات العملاء بالعربية باستخدام NLP ونماذج لغوية صغيرة (Qwen 2.5 3B و Gemma 4 E2B مع SFT و LoRA). التجارب الموثّقة كانت تصنيفًا ثنائيًا Positive/Negative على 5,000 مراجعة. ساهمت منار في تنظيف بيانات إضافي أثناء التجارب، وتدريب النماذج وتقييمها، ومسؤوليات Backend، ونشر نموذج Gemma المضبوط على Hugging Face Hub (Manarbhhh/arainsights-gemma4-sentiment-lora). التصور الأوسع يربط نتائج التصنيف بـ LLM لتوصيات الأعمال، والمنصة المتكاملة لا تزال قيد التطوير.\n\n5. ShipSmart\nتطبيق لإدارة وتتبع الشحنات، ساهمت فيه منار في تطوير الواجهات والوظائف الخلفية باستخدام PHP و MySQL و JavaScript، مع التكامل مع TrackingMore API.\n\nهذه المشاريع توضح تنوع خبرة منار بين الـ AI و Software Engineering، وقدرتها على الانتقال من فهم المشكلة إلى المساهمة في تنفيذ حل تقني.",
        "إيش المهارات والخبرات اللي تميز منار كحديثة تخرج؟":
          "ما يميز منار كحديثة تخرج أنها تجمع بين التحصيل الأكاديمي والتجربة التطبيقية في أكثر من مجال تقني.\n\nهي خريجة علوم حاسب بتخصص الـ AI من جامعة الملك عبدالعزيز، وحاصلة على مرتبة الشرف الأولى، ولديها خلفية تجمع بين الـ AI و Software Engineering وتحليل البيانات.\n\nإلى جانب الجانب الأكاديمي، اشتغلت على مشاريع متنوعة شملت تطوير التطبيقات، وتجربة نماذج Deep Learning وتقييمها، وتحليل البيانات، و Natural Language Processing.\n\nكذلك قيادتها لفريق مشروع خُطى مع مشاركتها في الجوانب التقنية تعكس استعدادها لتحمل المسؤولية والعمل ضمن فريق.\n\nهذا المزيج من الأساس الأكاديمي والتجارب العملية والتنوع التقني يمنحها نقطة انطلاق جيدة لبناء مسيرتها المهنية والمساهمة في فرق تقنية حقيقية.",
        "إيش المسميات الوظيفية الأنسب لخلفيتها التقنية؟":
          "حسب تخصص منار ومهاراتها ومشاريعها، تتوافق خلفيتها مع عدة مسارات وظيفية في بداية مسيرتها المهنية، من أبرزها:\n\nالـ AI:\n• Junior AI Engineer\n• Junior Machine Learning Engineer\n• Junior Computer Vision Engineer\n• Junior NLP Engineer\n\nSoftware Engineering وتطوير التطبيقات:\n• Junior Software Engineer\n• Frontend Developer\n• Junior Web Developer\n• Junior Application Developer\n\nالبيانات والتحليلات:\n• Junior Data Analyst\n• Junior BI Analyst\n\nودرجة التوافق تختلف حسب متطلبات كل وظيفة؛ فبعض الأدوار تحتاج تخصصًا أعمق أو خبرة عملية محددة. لكن خلفية منار متعددة التخصصات تمنحها أساسًا للتقديم على الفرص المناسبة لمستواها، خصوصًا وظائف الخريجين والوظائف المبتدئة.",
        "كيف ممكن تستفيد الفرق من خلفية منار في الذكاء الاصطناعي وتطوير البرمجيات؟":
          "تجمع خبرة منار بين الذكاء الاصطناعي وتطوير البرمجيات، وهذا يتيح لها فهم جوانب مختلفة من الحل التقني. فقد عملت على تطوير النماذج، وفي الوقت نفسه لديها تجربة في بناء التطبيقات وربط مكوناتها، مما يساعدها على التعاون مع فرق متعددة التخصصات.",
        "إيش نقاط القوة اللي ممكن تضيفها منار للفريق؟":
          "من أبرز نقاط قوة منار تنوع خلفيتها التقنية، وتجربتها في مشاريع عملية مختلفة، إلى جانب خبرتها في قيادة فريق مشروع التخرج. كما أنها معتادة على التعلم وتجربة أدوات وتقنيات جديدة حسب احتياجات المشروع.",
        "كيف ممكن تساهم منار في تطوير حلول تقنية جديدة؟":
          "تقدر منار تساهم في مراحل متعددة من تطوير الحلول، بداية من فهم المشكلة، ثم العمل على النموذج أو التطبيق المناسب، وصولًا إلى ربط الأجزاء واختبارها وتحسينها. وتساعدها خبرتها المتنوعة على رؤية الحل من أكثر من زاوية.",
        "أي مشروع يوضح مهارات منار في الذكاء الاصطناعي بشكل أكبر؟":
          "يُعد AraInsights مثالًا واضحًا على خبرة منار في الذكاء الاصطناعي ومعالجة اللغات الطبيعية، من خلال تدريب النماذج اللغوية الصغيرة وتجربتها ومقارنة نتائجها. كما يوضح مشروع خُطى قدرتها على تطبيق الذكاء الاصطناعي في تحليل الصور ضمن نظام متكامل.",
        "كيف طبّقت منار مهاراتها التقنية في مشاريع عملية؟":
          "طبّقت منار مهاراتها في أكثر من مجال؛ ففي AraInsights عملت على تدريب النماذج اللغوية، وفي خُطى ساهمت في تطوير نظام يجمع بين المستشعرات والذكاء الاصطناعي، بينما شاركت في تطوير تطبيقات ومنصات مثل Metropolitan Museum of Art وShipSmart.",
        "إيش أبرز مساهماتها في المشاريع الجماعية؟":
          "من أبرز مساهماتها قيادة فريق مشروع خُطى، والمشاركة في تطوير مكونات النظام وربطها واختبارها، إلى جانب العمل على مقارنة نماذج الذكاء الاصطناعي واختيار الأنسب للمشروع.",
        "إيش أكثر المهارات التقنية اللي تميز منار؟":
          "تجمع مهارات منار بين Python وتطوير نماذج الذكاء الاصطناعي، والرؤية الحاسوبية ومعالجة اللغات الطبيعية، إلى جانب تطوير تطبيقات الويب والجوال باستخدام تقنيات مثل Angular وIonic وFlutter.",
        "كيف تجمع خبرتها بين تطوير التطبيقات والذكاء الاصطناعي؟":
          "جمعت منار بين المجالين من خلال مشاريع طورت فيها نماذج ذكية، وأخرى شاركت فيها في بناء التطبيقات وربطها بالخدمات والبيانات. ويظهر هذا الجمع بوضوح في مشروع خُطى، الذي يربط بين المستشعرات والتطبيقات والذكاء الاصطناعي.",
        "إيش نوع الأدوار التقنية اللي تتناسب مع خلفيتها؟":
          "تتناسب خلفية منار مع أدوار في تطوير البرمجيات والواجهات الأمامية، وتطوير تطبيقات الويب والجوال، والذكاء الاصطناعي وتحليل البيانات، خصوصًا الوظائف التي تجمع بين تطوير التطبيقات وتوظيف تقنيات الذكاء الاصطناعي.",
      },
    },
  };
})(typeof window !== "undefined" ? window : globalThis);
