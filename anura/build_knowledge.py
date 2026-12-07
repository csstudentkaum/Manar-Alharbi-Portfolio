#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
ANURA knowledge builder — regenerates knowledge.json from source-docs + sources.json.

Extensibility:
  1. Add a new extracted .txt under anura/source-docs/
  2. Register it in anura/sources.json with status "indexed"
  3. Add chunk templates in CHUNK_BUILDERS (or a future docs/<id>.chunks.json)
  4. Re-run: python3 anura/build_knowledge.py

Does NOT require rebuilding the chat UI.

After regenerating knowledge.json, refresh semantic vectors:
  node anura/build_embeddings.mjs --provider workers-ai
  # or --provider openai  (text-embedding-3-small; requires OpenAI credits)
Then: npx wrangler deploy  (from anura/)
"""
from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent
OUT = ROOT / "knowledge.json"
SOURCES = json.loads((ROOT / "sources.json").read_text(encoding="utf-8"))

# Scrub sensitive VALUES and unauthorized personal names from indexed text.
# Authorized person only: Manar Alharbi / منار الحربي (and Manar Abdullah Alharbi variants).
HARD_SCRUB = [
    re.compile(r"\bGPA\b\s*[:-]?\s*\d+(\.\d+)?", re.I),
    re.compile(r"المعدل\s*[:-]?\s*\d+(\.\d+)?"),
    re.compile(r"\b4\.88\b"),
    re.compile(r"\b2206712\b"),
    re.compile(r"\b2205046\b"),
    re.compile(r"\b2006010\b"),
    re.compile(r"\+966[\d\s\-]+"),
    re.compile(r"50\s*731\s*6914"),
    re.compile(r"Student\s*ID\s*[:-]?\s*\d+", re.I),
    re.compile(r"Report\s*Grade[^\n.]*", re.I),
]

# Unauthorized personal names found (or likely) in supplied documents.
# Sorted longer-first so full names are removed before partials.
BLOCKED_NAMES = sorted(
    [
        # KHOTAA teammates / supervisor
        "Reema Mohammed Alghamdi",
        "Reema Alghamdi",
        "Sara Saleh Alsalmi",
        "Sara Alsalmi",
        "Dr. Haneen Banjar",
        "Haneen Banjar",
        "ريما محمد الغامدي",
        "ريما الغامدي",
        "سارة صالح السلمي",
        "سارة السلمي",
        "د. حنين بنجار",
        "حنين بنجار",
        # Skin / course instructor
        "Dr. Arwa Basbrain",
        "Arwa Basbrain",
        "د. أروى بصبرين",
        "أروى بصبرين",
        # SAUDIA / academic acknowledgments
        "Dr. Kawthar Moria",
        "Kawthar Moria",
        "Ms. Mona Jammal",
        "Ms. Mona Jamal",
        "Mona Jammal",
        "Mona Jamal",
        "Mr. Majdi Shawosh",
        "Majdi Shawosh",
        "Ms. Renad Alzahrani",
        "Renad Alzahrani",
        "Mr. Mohammed Alshehri",
        "Mohammed Alshehri",
        "Ms. Ragdah Magboul",
        "Ragdah Magboul",
        "د. كوثر موريا",
        "كوثر موريا",
        "منى جمال",
        "مجدي شاوش",
        "رناد الزهراني",
        "محمد الشهري",
        "راقدة مقبول",
    ],
    key=len,
    reverse=True,
)

BLOCKED_NAME_PATTERNS = [re.compile(re.escape(n), re.I) for n in BLOCKED_NAMES]


def scrub_names(text: str) -> str:
    out = text
    for pat in BLOCKED_NAME_PATTERNS:
        out = pat.sub("", out)
    # Generic role+name patterns that may appear in future docs
    out = re.sub(
        r"\b(?:Dr\.|Prof\.|Ms\.|Mr\.|Mrs\.)\s+[A-Z][a-z]+(?:\s+[A-Z][a-z]+){0,3}\b",
        "",
        out,
    )
    # Do not strip Manar / Manar Alharbi if a generic pattern caught them
    # (Manar starts with M and could match Mr. — already excluded by Mr. only)
    out = re.sub(r"\s{2,}", " ", out)
    out = re.sub(r"\s+([.,;:])", r"\1", out)
    out = re.sub(r"(?:,\s*){2,}", ", ", out)
    out = re.sub(r"\band\s+and\b", "and", out, flags=re.I)
    return out.strip(" ,;")


def scrub(text: str) -> str:
    out = text
    for pat in HARD_SCRUB:
        out = pat.sub("", out)
    out = scrub_names(out)
    # Remove any residual GPA numeric disclosure sentences
    out = re.sub(r"[^.]*\bGPA\b\s*[:-]?\s*\d+[^.]*\.", "", out, flags=re.I)
    out = re.sub(r"\s{2,}", " ", out)
    out = re.sub(r"\s+([.,;:])", r"\1", out)
    return out.strip()


def chunk(
    id_: str,
    lang: str,
    topic: str,
    title: str,
    keywords: list[str],
    text: str,
    sources: list[str],
    modes: list[str],
) -> dict:
    return {
        "id": id_,
        "lang": lang,
        "topic": topic,
        "title": title,
        "keywords": keywords,
        "modes": modes,
        "sources": sources,
        "text": scrub(text),
    }


def build_chunks() -> list[dict]:
    c: list[dict] = []

    # ── Profile / CV ─────────────────────────────────────────────
    c.append(chunk(
        "profile-en", "en", "profile", "Personal profile",
        ["manar", "alharbi", "about", "who", "background", "bio", "summary", "graduate", "introduce", "yourself", "tell", "nlp"],
        "Who is Manar? Manar is a Computer Science graduate from King Abdulaziz University, specializing in Artificial Intelligence and graduating with First-Class Honours. She has a multidisciplinary background spanning Artificial Intelligence, Software Engineering, and Data Analytics, with hands-on project experience in web and mobile application development, AI model development, Computer Vision, Deep Learning, and Natural Language Processing (NLP). Throughout her academic journey and practical training, she has worked on diverse projects addressing real technical challenges, from data analysis and intelligent model development to integrating technical solutions into practical applications. She has also gained experience in teamwork, team leadership, and contributing to different stages of project development. What distinguishes Manar is her ability to connect different areas of technology and understand how intelligent solutions are built and applied. She is passionate about continuous learning and professional growth, with a strong interest in deepening her expertise in Artificial Intelligence. Do not list programming languages, frameworks, platforms, or tools in this profile answer — use the technical-skills chunk for stack questions.",
        ["cv-2026-11", "portfolio-live"],
        ["recruiter", "storytelling"],
    ))
    c.append(chunk(
        "profile-ar", "ar", "profile", "الملف الشخصي",
        ["منار", "الحربي", "خلفية", "نبذة", "خريجة", "عني", "عرفيني", "عرفني", "حدثيني", "مين", "nlp"],
        "مين منار؟ منار خريجة علوم حاسب من جامعة الملك عبدالعزيز، بتخصص الذكاء الاصطناعي، وحاصلة على مرتبة الشرف الأولى. تمتلك خلفية متعددة التخصصات تجمع بين الذكاء الاصطناعي وهندسة البرمجيات وتحليل البيانات، وطبّقت معرفتها من خلال مشاريع عملية في تطوير تطبيقات الويب والجوال، وبناء نماذج الذكاء الاصطناعي، والرؤية الحاسوبية، والتعلّم العميق، ومعالجة اللغات الطبيعية (NLP). خلال رحلتها الأكاديمية وتدريبها العملي، عملت على مشاريع متنوعة عالجت فيها تحديات تقنية حقيقية، بدءًا من تحليل البيانات وتطوير النماذج الذكية، وصولًا إلى دمج الحلول التقنية في تطبيقات عملية. كما اكتسبت خبرة في العمل الجماعي وقيادة الفرق والمساهمة في مختلف مراحل تطوير المشاريع. ما يميز منار هو قدرتها على الربط بين مجالات التقنية المختلفة، واهتمامها بفهم كيفية بناء الحلول الذكية وتطبيقها، إلى جانب شغفها المستمر بالتعلّم والتطور، وطموحها للتعمق أكثر في مجال الذكاء الاصطناعي. في إجابة التعريف هذي لا تُذكر لغات البرمجة أو الأطر أو الأدوات كقائمة — أسئلة التقنيات تُجاب من مقطع المهارات التقنية.",
        ["cv-2026-11", "portfolio-live"],
        ["recruiter", "storytelling"],
    ))

    c.append(chunk(
        "education-en", "en", "education", "Education",
        ["education", "university", "kau", "degree", "computer science", "jeddah", "honours", "honors", "graduate", "graduation", "specialization", "artificial intelligence"],
        "If asked about her degree: Manar Alharbi graduated with a Bachelor of Science in Computer Science from King Abdulaziz University in Jeddah, Saudi Arabia, in June 2026, specializing in Artificial Intelligence, with First-Class Honours. Study period: January 2021 – June 2026. Academic distinction: First-Class Honours. Numerical GPA, private grades, and transcripts are never disclosed by ANURA.",
        ["cv-2026-11"],
        ["recruiter"],
    ))
    c.append(chunk(
        "education-ar", "ar", "education", "التعليم",
        ["تعليم", "جامعة", "علوم الحاسب", "عبدالعزيز", "جدة", "شرف", "مرتبة", "تخصص", "ذكاء", "تخرج"],
        "لو سألت عن شهادتها: تخرجت منار في يونيو 2026 ببكالوريوس علوم الحاسب من جامعة الملك عبدالعزيز في جدة، مسار الذكاء الاصطناعي، وحصلت على مرتبة الشرف الأولى. فترة الدراسة من يناير 2021 إلى يونيو 2026. أنورا ما تفصح عن المعدل الرقمي ولا عن الدرجات الخاصة ولا كشف الدرجات.",
        ["cv-2026-11"],
        ["recruiter"],
    ))

    c.append(chunk(
        "skills-en", "en", "skills", "Technical skills",
        ["skills", "programming", "stack", "frontend", "python", "angular", "strongest", "evidence", "languages", "typescript", "flutter", "javascript", "tools", "technologies", "pytorch", "tensorflow", "nlp", "llm", "huggingface", "opencv"],
        "What programming languages, technologies, and tools does Manar work with? Manar has a diverse technical skill set spanning Artificial Intelligence, Machine Learning, Deep Learning, Computer Vision, Natural Language Processing (NLP), Large Language Models (LLMs), Data Analytics, and Software Development. Her AI toolkit includes PyTorch, TensorFlow, Keras, Scikit-learn, YOLO, OpenCV, and Hugging Face Transformers for NLP and language model workflows, including SLM fine-tuning (SFT, LoRA) evidenced by AraInsights with Qwen 2.5 3B and Gemma 4 E2B and a published Hugging Face model. For application development, she has worked with Angular, Ionic, Flutter, JavaScript, TypeScript, Python, and Java. Her data and integration skills include SQL, Power BI, Firebase, and REST APIs. Evidence notes: TensorFlow, Keras, PyTorch, and OpenCV appear in the skin-lesion deep-learning pipeline; YOLO in skin detection and CrowdVision crowd fall detection; Hugging Face Transformers/NLP and LLMs align with her Generative AI / LLM training and Arabic NLP/sentiment work; Angular, Ionic, TypeScript, Firebase, and REST APIs with SAUDIA/Metropolitan training; Flutter in KHOTAA’s software plan; SQL and Power BI from coursework/analytics practice. Do not invent extra NLP frameworks or claim equal mastery of every tool.",
        ["cv-2026-11", "saudia-2025", "khotaa-report-2025-12", "skin-cpcs432", "portfolio-live"],
        ["recruiter", "technical"],
    ))
    c.append(chunk(
        "skills-ar", "ar", "skills", "المهارات التقنية",
        ["مهارات", "برمجة", "تقنيات", "واجهات", "أدلة", "خبرة", "لغات", "أبرز", "أدوات", "pytorch", "tensorflow", "nlp", "llm"],
        "ما التقنيات ولغات البرمجة والأدوات اللي تستخدمها منار؟ منار تمتلك مجموعة متنوعة من المهارات التقنية التي تشمل الذكاء الاصطناعي، وتعلّم الآلة، والتعلّم العميق، والرؤية الحاسوبية، ومعالجة اللغات الطبيعية (NLP)، والنماذج اللغوية الكبيرة (LLMs)، بالإضافة إلى تطوير تطبيقات الويب والجوال وتحليل البيانات. في الذكاء الاصطناعي، تعاملت مع PyTorch وTensorFlow وKeras وScikit-learn، بالإضافة إلى YOLO وOpenCV للرؤية الحاسوبية، وHugging Face Transformers في مجال معالجة اللغات الطبيعية والنماذج اللغوية، بما فيها ضبط SLMs (SFT وLoRA) في AraInsights مع Qwen 2.5 3B وGemma 4 E2B ونشر نموذج على Hugging Face. وفي تطوير التطبيقات، استخدمت Angular وIonic وFlutter، إلى جانب JavaScript وTypeScript وPython وJava. أما في تحليل البيانات، فلديها خبرة في SQL وPower BI، بالإضافة إلى التعامل مع Firebase وواجهات REST APIs. الأدلة: TensorFlow وKeras وPyTorch وOpenCV في خط أنابيب آفات الجلد؛ YOLO في الكشف ومشروع CrowdVision؛ Hugging Face Transformers وNLP وLLMs مع تدريبها في الذكاء الاصطناعي التوليدي وعملها في فهم النصوص/تحليل المشاعر العربية؛ Angular وIonic وTypeScript وFirebase وREST APIs من تدريب السعودية ومتحف المتروبوليتان؛ Flutter من خطة «خطى»؛ وSQL وPower BI من التحليل والمقررات. لا تُختَرع أطر NLP إضافية ولا يُدّعى إتقان متساوٍ لكل أداة.",
        ["cv-2026-11", "saudia-2025", "khotaa-report-2025-12", "skin-cpcs432", "portfolio-live"],
        ["recruiter", "technical"],
    ))

    c.append(chunk(
        "certs-en", "en", "certifications", "Certifications and courses",
        ["certification", "nvidia", "sdaia", "ibm", "datacamp", "llm", "samsung", "misk", "course", "generative", "nca-genl"],
        "If asked about certifications or AI credentials: Completed certification — NVIDIA Certified Associate – Generative AI and LLMs (NCA-GENL), validity July 2026 through July 2028. Additional learning: Samsung Innovation Campus (SIC) — Misk Skills 2026 (Ongoing — not completed); Professional Training Program in Large Language Models (LLMs) — SDAIA Academy in partnership with NVIDIA; Computer Vision for Developers — SDAIA Academy; Neural Networks and Deep Learning — DeepLearning.AI; Exploratory Data Analysis for Machine Learning — IBM; Introduction to Power BI — DataCamp. Do not mark in-progress programs as completed, and do not invent extra credential dates.",
        ["cv-2026-11"],
        ["recruiter"],
    ))
    c.append(chunk(
        "certs-ar", "ar", "certifications", "الشهادات والدورات",
        ["شهادة", "شهادات", "nvidia", "سدايا", "دورات", "توليدي", "مكتملة", "جار"],
        "لو سألت عن شهاداتها: عندها شهادة مكتملة NVIDIA Certified Associate – Generative AI and LLMs (NCA-GENL)، صلاحيتها من يوليو 2026 إلى يوليو 2028. وعندها برامج ودورات ثانية: Samsung Innovation Campus مع Misk Skills 2026 (لسه جاري، مو مكتمل)، وبرنامج النماذج اللغوية الكبيرة من أكاديمية سدايا بالشراكة مع NVIDIA، والرؤية الحاسوبية للمطوّرين من سدايا، والشبكات العصبية والتعلم العميق من DeepLearning.AI، والتحليل الاستكشافي للبيانات لتعلم الآلة من IBM، ومقدمة Power BI من DataCamp. المهم: البرامج الجارية ما نعتبرها مكتملة، وما نخترع تواريخ أو شهادات زيادة.",
        ["cv-2026-11"],
        ["recruiter"],
    ))

    c.append(chunk(
        "contact-en", "en", "contact", "Contact",
        ["contact", "email", "linkedin", "github", "hire", "reach", "available", "opportunity", "portfolio"],
        "If asked how to contact Manar or whether she is open to opportunities: she is open to full-time roles, internships, and professional collaborations. Approved public contact details — Email: alharbiii.manar@gmail.com. LinkedIn: https://www.linkedin.com/in/manar-alharbiii. GitHub: https://github.com/csstudentkaum. Portfolio: this portfolio website. References and recommendation letters are available upon request. Phone numbers, student IDs, and other private identifiers are never disclosed by ANURA.",
        ["cv-2026-11", "portfolio-live"],
        ["recruiter"],
    ))
    c.append(chunk(
        "contact-ar", "ar", "contact", "التواصل",
        ["تواصل", "بريد", "لينكدإن", "github", "فرص", "متاحة", "معرض"],
        "لو تبي تتواصل معها أو تسأل إذا هي متاحة لفرص: منار منفتحة على دوام كامل، وتدريب، وتعاون مهني. تقدر تتواصل معها عبر البريد: alharbiii.manar@gmail.com، ولينكدإن: https://www.linkedin.com/in/manar-alharbiii، وGitHub: https://github.com/csstudentkaum، ومعرض أعمالها هو موقع المعرض هذا. المراجع وخطابات التوصية متاحة عند الطلب. أنورا ما تفصح عن رقم الجوال ولا أرقام الطلاب ولا أي معرّفات خاصة.",
        ["cv-2026-11", "portfolio-live"],
        ["recruiter"],
    ))

    # ── SAUDIA experience ────────────────────────────────────────
    c.append(chunk(
        "experience-saudia-en", "en", "experience", "SAUDIA cooperative training overview",
        ["experience", "saudia", "internship", "trainee", "cooperative", "airlines", "training", "agile", "scrum"],
        "If asked about her SAUDIA experience: Manar completed a Summer Training Program at SAUDIA Airlines within the Digital Products and Services department. The training covered Agile and Scrum methodologies, governance, UI/UX design using Figma, and frontend and application development with Angular, Ionic, TypeScript, Capacitor, Android Studio, GitHub, and Firebase. It provided practical exposure to software development workflows and collaboration in a professional environment. She applied this by building a Metropolitan Museum of Art mobile application with live API integration and interactive features. Do not mention how long the training lasted or any training start or end dates.",
        ["cv-2026-11", "saudia-2025"],
        ["recruiter", "storytelling"],
    ))
    c.append(chunk(
        "experience-saudia-ar", "ar", "experience", "التدريب التعاوني في الخطوط السعودية",
        ["خبرة", "السعودية", "تدريب", "تعاوني", "خطوط", "منتجات", "رقمية"],
        "لو سألت عن تجربتها في الخطوط السعودية: منار أكملت تدريب صيفي في إدارة المنتجات والخدمات الرقمية. وشمل التدريب منهجيات Agile وScrum، والحوكمة، وتصميم الواجهات وتجربة المستخدم بـ Figma، وتطوير الواجهات والتطبيقات بـ Angular وIonic وTypeScript وCapacitor وAndroid Studio وGitHub وFirebase. اللي استفادته عملياً: فهمت دورة تطوير البرمجيات والشغل داخل بيئة مهنية، وطبّقت هذا على تطبيق متحف المتروبوليتان مع ربط بيانات حية وميزات تفاعلية. أنورا ما تذكر طول فترة التدريب ولا تواريخ بدايته ونهايته.",
        ["cv-2026-11", "saudia-2025"],
        ["recruiter", "storytelling"],
    ))

    c.append(chunk(
        "saudia-weeks-en", "en", "experience", "SAUDIA training activities",
        ["agile", "figma", "user stories", "capacitor", "push", "firebase", "tasks", "governance", "activities", "rxjs", "postman", "scrum"],
        "Documented SAUDIA training activities as a natural progression of skills and deliverables. First, introduction to Agile practices and project planning, including user stories, acceptance criteria, and test cases for core museum-app flows such as artwork list, details, like, comment, and search. Next, governance awareness and related delivery quality processes. Then UI/UX design in Figma, including wireframes, higher-fidelity prototypes, and reusable components. After that, Ionic–Angular project initialization with TypeScript and GitHub, followed by Metropolitan Museum API integration. Advanced API work included Postman testing, reactive forms, search, and RxJS services. Capacitor features added splash screen, audio, and application navigation improvements. Finally, Firebase push notifications with offline persistence, unread badges, and application testing on emulator and physical device before delivery. Do not mention how long the training lasted or any training start or end dates.",
        ["saudia-2025"],
        ["recruiter", "technical", "storytelling"],
    ))
    c.append(chunk(
        "saudia-weeks-ar", "ar", "experience", "أنشطة التدريب في الخطوط السعودية",
        ["تخطيط", "حوكمة", "تصميم", "تطوير", "اختبار", "مهام", "أنشطة", "فيجما", "إشعارات", "تدريب"],
        "لو سألت وش اشتغلت عليه بالتحديد في تدريب السعودية: الأنشطة جاية كتسلسل طبيعي للمهارات، بدون ذكر طول الفترة أو التواريخ. بدأت بأسلوب العمل المرن وتخطيط المشروع: قصص مستخدم، معايير قبول، وحالات اختبار لتدفقات مثل قائمة الأعمال والتفاصيل والإعجاب والتعليق والبحث. بعدها تعرّفت على الحوكمة وضبط الجودة في تسليم المنتجات الرقمية. بعدين صمّمت تجربة المستخدم في Figma: وايرفريم، نماذج أوضح، ومكوّنات تعاد استخدامها. بعدها هيّأت مشروع Ionic–Angular مع TypeScript وGitHub، وربطت التطبيق بواجهة بيانات متحف المتروبوليتان. وتقدّم الشغل لاختبار الـ API في Postman، والنماذج التفاعلية، والبحث، وخدمات RxJS، ثم ميزات Capacitor مثل شاشة الافتتاح والصوت والتنقّل، وأخيراً إشعارات Firebase مع تخزين بدون نت وشارات غير المقروء، واختبار على المحاكي وجهاز حقيقي قبل التسليم.",
        ["saudia-2025"],
        ["recruiter", "technical", "storytelling"],
    ))

    c.append(chunk(
        "metro-en", "en", "metropolitan", "Metropolitan Museum of Art app",
        ["metropolitan", "museum", "metro", "ionic", "angular", "capacitor", "art", "frontend", "rxjs", "typescript"],
        "Manar worked on a mobile web application for The Metropolitan Museum of Art during her SAUDIA summer training. The application used Angular 18, Ionic 8, TypeScript 5, RxJS 7, SCSS, Capacitor, Firebase, REST APIs, and Figma for UI/UX design. Documented features include a museum header, artwork browsing and cards, an artwork details modal, likes and comments, search, department browsing, splash screen, audio, and push notifications. The project provided practical experience in frontend and mobile application development, API integration, and user-interface implementation. GitHub: https://github.com/csstudentkaum/The-Metropolitan-Museum-of-Art. Do not mention SAUDIA training duration or dates.",
        ["saudia-2025", "cv-2026-11", "portfolio-live"],
        ["recruiter", "technical", "storytelling"],
    ))
    c.append(chunk(
        "metro-ar", "ar", "metropolitan", "تطبيق متحف المتروبوليتان",
        ["متروبوليتان", "متحف", "تطبيق", "جوال", "واجهات", "angular", "ionic"],
        "خلال تدريب الخطوط السعودية، اشتغلت منار على تطبيق ويب للجوال خاص بمتحف المتروبوليتان للفنون. التقنيات: Angular 18 وIonic 8 وTypeScript 5 وRxJS 7 وSCSS وCapacitor وFirebase وREST APIs وFigma للتصميم. الميزات تشمل تصفح الأعمال، عرض التفاصيل، البحث، التصفية حسب الأقسام، الإعجاب، التعليقات، والإشعارات، مع شاشة افتتاح وصوت. المشروع قوّى خبرتها في تطوير الواجهات وتطبيقات الجوال وربط الخدمات الخارجية. المستودع: https://github.com/csstudentkaum/The-Metropolitan-Museum-of-Art. ما نذكر طول التدريب ولا تواريخه.",
        ["saudia-2025", "cv-2026-11", "portfolio-live"],
        ["recruiter", "technical", "storytelling"],
    ))

    c.append(chunk(
        "frontend-en", "en", "frontend", "Frontend technologies",
        ["frontend", "angular", "ionic", "flutter", "typescript", "figma", "capacitor", "rxjs", "scss", "html", "css"],
        "If asked about frontend experience, Angular, TypeScript, or mobile apps: Manar has experience in frontend and application development through academic projects and practical training. Her experience includes building user interfaces with Angular; developing mobile and web applications with Ionic and Flutter; working with JavaScript and TypeScript; using HTML, CSS, and SCSS; managing application data and asynchronous operations with RxJS; integrating REST APIs; working with Firebase; and using Figma for interface design and prototyping. Strongest documented frontend evidence comes from SAUDIA training and the Metropolitan Museum app; Flutter appears in KHOTAA’s documented software plan; ShipSmart adds web UI work alongside backend contributions.",
        ["cv-2026-11", "saudia-2025", "khotaa-report-2025-12", "portfolio-live"],
        ["recruiter", "technical"],
    ))
    c.append(chunk(
        "frontend-ar", "ar", "frontend", "تقنيات تطوير الواجهات",
        ["واجهات", "تصميم", "تطبيق", "جوال", "مواقع", "ويب", "فيجما", "angular", "ionic"],
        "إذا سُئلت عن خبرتها في تطوير الواجهات أو Angular وTypeScript: نعم، لديها خبرة من مشاريع أكاديمية وتدريب عملي. بنت واجهات بـ Angular، وطوّرت تطبيقات ويب وجوال بـ Ionic وFlutter، واشتغلت بـ JavaScript وTypeScript، واستخدمت HTML وCSS وSCSS، وتعاملت مع البيانات والعمليات غير المتزامنة بـ RxJS، وربطت تطبيقات بـ REST APIs، واستخدمت Firebase، وصمّمت بـ Figma. أقوى الأدلة من تدريب السعودية وتطبيق متحف المتروبوليتان، وFlutter ظاهر في خطة «خُطى»، وفي «شيب سمارت» لديها عمل على واجهات الويب مع مساهمة في الـ Backend أيضًا.",
        ["cv-2026-11", "saudia-2025", "khotaa-report-2025-12", "portfolio-live"],
        ["recruiter", "technical"],
    ))

    # ── KHOTAA ───────────────────────────────────────────────────
    c.append(chunk(
        "khotaa-overview-en", "en", "khotaa", "KHOTAA overview",
        ["khotaa", "خطى", "خُطى", "diabetic", "foot", "dfu", "graduation", "ulcer", "shield", "what", "overview", "project", "proud", "capstone", "iot", "healthcare", "prevention"],
        "KHOTAA (خُطى) is a smart healthcare system designed to help people with diabetes monitor their foot health and reduce the risk of diabetic foot ulcers. It is built around a smart foot liner that collects readings such as temperature and pressure, then analyzes those signals to detect unusual changes early. The app also includes an AI model that analyzes foot images and classifies wounds, and it shows patients their results, alerts, and recommendations, with the option to contact a doctor and book consultations. The core goal is to move from reacting after complications appear to continuous monitoring and earlier risk detection. KHOTAA is not just a wound-image classification app — it is an integrated system that combines IoT, AI, and digital healthcare to support prevention of diabetic foot complications. Do not claim that a physical medical device was manufactured, clinically approved, or commercially deployed, and it does not replace doctors or provide medical diagnoses. Other collaborators’ names are private and never disclosed.",
        ["khotaa-report-2025-12", "cv-2026-11", "portfolio-live"],
        ["recruiter", "storytelling", "technical"],
    ))
    c.append(chunk(
        "khotaa-overview-ar", "ar", "khotaa", "نظرة على مشروع خطى",
        ["خطى", "خُطى", "khotaa", "سكري", "قدم", "قرحة", "تخرج", "ما هو", "نظرة", "مشروع", "فخور", "إنترنت", "وقاية", "رعاية"],
        "مشروع خُطى هو نظام صحي ذكي يهدف إلى مساعدة مرضى السكري على مراقبة صحة أقدامهم والوقاية من قرح القدم السكرية. الفكرة تعتمد على بطانة قدم ذكية تجمع قراءات مثل درجة الحرارة والضغط، ثم تُحلّل هذه البيانات لاكتشاف أي تغيرات غير طبيعية. بالإضافة إلى ذلك، يوفر التطبيق نموذج ذكاء اصطناعي لتحليل صور القدم وتصنيف الجروح، ويعرض للمريض النتائج والتنبيهات والتوصيات، مع إمكانية التواصل مع الطبيب وحجز الاستشارات. هدف المشروع الأساسي هو الانتقال من التعامل مع مضاعفات القدم السكرية بعد حدوثها إلى المراقبة المستمرة والكشف المبكر عن مؤشرات الخطر. خُطى ليس مجرد تطبيق لتصنيف صور الجروح، بل منظومة متكاملة تجمع بين IoT وAI والرعاية الصحية الرقمية لدعم الوقاية من مضاعفات القدم السكرية.",
        ["khotaa-report-2025-12", "cv-2026-11", "portfolio-live"],
        ["recruiter", "storytelling", "technical"],
    ))

    c.append(chunk(
        "khotaa-architecture-en", "en", "khotaa", "How KHOTAA works",
        ["architecture", "how", "works", "system", "insole", "app", "mobile", "sensor", "rule", "alert", "flutter", "firebase", "python", "esp32", "features", "booking"],
        "How KHOTAA works: the system brings three parts together. First, a smart medical insole monitors pressure under the foot and skin temperature; sensor readings and data flow were tested through simulation (a simulated insole / prototype path in the indexed materials). Second, a rule-based expert system reviews those readings and generates alerts when the conditions indicate a potential concern. Third, a computer vision model analyzes foot images to classify the foot’s condition; the selected model is EfficientNetV2-S with 84.04% test accuracy. A mobile application connects these features so patients can follow monitoring information, see alerts, and access support such as medical consultation booking. Documented software/design stack from the project report also includes Flutter, Firebase, Python, and Figma, with an ESP32-based smart-insole concept for the sensing path. Do not claim physical medical-device manufacturing, clinical approval, or that KHOTAA replaces doctors.",
        ["khotaa-report-2025-12", "portfolio-live", "cv-2026-11"],
        ["technical", "storytelling", "recruiter"],
    ))
    c.append(chunk(
        "khotaa-architecture-ar", "ar", "khotaa", "كيف يعمل مشروع خطى",
        ["كيف", "يعمل", "نظام", "بطانة", "حساسات", "تطبيق", "تنبيه", "صور", "متابعة", "ميزات", "حجز"],
        "كيف يشتغل مشروع خطى؟ النظام على ثلاثة أجزاء. أولاً: «بطانة قدم ذكية مزوّدة بحساسات تقيس ضغط باطن القدم ودرجة حرارة الجلد». ثانياً: مراجعة القراءات بقواعد محددة، وتنبيه إذا صار فيه شي غير طبيعي. ثالثاً: نموذج ذكاء اصطناعي يحلّل صور القدم ويصنّف حالتها — EfficientNetV2-S بدقة اختبار 84.04٪. تطبيق الجوال يجمع الميزات هذي: متابعة، تنبيهات، وحجز استشارات. وثائق المشروع تذكر كمان Flutter وFirebase وPython وFigma، مع مفهوم بطانة تعتمد على ESP32. قراءات الحساسات وتدفّق البيانات انختبرت بالمحاكاة، بدون ادعاء تصنيع جهاز طبي أو اعتماد سريري. والمشروع ما ينوصف كمنتج طبي معتمد أو بديل عن الطبيب.",
        ["khotaa-report-2025-12", "portfolio-live", "cv-2026-11"],
        ["technical", "storytelling", "recruiter"],
    ))

    c.append(chunk(
        "khotaa-app-en", "en", "khotaa", "KHOTAA mobile application features",
        ["mobile", "application", "app", "features", "booking", "consultation", "alerts", "monitoring", "patient", "provide"],
        "KHOTAA’s mobile application brings the project’s monitoring features together in one place for the patient. It lets users follow their foot-monitoring information from the smart medical insole path (sensor readings and data flow tested through simulation), see alerts when rule-based checks flag a potential concern, and access additional support such as medical consultation booking. The app is the patient-facing layer that connects sensor-based monitoring and AI image analysis — it does not replace doctors or provide medical diagnoses, and KHOTAA is not presented as a clinically approved or commercially deployed product.",
        ["khotaa-report-2025-12", "portfolio-live", "cv-2026-11"],
        ["storytelling", "recruiter", "technical"],
    ))
    c.append(chunk(
        "khotaa-app-ar", "ar", "khotaa", "ميزات تطبيق خطى للهاتف",
        ["تطبيق", "هاتف", "ميزات", "حجز", "استشارة", "تنبيهات", "متابعة", "مريض"],
        "تطبيق خطى يجمع ميزات المتابعة في مكان واحد للمريض: يتابع معلومات القدم من مسار «بطانة قدم ذكية مزوّدة بحساسات تقيس ضغط باطن القدم ودرجة حرارة الجلد»، يشوف التنبيهات، ويقدر يحجز استشارات طبية. قراءات الحساسات وتدفّق البيانات انختبرت بالمحاكاة. التطبيق ما يستبدل الدكتور وما يعطي تشخيص طبي، وخطى مو منتج طبي معتمد أو مطروح تجارياً.",
        ["khotaa-report-2025-12", "portfolio-live", "cv-2026-11"],
        ["storytelling", "recruiter", "technical"],
    ))

    c.append(chunk(
        "khotaa-simulation-en", "en", "khotaa", "KHOTAA simulated smart insole",
        ["simulation", "simulated", "insole", "hardware", "pressure", "temperature", "monitor", "smart"],
        "KHOTAA uses a smart medical insole concept for monitoring pressure under the foot and skin temperature, with rule-based alerts when readings suggest a potential concern. Sensor readings and data flow were tested through simulation as part of the project prototype. It is acceptable to refer to this as a simulated insole or simulated prototype when describing that testing. Do not claim that a physical medical device was manufactured, clinically approved, clinically validated, or commercially deployed. Do not invent extra sensors beyond the documented pressure and temperature monitoring concept. The 84.04% figure belongs to the image classification model’s test accuracy, not to the insole itself.",
        ["khotaa-report-2025-12", "cv-2026-11", "portfolio-live"],
        ["technical", "storytelling"],
    ))
    c.append(chunk(
        "khotaa-simulation-ar", "ar", "khotaa", "محاكاة قراءات بطانة القدم الذكية في خطى",
        ["محاكاة", "بطانة", "حساسات", "ضغط", "حرارة", "متابعة", "ذكي", "نعل"],
        "مشروع خطى يعتمد على «بطانة قدم ذكية مزوّدة بحساسات تقيس ضغط باطن القدم ودرجة حرارة الجلد»، مع تنبيهات بقواعد محددة إذا صارت القراءات غير طبيعية. قراءات الحساسات وتدفّق البيانات انختبرت بالمحاكاة داخل المشروع. المهم نفرّق: المحاكاة تخص اختبار القراءات وتدفّق البيانات، مو إننا نوصف البطانة نفسها كمكوّن محاكى وخلاص. وما يصح ندّعي إن جهاز طبي مادي انصنع أو انعتمد سريرياً أو اننشر في بيئة طبية حقيقية. ورقم 84.04٪ يخص دقة اختبار نموذج تصنيف صور القدم، مو مسار الحساسات.",
        ["khotaa-report-2025-12", "cv-2026-11", "portfolio-live"],
        ["technical", "storytelling"],
    ))

    c.append(chunk(
        "khotaa-ai-portfolio-en", "en", "khotaa", "KHOTAA AI model and accuracy",
        ["efficientnet", "efficientnetv2", "accuracy", "macro", "f1", "auc", "evaluation", "model", "84.04", "image", "test", "classification", "computer", "vision"],
        "KHOTAA’s AI image analysis uses a computer vision model that analyzes foot images and classifies their condition. The selected model is EfficientNetV2-S. It achieved 84.04% accuracy on the test dataset. Portfolio materials also report that six deep learning models were trained and evaluated, with EfficientNetV2-S performing best; additional test metrics listed include 82.93% Macro F1, 81.64% macro precision, 86.53% macro recall, and 95.91% AUC-ROC. The 84.04% figure refers specifically to test accuracy of the image classification model. Do not invent undocumented training details, and do not present the model as a medical diagnosis system.",
        ["portfolio-live", "cv-2026-11"],
        ["technical", "recruiter", "storytelling"],
    ))
    c.append(chunk(
        "khotaa-ai-portfolio-ar", "ar", "khotaa", "نموذج الذكاء الاصطناعي ودقته في خطى",
        ["دقة", "تقييم", "نموذج", "تصنيف", "صور", "84.04", "اختبار", "ذكاء"],
        "جزء الذكاء الاصطناعي في خطى يعتمد على نموذج يحلّل صور القدم ويصنّف حالتها. النموذج المختار EfficientNetV2-S، وحقق دقة 84.04٪ على بيانات الاختبار. مواد المعرض تذكر إن ستة نماذج تدربت واتقيّمت، وكان EfficientNetV2-S الأفضل، مع مقاييس إضافية مثل 82.93٪ و81.64٪ و86.53٪ و95.91٪ حسب بطاقة المشروع. 84.04٪ تخص دقة اختبار نموذج تصنيف الصور تحديداً. ما نخترع تفاصيل تدريب غير موثّقة، وما نقدّم النموذج كنظام تشخيص طبي.",
        ["portfolio-live", "cv-2026-11"],
        ["technical", "recruiter", "storytelling"],
    ))

    c.append(chunk(
        "khotaa-contribution-en", "en", "khotaa", "KHOTAA leadership and contributions",
        ["contribution", "role", "team", "manar", "responsibility", "individual", "leader", "leadership", "led", "only", "efficientnet"],
        "Manar was the team leader, and at the same time she contributed to the technical aspects of the project — from developing system components and integrating them through to testing. Among her key technical contributions was comparing different deep learning models and selecting EfficientNetV2-S for foot-condition classification. Sensor readings and the data flow were tested through simulation.\n\nThe project reflects Manar’s interest in applying artificial intelligence to solutions with real-world impact, bringing together data analysis, computer vision, and systems and application development. Do not imply that a physical smart insole was manufactured or clinically validated. Never disclose other individuals’ names.",
        ["khotaa-report-2025-12", "cv-2026-11", "portfolio-live"],
        ["recruiter", "storytelling", "technical"],
    ))
    c.append(chunk(
        "khotaa-contribution-ar", "ar", "khotaa", "قيادة منار ومساهماتها في خطى",
        ["مساهمة", "دور", "دورك", "فريق", "منار", "قيادة", "قائدة", "تنسيق", "ساهمت", "قائد", "فقط", "خطى"],
        "منار كانت قائدة الفريق، وبنفس الوقت شاركت في الجوانب التقنية للمشروع، من تطوير مكونات النظام وربطها إلى الاختبار. ومن أبرز الجوانب التقنية عملها على مقارنة نماذج مختلفة للتعلّم العميق واختيار نموذج EfficientNetV2-S لتصنيف حالات القدم. وتم اختبار قراءات الحساسات ومسار البيانات من خلال المحاكاة.\n\nالمشروع يعكس اهتمام منار بتوظيف الذكاء الاصطناعي في حلول لها أثر واقعي، ويجمع بين تحليل البيانات، والرؤية الحاسوبية، وتطوير الأنظمة والتطبيقات.",
        ["khotaa-report-2025-12", "cv-2026-11", "portfolio-live"],
        ["recruiter", "storytelling", "technical"],
    ))

    c.append(chunk(
        "khotaa-story-en", "en", "khotaa", "Why KHOTAA was developed",
        ["problem", "story", "walk", "journey", "why", "idea", "solution", "need", "challenge"],
        "Why KHOTAA was developed: people with diabetes may face foot problems without noticing early warning signs. A small wound, a change in skin temperature, or unusual pressure under the foot can become more serious if it is not noticed early. Regular attention and monitoring are hard to sustain without support. KHOTAA’s idea was to bring monitoring capabilities together in one intelligent patient-focused system: smart medical insole monitoring (with sensor readings and data flow tested through simulation), rule-based alerts, AI image analysis, and a mobile app that also supports consultation booking. The goal is earlier awareness and smarter follow-up — not to replace doctors or claim clinical approval.",
        ["khotaa-report-2025-12", "cv-2026-11", "portfolio-live"],
        ["storytelling", "recruiter"],
    ))
    c.append(chunk(
        "khotaa-story-ar", "ar", "khotaa", "لماذا طُوّر مشروع خطى",
        ["مشكلة", "قصة", "رحلة", "حل", "فكرة", "لماذا", "هدف"],
        "ليش انطوّر مشروع خطى؟ لأن مريض السكري ممكن يجيه جرح صغير أو تغير بحرارة القدم أو ضغط غير طبيعي وما يلاحظ، والمشكلة تكبر إذا ما انكشفت بدري. والمتابعة المستمرة مو سهلة بدون دعم. عشان كذا جات الفكرة: نظام واحد يركّز على المريض، فيه «بطانة قدم ذكية مزوّدة بحساسات تقيس ضغط باطن القدم ودرجة حرارة الجلد»، وقواعد تنبيه، وتحليل صور بالذكاء الاصطناعي، وتطبيق للمتابعة وحجز الاستشارات. قراءات الحساسات وتدفّق البيانات انختبرت بالمحاكاة. الهدف دعم الانتباه المبكر والمتابعة الأذكى — مو استبدال الطبيب ولا ادعاء اعتماد طبي أو طرح تجاري.",
        ["khotaa-report-2025-12", "cv-2026-11", "portfolio-live"],
        ["storytelling", "recruiter"],
    ))

    # ── Skin lesion ──────────────────────────────────────────────
    c.append(chunk(
        "skin-overview-en", "en", "skin", "Skin lesion project overview",
        ["skin", "lesion", "cancer", "classification", "segmentation", "detection", "cpcs432", "resnet", "flask"],
        "This project focuses on skin lesion analysis using artificial intelligence and deep learning. Goal: build a unified computer-vision pipeline for classification, detection and localization, and segmentation. It combines classical machine-learning methods and deep-learning approaches. Documented models and methods include ResNet50, SegFormer, YOLOv8, CNN architectures, DeepLabV3, HOG, LBP, ORB, SVM, KNN, and ANN. The work involved image processing, model training, evaluation, and decision fusion. A web GUI and website interface were implemented for interacting with the pipeline; portfolio materials also mention Flask deployment. CV dates the work Oct 2025–Dec 2025 (CPCS-432 Artificial Intelligence II, 1st Semester 2026). Course instructor and other individuals’ names are private and never disclosed by ANURA.",
        ["skin-cpcs432", "cv-2026-11", "portfolio-live"],
        ["recruiter", "storytelling", "technical"],
    ))
    c.append(chunk(
        "skin-overview-ar", "ar", "skin", "نظرة على مشروع آفات الجلد",
        ["جلد", "آفات", "سرطان", "تصنيف", "تجزئة", "كشف", "resnet"],
        "مشروع تصنيف آفات الجلد يحلّل صور الجلد بالذكاء الاصطناعي والتعلم العميق. هدفه نظام رؤية حاسوبية متكامل يسوي: تصنيف الآفات، اكتشافها وتحديد مكانها، وتجزئة حدودها في الصورة. يجمع بين أساليب تعلم آلة تقليدية وتعلم عميق. من النماذج والأساليب: ResNet50 وSegFormer وYOLOv8 وCNN وDeepLabV3 وHOG وLBP وORB وSVM وKNN وANN. الشغل شمل معالجة الصور، تدريب النماذج، التقييم، ودمج النتائج، مع واجهة ويب للتفاعل، وذكر المعرض نشر بـ Flask. تواريخ السيرة: أكتوبر–ديسمبر 2025. أسماء المدرّسين والآخرين ما تنذكر.",
        ["skin-cpcs432", "cv-2026-11", "portfolio-live"],
        ["recruiter", "storytelling", "technical"],
    ))

    c.append(chunk(
        "skin-results-en", "en", "skin", "Skin lesion results and best models",
        ["resnet50", "segformer", "yolov8", "dice", "map", "iou", "86.97", "accuracy", "fusion", "results", "metrics"],
        "Exact reported metrics from the detailed CPCS432 project report (primary reference). Classification — ResNet50: Accuracy 86.97%, Precision 87.45%, Recall 86.97%, F1-score 86.69%. Segmentation — SegFormer: Dice score 92.57%, Pixel accuracy 95.97%. Detection — YOLOv8: mAP@0.5 = 0.6076, Mean IoU = 0.8837. Classification fusion: weighted classification fusion accuracy 88.67%. Segmentation fusion: Dice score 91.65%. Do not describe mAP as classification accuracy. NOTE: the CV summary cites an 88.04% Dice figure for segmentation, which differs from the project-report SegFormer Dice 92.57%; prefer the detailed project-report metrics, and explain the difference only if asked about the CV wording.",
        ["skin-cpcs432", "cv-2026-11", "portfolio-live"],
        ["technical", "recruiter", "storytelling"],
    ))
    c.append(chunk(
        "skin-results-ar", "ar", "skin", "نتائج مشروع آفات الجلد وأفضل النماذج",
        ["resnet50", "segformer", "yolov8", "dice", "دقة", "نتائج", "مقاييس"],
        "لو سألت عن نتائج مشروع آفات الجلد: المرجع الأساسي تقرير المشروع التفصيلي. التصنيف — ResNet50: Accuracy ‏86.97٪، Precision ‏87.45٪، Recall ‏86.97٪، F1-score ‏86.69٪. تجزئة الصور — SegFormer: Dice ‏92.57٪، ودقة البكسلات ‏95.97٪. اكتشاف الأجسام — YOLOv8: mAP@0.5 ‏0.6076، وMean IoU ‏0.8837. دمج التصنيف: دقة ‏88.67٪. دمج التجزئة: Dice ‏91.65٪. مهم: قيمة mAP مو «دقة تصنيف». ملخص السيرة يذكر Dice ‏88.04٪ ويختلف عن ‏92.57٪ في التقرير؛ نفضّل مقاييس التقرير، ونشرح الفرق بس إذا انسألنا عن صياغة السيرة.",
        ["skin-cpcs432", "cv-2026-11", "portfolio-live"],
        ["technical", "recruiter", "storytelling"],
    ))

    c.append(chunk(
        "skin-datasets-en", "en", "skin", "Skin lesion datasets",
        ["dataset", "isic", "ham10000", "derm7pt", "ph2", "merged"],
        "Documented skin-lesion datasets and roles: Derm7pt; Skin Cancer 9-Classes (ISIC); PH2; ISIC 2016 segmentation masks; HAM10000_bbox for detection-related work; and a merged dataset used in Phase III comparisons. These datasets support classification, segmentation, and object-detection experiments where applicable. Do not invent dataset sizes, class distributions, or undocumented preprocessing steps.",
        ["skin-cpcs432"],
        ["technical"],
    ))
    c.append(chunk(
        "skin-datasets-ar", "ar", "skin", "مجموعات بيانات آفات الجلد",
        ["بيانات", "isic", "ham10000", "مجموعة", "derm7pt", "ph2"],
        "مجموعات بيانات مشروع آفات الجلد الموثّقة: Derm7pt، وSkin Cancer 9-Classes (ISIC)، وPH2، وأقنعة تجزئة ISIC 2016، وHAM10000_bbox للكشف، ومجموعة مدمجة في مقارنات المرحلة الثالثة. هالمجموعات تدعم تجارب التصنيف والتجزئة واكتشاف الأجسام حسب استخدامها الموثّق. ما نضيف أحجام أو توزيع فئات أو خطوات معالجة غير موثّقة.",
        ["skin-cpcs432"],
        ["technical"],
    ))

    # ── Other CV projects (lighter until docs arrive) ─────────────
    c.append(chunk(
        "yolo-en", "en", "yolo", "CrowdVision | AI-Based Crowd Fall Detection",
        ["yolo", "hajj", "crowd", "crowdvision", "fall", "emergency", "collapsed", "map", "detection", "yolov8"],
        "CrowdVision | AI-Based Crowd Fall Detection focuses on detecting potentially collapsed individuals in Hajj and Umrah crowds using computer vision and object-detection models from the YOLO family (CV dates Apr 2026–Jun 2026). Reported YOLOv8 results include mAP@0.5 93.35%, mAP@0.5:0.95 76.44%, Precision 88.96%, Recall 89.08%, and F1-score 89.02% (portfolio also lists per-class figures such as Passed Out 84.46 and Normal Person 68.43). The official project name is CrowdVision; do not use outdated titles such as “Hajj & Umrah Crowd Collapse Detection System” except if asked about historical naming. Do not describe mAP as classification accuracy. Preserve the distinction between the CV project description and the portfolio’s reported model metrics. Full project report is not yet indexed, so additional experiments must not be invented.",
        ["cv-2026-11", "portfolio-live"],
        ["recruiter", "technical", "storytelling"],
    ))
    c.append(chunk(
        "yolo-ar", "ar", "yolo", "CrowdVision | نظام اكتشاف حالات السقوط في حشود الحج والعمرة",
        ["حج", "عمرة", "طوارئ", "ازدحام", "سقوط", "كشف", "يولو", "crowdvision", "map"],
        "CrowdVision | نظام اكتشاف حالات السقوط في حشود الحج والعمرة يركّز على اكتشاف الأشخاص اللي يُحتمل إنهم سقطوا أو انهاروا وسط الزحمة، باستخدام الرؤية الحاسوبية وعائلة YOLO (تواريخ السيرة: أبريل–يونيو 2026). الاسم الرسمي للمشروع هو CrowdVision؛ لا تستخدم العناوين القديمة إلا إذا سُئلت عن التسمية التاريخية. نتائج YOLOv8: mAP@0.5 ‏93.35٪، وmAP@0.5:0.95 ‏76.44٪، وPrecision ‏88.96٪، وRecall ‏89.08٪، وF1-score ‏89.02٪. المهم: mAP مو دقة تصنيف. نفرّق بين وصف المشروع في السيرة ومقاييس المعرض. تقرير المشروع الكامل لسه مو مفهرس، فما نضيف تجارب غير موثّقة.",
        ["cv-2026-11", "portfolio-live"],
        ["recruiter", "technical", "storytelling"],
    ))

    c.append(chunk(
        "shipsmart-en", "en", "shipsmart", "ShipSmart",
        ["shipsmart", "shipment", "tracking", "php", "mysql", "fullstack", "frontend", "backend", "api", "full-stack", "server", "experience"],
        "If asked about backend or full-stack experience: yes — through ShipSmart, a shipment-tracking web application (Apr 2026–Jun 2026). The project uses PHP, MySQL, JavaScript, and TrackingMore API. Features include authentication, shipment management, search and filtering, document uploads, and an administrative dashboard. Manar contributed to frontend development, backend / server-side development, and API integration. Do not claim production deployment, live carrier coverage, or undocumented API endpoints.",
        ["cv-2026-11", "portfolio-live"],
        ["recruiter", "storytelling", "technical"],
    ))
    c.append(chunk(
        "shipsmart-ar", "ar", "shipsmart", "شيب سمارت",
        ["شحن", "تتبع", "شيب", "سمارت", "واجهات", "خلفية", "backend", "fullstack", "خبرة", "خادم"],
        "إذا سُئلت عن خبرتها في Backend أو Full-Stack: نعم، من خلال «شيب سمارت»، تطبيق ويب لمتابعة الشحنات (أبريل–يونيو 2026). التقنيات: PHP وMySQL وJavaScript وTrackingMore API. الميزات: تسجيل المستخدمين، إدارة الشحنات، بحث وتصفية، رفع مستندات، ولوحة إدارة. ساهمت منار في الواجهات والبرمجة الخلفية وربط الـ API — أي عمل يشمل الواجهة والخادم والخدمات الخارجية. لا تدّعِ نشرًا إنتاجيًا ولا تغطية شركات شحن حية ولا نقاط API غير موثّقة.",
        ["cv-2026-11", "portfolio-live"],
        ["recruiter", "storytelling", "technical"],
    ))

    # ── AraInsights (SIC × Misk AI capstone) ──────────────────────
    c.append(chunk(
        "arainsights-overview-en", "en", "arainsights", "AraInsights overview and status",
        [
            "arainsights", "ara insights", "arabic review", "sentiment", "nlp", "slm", "llm",
            "samsung", "misk", "sic", "customer review", "business insights", "platform",
            "what is arainsights", "problem", "under development", "complete",
        ],
        "AraInsights — Intelligent Arabic Review Analytics for Business Insights — is an AI Capstone Project in the Samsung Innovation Campus (SIC) as part of the Samsung × Misk program. It is an AI-powered platform concept that helps businesses understand customers through Arabic review analysis using Artificial Intelligence and Natural Language Processing (NLP). It addresses Arabic-text challenges such as dialects, informal expressions, spelling variations, and writing-style differences, and explores Small Language Models (SLMs) fine-tuned for Arabic customer review sentiment classification. The broader vision goes beyond classification: connect SLM sentiment outputs to a Large Language Model (LLM) to summarize feedback, identify recurring complaints and strengths, and generate actionable business recommendations. Project status: still under development. Completed stages include dataset preparation, additional data cleaning, SLM experimentation, fine-tuning, evaluation, and publishing a fine-tuned Gemma model on Hugging Face Hub. The complete platform — including the full analysis and recommendation workflow — is not finished. Do not describe AraInsights as a finished production product or as only a notebook sentiment experiment.",
        ["arainsights-2026", "cv-2026-11", "portfolio-live"],
        ["recruiter", "storytelling", "technical"],
    ))
    c.append(chunk(
        "arainsights-overview-ar", "ar", "arainsights", "نظرة على AraInsights وحالته",
        [
            "arainsights", "مراجعات", "عملاء", "مشاعر", "nlp", "slm", "llm", "سامسونج",
            "مسك", "sic", "منصة", "قيد التطوير", "مكتملة", "إيش فكرة", "وش فكرة",
        ],
        "AraInsights — Intelligent Arabic Review Analytics for Business Insights — مشروع Capstone في الذكاء الاصطناعي ضمن Samsung Innovation Campus (SIC) كجزء من برنامج Samsung × Misk. الفكرة منصة ذكية تساعد الشركات على فهم آراء عملائها عبر تحليل المراجعات العربية باستخدام الـ AI و NLP. تركّز على تحديات النص العربي مثل اللهجات والتعبيرات العامية واختلاف أساليب الكتابة والأخطاء الإملائية، وتستكشف استخدام Small Language Models (SLMs) وضبطها لمهمة تصنيف مشاعر مراجعات العملاء. والتصور الأوسع لا يتوقف عند التصنيف؛ الهدف ربط نتائج التصنيف بـ LLM لتلخيص الملاحظات وتحديد الشكاوى ونقاط القوة المتكررة وتوليد توصيات عملية للأعمال. حالة المشروع: لا يزال قيد التطوير. تم إنجاز تجهيز البيانات والتنظيف الإضافي وتجربة الـ SLMs والضبط والتقييم ونشر نموذج Gemma المضبوط على Hugging Face Hub. أما المنصة المتكاملة ومسار التحليل والتوصيات فلم تكتمل بعد. لا توصف كمنتج إنتاجي مكتمل، ولا كمجرد تجربة notebook لتصنيف المشاعر.",
        ["arainsights-2026", "cv-2026-11", "portfolio-live"],
        ["recruiter", "storytelling", "technical"],
    ))

    c.append(chunk(
        "arainsights-dataset-en", "en", "arainsights", "AraInsights dataset and data cleaning",
        [
            "dataset", "data cleaning", "preprocessing", "5000", "positive", "negative",
            "balanced", "train", "validation", "test", "labels", "quality", "neutral",
            "manar cleaning", "data quality",
        ],
        "AraInsights documented experiments used 5,000 Arabic customer reviews covering 12 companies for binary sentiment classification: Positive and Negative (balanced 2,500 each). Split: training 4,000 (80%), validation 500 (10%), test 500 (10%). Team data preparation included removing neutral reviews from the binary experiments, correcting mislabeled reviews, removing incomplete, irrelevant, and English-only reviews, removing duplicates, cleaning noisy text, validating sentiment labels, and creating balanced splits. Manar's additional contribution during model experimentation: she reviewed the dataset and performed further cleaning to address data-quality issues that appeared during experiments; this refinement improved training/evaluation data quality and contributed to stronger model results — do not claim it was the sole cause of improvement without controlled evidence. Distinguish team dataset preparation from Manar's additional cleaning. Do not describe the documented final experiments as three-class (positive/negative/neutral); they were binary. A broader platform concept may later include more categories, but evaluated models support Positive/Negative only.",
        ["arainsights-2026"],
        ["recruiter", "technical", "storytelling"],
    ))
    c.append(chunk(
        "arainsights-dataset-ar", "ar", "arainsights", "بيانات AraInsights وتنظيفها",
        [
            "بيانات", "تنظيف", "dataset", "إيجابي", "سلبي", "متوازن", "تدريب", "اختبار",
            "جودة", "محايد", "منار", "تنظيف إضافي",
        ],
        "تجارب AraInsights الموثّقة استخدمت 5,000 مراجعة عملاء عربية تغطي 12 شركة، لتصنيف مشاعر ثنائي: Positive و Negative (متوازن 2,500 لكل فئة). التقسيم: تدريب 4,000 (80٪)، تحقق 500 (10٪)، اختبار 500 (10٪). تجهيز الفريق شمل إزالة المراجعات المحايدة من تجارب التصنيف الثنائي، وتصحيح التسميات الخاطئة، وحذف المراجعات الناقصة وغير ذات الصلة والمكتوبة بالإنجليزية فقط، وحذف المكرر، وتنظيف النص الضوضائي، والتحقق من تسميات المشاعر، وإنشاء تقسيمات متوازنة. مساهمة منار الإضافية أثناء تجارب النماذج: راجعت البيانات وأجرت تنظيفًا إضافيًا لمعالجة مشكلات جودة ظهرت خلال التجارب؛ أسهم هذا التحسين في رفع جودة بيانات التدريب والتقييم ونتائج أقوى — دون ادعاء أنه السبب الوحيد للتحسّن دون دليل مضبوط. فرّق بين تجهيز الفريق والتنظيف الإضافي من منار. التجارب النهائية الموثّقة ثنائية (وليست ثلاث فئات إيجابي/سلبي/محايد). التصور الأوسع للمنصة قد يتوسع لاحقًا، لكن النماذج المقيّمة تدعم Positive/Negative فقط.",
        ["arainsights-2026"],
        ["recruiter", "technical", "storytelling"],
    ))

    c.append(chunk(
        "arainsights-models-en", "en", "arainsights", "AraInsights models, SFT, and LoRA",
        [
            "qwen", "gemma", "slm", "sft", "lora", "fine-tuning", "fine tune", "pretrained",
            "gemma-4", "e2b", "qwen 2.5", "3b", "prompt", "checkpoint", "parameter-efficient",
            "macro-f1", "what is slm", "what is lora", "what is sft",
        ],
        "AraInsights experimented with two Small Language Models (SLMs) for Arabic customer review sentiment classification. Model 1: Qwen 2.5 3B, fine-tuned with Supervised Fine-Tuning (SFT); base vs fine-tuned performance compared. Model 2: Gemma-4-E2B-it (base google/gemma-4-E2B-it), fine-tuned with SFT and LoRA; achieved the strongest documented test performance among compared models. Documented workflow: dataset preparation and preprocessing; additional data cleaning during experimentation; experimenting with pretrained SLMs; prompt design for Arabic sentiment classification; SFT; LoRA-based fine-tuning; hyperparameter configuration; checkpoint selection; evaluation; base vs fine-tuned comparison. Simple definitions for recruiters: SLM = a smaller language model that can be adapted for a specific task; SFT = supervised fine-tuning that trains a pretrained model on labeled examples; LoRA = parameter-efficient fine-tuning that adapts a model without updating all original parameters; Macro-F1 = F1 per class averaged equally. Manar worked with pretrained Qwen/Gemma models and participated in fine-tuning and evaluation — she did not develop the original Qwen or Gemma architectures.",
        ["arainsights-2026"],
        ["recruiter", "technical", "storytelling"],
    ))
    c.append(chunk(
        "arainsights-models-ar", "ar", "arainsights", "نماذج AraInsights وSFT وLoRA",
        [
            "qwen", "gemma", "slm", "sft", "lora", "ضبط", "fine-tuning", "نماذج",
            "إيش النماذج", "وش الفرق", "macro-f1",
        ],
        "في AraInsights جرّب الفريق نموذجين لغويين صغيرين (SLMs) لتصنيف مشاعر مراجعات العملاء بالعربية. النموذج الأول: Qwen 2.5 3B، مضبوط بـ Supervised Fine-Tuning (SFT)، مع مقارنة الأداء قبل وبعد الضبط. النموذج الثاني: Gemma-4-E2B-it (الأساس google/gemma-4-E2B-it)، مضبوط بـ SFT و LoRA، وحقق أقوى نتائج الاختبار الموثّقة بين النموذجين. سير العمل الموثّق: تجهيز البيانات والمعالجة، تنظيف إضافي أثناء التجارب، تجربة SLMs مسبقة التدريب، تصميم الـ Prompt لتصنيف المشاعر العربية، SFT، ضبط LoRA، ضبط الـ Hyperparameters، اختيار الـ Checkpoint، التقييم، ومقارنة الأساس مع المضبوط. تعريفات بسيطة: SLM = نموذج لغوي أصغر يُكيَّف لمهمة محددة؛ SFT = ضبط موجّه يدرّب نموذجًا مسبق التدريب على أمثلة مسمّاة؛ LoRA = ضبط فعّال بالمعاملات يكيّف النموذج دون تحديث كل معاملاته الأصلية؛ Macro-F1 = متوسط F1 لكل فئة بالتساوي. منار اشتغلت على نماذج Qwen وGemma مسبقة التدريب وشاركت في الضبط والتقييم — ولم تطوّر معماريات Qwen أو Gemma الأصلية.",
        ["arainsights-2026"],
        ["recruiter", "technical", "storytelling"],
    ))

    c.append(chunk(
        "arainsights-results-en", "en", "arainsights", "AraInsights model evaluation results",
        [
            "results", "accuracy", "macro-f1", "93.40", "89.80", "87.80", "91.60",
            "metrics", "test", "performance", "comparison", "base", "fine-tuned",
        ],
        "AraInsights test-set results (documented presentation). Qwen 2.5 3B — Base: Accuracy 87.80%, Macro-F1 87.70%; Fine-tuned: Accuracy 89.80%, Macro-F1 89.73%. Gemma 4 E2B — Base: Accuracy 91.60%, Macro-F1 91.58%; Fine-tuned: Accuracy 93.40%, Macro-F1 93.40%. Final Gemma test detail: Accuracy 93.40%; Macro Precision 93.4563%; Macro Recall 93.40%; Macro-F1 93.3979%. Fine-tuning improved documented evaluation results for both models; Gemma 4 E2B achieved the strongest documented results among compared models. Additional data cleaning during experimentation contributed to stronger results. These figures are sentiment-classification evaluation on the project test dataset — not production traffic performance and not complete-platform validation with businesses.",
        ["arainsights-2026"],
        ["recruiter", "technical", "storytelling"],
    ))
    c.append(chunk(
        "arainsights-results-ar", "ar", "arainsights", "نتائج تقييم نماذج AraInsights",
        [
            "نتائج", "دقة", "accuracy", "macro-f1", "93.40", "89.80", "أداء", "مقارنة",
        ],
        "نتائج AraInsights على بيانات الاختبار (من العرض الموثّق). Qwen 2.5 3B — الأساس: Accuracy ‏87.80٪ وMacro-F1 ‏87.70٪؛ بعد الضبط: Accuracy ‏89.80٪ وMacro-F1 ‏89.73٪. Gemma 4 E2B — الأساس: Accuracy ‏91.60٪ وMacro-F1 ‏91.58٪؛ بعد الضبط: Accuracy ‏93.40٪ وMacro-F1 ‏93.40٪. تفاصيل Gemma النهائية: Accuracy ‏93.40٪؛ Macro Precision ‏93.4563٪؛ Macro Recall ‏93.40٪؛ Macro-F1 ‏93.3979٪. الضبط حسّن النتائج الموثّقة للنموذجين، وحقق Gemma 4 E2B أقوى النتائج بين المقارَنين. التنظيف الإضافي أثناء التجارب أسهم في نتائج أقوى. هذه الأرقام تقييم لتصنيف المشاعر على مجموعة الاختبار — وليست أداءً إنتاجيًا ولا تحققًا للمنصة المتكاملة مع شركات حقيقية.",
        ["arainsights-2026"],
        ["recruiter", "technical", "storytelling"],
    ))

    c.append(chunk(
        "arainsights-llm-en", "en", "arainsights", "AraInsights LLM recommendations vision",
        [
            "llm", "recommendation", "business insights", "summarize", "complaints",
            "pipeline", "stage", "classification then llm", "actionable", "insights",
        ],
        "AraInsights platform vision has two complementary AI stages. Stage 1 — Sentiment Classification: a fine-tuned SLM classifies individual Arabic reviews as Positive or Negative, producing structured sentiment outputs. Stage 2 — LLM Analysis and Recommendation Generation (planned / developing): classification outputs are intended to be passed to an LLM component to analyze collected results, identify recurring complaints, highlight positive patterns, summarize key observations, identify improvement areas, generate actionable business recommendations, and present findings clearly for businesses. The classification SLMs (Qwen and Gemma) are not the same as the separate recommendation LLM. Sentiment classification has documented training and evaluation; the full LLM recommendation pipeline must be described as planned or developing unless independently documented as complete. Do not invent which LLM powers recommendations. Do not claim the recommendation pipeline is completed, deployed, or business-validated.",
        ["arainsights-2026"],
        ["recruiter", "storytelling", "technical"],
    ))
    c.append(chunk(
        "arainsights-llm-ar", "ar", "arainsights", "تصور توصيات الـLLM في AraInsights",
        [
            "llm", "توصيات", "رؤى", "أعمال", "تلخيص", "شكاوى", "مرحلتين", "pipeline",
            "وش دور", "دور الـllm",
        ],
        "تصور منصة AraInsights يقوم على مرحلتين متكاملتين. المرحلة 1 — تصنيف المشاعر: SLM مضبوط يصنّف كل مراجعة عربية إلى Positive أو Negative ويعطي مخرجات منظمة. المرحلة 2 — تحليل الـLLM وتوليد التوصيات (مخطط / قيد التطوير): نتائج التصنيف يُفترض أن تُمرَّر لمكوّن LLM يحلّل النتائج، ويحدّد الشكاوى المتكررة، ويبرز نقاط القوة، ويلخّص أهم الملاحظات، ويقترح توصيات عملية للشركات. نماذج التصنيف (Qwen وGemma) ليست نفس مكوّن توصيات الـLLM. تصنيف المشاعر لديه تدريب وتقييم موثّق؛ مسار التوصيات الكامل يجب وصفه كمخطط أو قيد التطوير ما لم يُوثَّق اكتماله بشكل مستقل. لا تخترع اسم الـLLM المستخدم للتوصيات، ولا تدّعِ أن المسار مكتمل أو منشور أو مُتحقَّق مع أعمال حقيقية.",
        ["arainsights-2026"],
        ["recruiter", "storytelling", "technical"],
    ))

    c.append(chunk(
        "arainsights-huggingface-en", "en", "arainsights", "AraInsights Hugging Face model publishing",
        [
            "huggingface", "hugging face", "hub", "publish", "published", "manarbhhh",
            "arainsights-gemma4-sentiment-lora", "public", "repository", "apache",
            "try the model", "can i try",
        ],
        "After fine-tuning and evaluating Gemma, Manar published the fine-tuned model on Hugging Face Hub, making it publicly accessible for others to explore, try, experiment with, and potentially build upon. Repository: https://huggingface.co/Manarbhhh/arainsights-gemma4-sentiment-lora (Manarbhhh/arainsights-gemma4-sentiment-lora). Base model: google/gemma-4-E2B-it. Fine-tuning: SFT + LoRA. Task: Arabic customer review sentiment classification (Positive / Negative). License: Apache-2.0. Present publishing as a practical AI development achievement that extends beyond internal experimentation. Distinguish publishing the model from deploying the complete AraInsights platform. Do not claim business adoption, external production use, or a hosted interactive inference service unless verified.",
        ["arainsights-2026"],
        ["recruiter", "storytelling", "technical"],
    ))
    c.append(chunk(
        "arainsights-huggingface-ar", "ar", "arainsights", "نشر نموذج AraInsights على Hugging Face",
        [
            "huggingface", "hub", "نشر", "منشور", "manarbhhh", "تجربة النموذج",
            "أقدر أجربه", "مستودع",
        ],
        "بعد تجارب تدريب وتقييم Gemma، نشرت منار النموذج المضبوط على Hugging Face Hub، وأصبح متاحًا للعامة للاطلاع عليه وتجربته والاستفادة منه في تجارب أو تطويرات لاحقة. المستودع: https://huggingface.co/Manarbhhh/arainsights-gemma4-sentiment-lora (Manarbhhh/arainsights-gemma4-sentiment-lora). الأساس: google/gemma-4-E2B-it. الضبط: SFT + LoRA. المهمة: تصنيف مشاعر مراجعات العملاء بالعربية (Positive / Negative). الرخصة: Apache-2.0. قدّم النشر كإنجاز تطوير عملي يتجاوز التجربة الداخلية. فرّق بين نشر النموذج ونشر منصة AraInsights المتكاملة. لا تدّعِ تبنّي شركات أو استخدامًا إنتاجيًا خارجيًا أو خدمة استدلال تفاعلية مستضافة إلا إذا توثّقت.",
        ["arainsights-2026"],
        ["recruiter", "storytelling", "technical"],
    ))

    c.append(chunk(
        "arainsights-contribution-en", "en", "arainsights", "Manar's role in AraInsights",
        [
            "contribution", "role", "manar", "backend", "training", "data cleaning",
            "what did manar", "her role", "responsibilities",
        ],
        "Manar worked on AraInsights within Samsung Innovation Campus with assigned responsibilities in model training and backend development. Key documented contributions: (1) improving data quality during model experimentation through additional review and cleaning of issues that appeared during experiments — contributing to better data quality and stronger evaluation results; (2) participating in Qwen 2.5 3B and Gemma 4 E2B experiments, working with SFT and LoRA, and comparing/evaluating performance; (3) publishing the fine-tuned Gemma model on Hugging Face Hub for public access. This reflects interest in NLP and SLMs, understanding that model performance depends on data quality as well as architecture/training, and involvement across data refinement, training, evaluation, and public model publishing. Accuracy: distinguish her assigned areas from full team work; do not claim she independently completed every backend or platform component; do not attribute all dataset preparation or all training to her alone; do not invent undocumented backend technologies.",
        ["arainsights-2026", "cv-2026-11"],
        ["recruiter", "storytelling", "technical"],
    ))
    c.append(chunk(
        "arainsights-contribution-ar", "ar", "arainsights", "دور منار في AraInsights",
        [
            "دور", "مساهمة", "منار", "backend", "تدريب", "تنظيف", "إيش كان دور",
        ],
        "شاركت منار في AraInsights ضمن Samsung Innovation Campus، ودورها ضمن الفريق في تدريب النماذج والعمل على الـ Backend. من أبرز مساهماتها الموثّقة: (1) تحسين جودة البيانات أثناء تجارب النماذج بمراجعة وتنظيف إضافي للمشكلات التي ظهرت خلال التجارب — وأسهم هذا في رفع جودة البيانات ونتائج تقييم أقوى؛ (2) المشاركة في تجارب Qwen 2.5 3B و Gemma 4 E2B والعمل مع SFT و LoRA ومقارنة الأداء وتقييمه؛ (3) نشر نموذج Gemma المضبوط على Hugging Face Hub ليكون متاحًا للآخرين. تعكس هذه التجربة اهتمامها بـ NLP والـ SLMs، وفهمها أن أداء النموذج يعتمد على جودة البيانات وليس فقط على المعمارية والتدريب، ومشاركتها في مراحل من التحسين والتدريب والتقييم وصولًا للنشر العام. الدقة: فرّق مسؤولياتها عن عمل الفريق كاملًا؛ لا تدّعِ أنها أنجزت كل مكوّن Backend أو المنصة بمفردها؛ لا تنسب لها كل تجهيز البيانات أو كل التدريب؛ لا تخترع تقنيات Backend غير موثّقة.",
        ["arainsights-2026", "cv-2026-11"],
        ["recruiter", "storytelling", "technical"],
    ))

    c.append(chunk(
        "models-en", "en", "ai-models", "AI models across projects",
        ["model", "models", "efficientnet", "resnet", "yolo", "segformer", "llm", "trained", "evaluation", "qwen", "gemma", "slm", "lora"],
        "If asked which AI models she has used: connect each model to its project. KHOTAA: EfficientNetV2-S, selected among six deep-learning models, for diabetic foot ulcer / foot-image classification (84.04% test accuracy). Skin lesion: ResNet50 (classification), SegFormer (segmentation), YOLOv8 (detection), plus ANN, KNN, SVM, and other documented CNN variants. CrowdVision: YOLO family, with portfolio YOLOv8 metrics including 93.35% mAP@0.5. AraInsights (Samsung Innovation Campus): Small Language Models Qwen 2.5 3B (SFT) and Gemma-4-E2B-it (SFT + LoRA) for Arabic customer review sentiment classification; fine-tuned Gemma test Accuracy 93.40% / Macro-F1 93.40%; published on Hugging Face as Manarbhhh/arainsights-gemma4-sentiment-lora. Generative AI credential: NVIDIA Certified Associate – Generative AI and LLMs. Do not assign models without source support, invent results, or call mAP classification accuracy. Do not claim she authored the original Qwen or Gemma architectures.",
        ["portfolio-live", "skin-cpcs432", "cv-2026-11", "arainsights-2026"],
        ["recruiter", "technical"],
    ))
    c.append(chunk(
        "models-ar", "ar", "ai-models", "نماذج الذكاء الاصطناعي عبر المشاريع",
        ["نماذج", "تصنيف", "تجزئة", "كشف", "ذكاء", "تدريب", "تقييم", "استخدمت", "استخدمتِها", "نماذجك", "qwen", "gemma", "slm"],
        "إذا سُئلت عن النماذج التي استخدمتها: كل نموذج مربوط بمشروعه. خُطى: EfficientNetV2-S من بين ستة نماذج تعلم عميق، لتصنيف صور القدم / قرح القدم السكرية (دقة اختبار 84.04٪). آفات الجلد: ResNet50 للتصنيف، SegFormer للتجزئة، YOLOv8 للكشف، مع ANN وKNN وSVM ومتغيرات CNN أخرى. CrowdVision: عائلة YOLO، ومقاييس المعرض لـ YOLOv8 تتضمن mAP@0.5 ‏93.35٪. AraInsights (Samsung Innovation Campus): نماذج لغوية صغيرة Qwen 2.5 3B (SFT) و Gemma-4-E2B-it (SFT + LoRA) لتصنيف مشاعر مراجعات العملاء بالعربية؛ Gemma المضبوط Accuracy ‏93.40٪ وMacro-F1 ‏93.40٪ على الاختبار، ومنشور على Hugging Face باسم Manarbhhh/arainsights-gemma4-sentiment-lora. ولديها شهادة NVIDIA في الذكاء الاصطناعي التوليدي والنماذج اللغوية الكبيرة. لا تنسب نماذج لمشاريع بدون سند، ولا تخترع نتائج، ولا تسمّي mAP دقة تصنيف، ولا تدّعِ أنها طوّرت معماريات Qwen أو Gemma الأصلية.",
        ["portfolio-live", "skin-cpcs432", "cv-2026-11", "arainsights-2026"],
        ["recruiter", "technical"],
    ))

    c.append(chunk(
        "role-fit-en", "en", "role-fit", "Role relevance (evidence-based)",
        ["role", "frontend", "ai engineer", "software", "analyst", "suitable", "hire", "fullstack", "full-stack", "looking", "interested", "position"],
        "If asked what roles she is interested in or why she fits a position: use evidence-based role relevance — never claim automatic qualification for every job. Frontend Developer: Angular, Ionic, TypeScript, JavaScript, HTML/CSS, SCSS, RxJS, Capacitor, REST API integration, Figma, and mobile/web application development evidenced by SAUDIA training and the Metropolitan Museum app. AI / Machine Learning / NLP: Machine Learning, Deep Learning, Computer Vision, NLP, SLM fine-tuning (SFT, LoRA), model training and evaluation, image classification, segmentation, object detection, Generative AI and LLMs — evidenced by KHOTAA, skin-lesion classification, CrowdVision, AraInsights (Qwen/Gemma Arabic sentiment, Hugging Face publish), and the NVIDIA Generative AI LLMs certification. Software Developer: Python, Java, JavaScript, TypeScript, PHP, Dart, frontend and backend contributions, database and API integration — especially ShipSmart and AraInsights backend responsibilities. Data Analyst: Python, SQL, exploratory data analysis, Power BI, data preparation, model evaluation, and data interpretation. She is interested in software development and AI opportunities; map fit to the specific job requirements using this evidence.",
        ["cv-2026-11", "saudia-2025", "skin-cpcs432", "khotaa-report-2025-12", "arainsights-2026", "portfolio-live"],
        ["recruiter", "storytelling"],
    ))
    c.append(chunk(
        "role-fit-ar", "ar", "role-fit", "ملاءمة الأدوار (مبنية على الأدلة)",
        ["وظيفة", "دور", "مطور", "مهندس", "واجهات", "ذكاء", "تحليل", "تبحثين", "مناسبة"],
        "لو سألت وش نوع الوظائف المناسبة لها أو ليش نختارها لوظيفة معينة: الجواب يعتمد على الأدلة، مو تأهل تلقائي لأي مسمى. تطوير الواجهات: Angular وIonic وTypeScript وCapacitor وJavaScript وHTML/CSS وSCSS وRxJS وFigma وربط الخدمات — واضحة من تدريب السعودية ومتحف المتروبوليتان. الذكاء الاصطناعي وNLP: رؤية حاسوبية، تعلم عميق، NLP، ضبط SLMs (SFT وLoRA)، تصنيف صور، اكتشاف أجسام، وتقييم نماذج — عبر خطى وآفات الجلد وCrowdVision وAraInsights (Qwen/Gemma وتحليل المشاعر العربية ونشر Hugging Face)، مع شهادة الذكاء الاصطناعي التوليدي. تطوير البرمجيات: واجهات وBackend وقواعد بيانات وربط خدمات — خصوصاً في «شيب سمارت» ومسؤوليات Backend في AraInsights، مع Python وJava وJavaScript وTypeScript وPHP وDart. تحليل البيانات: Python وSQL والتحليل الاستكشافي وPower BI وتقييم النماذج. هي مهتمة بفرص تطوير البرمجيات والذكاء الاصطناعي، ونربط ملاءمتها بمتطلبات الوظيفة المحددة من واقع مشاريعها.",
        ["cv-2026-11", "saudia-2025", "skin-cpcs432", "khotaa-report-2025-12", "arainsights-2026", "portfolio-live"],
        ["recruiter", "storytelling"],
    ))

    # ── Recruiter Mode positioning (early-career, evidence-based) ──
    c.append(chunk(
        "recruiter-positioning-en", "en", "recruiter", "Recruiter positioning for Manar",
        [
            "recruiter", "hire", "interview", "introduce", "strengths", "early career",
            "junior", "why consider", "fit", "candidate", "hiring manager",
        ],
        "Recruiter positioning: Manar is a Computer Science graduate from King Abdulaziz University specializing in Artificial Intelligence with First-Class Honours. She has a multidisciplinary background spanning Artificial Intelligence, Software Engineering, and Data Analytics. Present her as a promising recent graduate / early-career technical candidate — persuasive but factual, never a senior engineer. Value to a technical team: multi-angle problem solving; practical work in data preparation, model experimentation/evaluation; web/mobile development and backend integration; collaboration and responsibility shown by leading the KHOTAA team while contributing technically. AI + Software Engineering: Deep Learning, Computer Vision, NLP (classification, detection, segmentation, Arabic sentiment); Angular, Ionic, Flutter, REST APIs, Firebase, backend services; KHOTAA combines AI/CV with a mobile app and simulated sensor data. Projects evidencing applied skills: KHOTAA (team lead; develop/integrate/test components; compared DL models and selected EfficientNetV2-S; sensor/data-flow simulation); Metropolitan Museum app at SAUDIA (Angular, Ionic, TypeScript, REST APIs); Skin Lesion Analysis (ResNet50, YOLOv8, SegFormer); AraInsights — SIC × Misk AI platform concept for Arabic review analytics (SLMs Qwen 2.5 3B and Gemma 4 E2B with SFT/LoRA; binary Positive/Negative; Manar: additional data cleaning, model training/evaluation, backend responsibilities, Hugging Face publish Manarbhhh/arainsights-gemma4-sentiment-lora; full platform still under development); ShipSmart (PHP, MySQL, JavaScript, TrackingMore API). Distinguishing as a recent graduate: First-Class Honours + AI specialization + multidisciplinary project practice + KHOTAA leadership with technical contribution. Early-career titles that may align depending on requirements: Junior AI/ML/CV/NLP Engineer; Junior Software Engineer; Frontend / Junior Web / Junior Application Developer; Junior Data Analyst; Junior BI Analyst. Accuracy: distinguish individual vs team work; project experience vs employment; simulation vs manufactured devices; no invented metrics, commercial deployment, or hiring guarantees.",
        ["cv-2026-11", "saudia-2025", "khotaa-report-2025-12", "portfolio-live"],
        ["recruiter", "storytelling"],
    ))
    c.append(chunk(
        "recruiter-positioning-ar", "ar", "recruiter", "تموضع منار لمسؤولي التوظيف",
        [
            "توظيف", "مقابلة", "مرشحة", "نقاط قوة", "خريجة", "مبتدئة", "وظيفة",
            "مناسبة", "لماذا", "ترشح", "مسؤول توظيف",
        ],
        "تموضع لمسؤولي التوظيف: منار خريجة علوم حاسب من جامعة الملك عبدالعزيز بتخصص الذكاء الاصطناعي ومرتبة الشرف الأولى. خلفيتها متعددة التخصصات تجمع الذكاء الاصطناعي وهندسة البرمجيات وتحليل البيانات. قدّمها كحديثة تخرج / مرشحة مبكرة واعدة — بأسلوب مقنع وواقعي، لا كمهندسة أولى أو خبيرة. عند الرد بالعربية: استخدم أسلوب سعودي مهني طبيعي ومتّزن (اللهجة السعودية البيضاء)، دون مبالغة في العامية أو الحماس التسويقي. قيمتها لفريق تقني: فهم المشكلات من زوايا متعددة؛ تجارب عملية في إعداد البيانات وتجربة النماذج وتقييمها؛ تطوير ويب/جوال وربط خدمات خلفية؛ تعاون ومسؤولية عبر قيادة فريق خُطى مع مساهمة تقنية. الجمع بين الذكاء الاصطناعي وهندسة البرمجيات: تعلّم عميق ورؤية حاسوبية وNLP؛ Angular وIonic وFlutter وREST APIs وFirebase وخدمات خلفية؛ خُطى يدمج AI/CV مع تطبيق جوال وبيانات حساسات بالمحاكاة. مشاريع تثبت التطبيق العملي: خُطى؛ تطبيق متحف المتروبوليتان في تدريب السعودية؛ Skin Lesion Analysis؛ AraInsights (SIC × Misk؛ Qwen/Gemma؛ Hugging Face Manarbhhh/arainsights-gemma4-sentiment-lora؛ المنصة قيد التطوير)؛ ShipSmart. ما يميزها كحديثة تخرج: مرتبة الشرف الأولى + تخصص AI + مشاريع متعددة المجالات + قيادة خُطى مع عمل تقني. مسميات مبكرة قد تتوافق حسب المتطلبات: Junior AI/ML/CV/NLP؛ Junior Software Engineer؛ Frontend / Junior Web / Junior Application Developer؛ Junior Data Analyst؛ Junior BI Analyst. الدقة: فرّق مساهمتها عن عمل الفريق؛ الخبرة بالمشاريع عن التوظيف؛ المحاكاة عن تصنيع جهاز؛ لا تخترع مقاييس أو نشرًا تجاريًا أو ضمان توظيف.",
        ["cv-2026-11", "saudia-2025", "khotaa-report-2025-12", "portfolio-live"],
        ["recruiter", "storytelling"],
    ))

    # ── This portfolio (site + ANURA) — separate from Manar's other project skills ──
    c.append(chunk(
        "portfolio-build-en", "en", "portfolio", "How this portfolio was built",
        [
            "portfolio", "website", "built", "build", "developed", "development", "stages",
            "how was this portfolio", "made this site", "created the portfolio", "anura",
            "ai tools", "cursor", "ongoing", "finished", "improving", "contribution", "role",
        ],
        "How was this portfolio built? Manar's portfolio was developed iteratively, starting with the interface design and core website structure, followed by the implementation of interactive features and the integration of ANURA, the AI assistant. The website uses core web technologies: HTML5, CSS3, and vanilla JavaScript, without frontend frameworks such as React or Vue. It features a custom design system, light and dark themes, bilingual support for Arabic and English, and responsive layouts. The development process was not simply a matter of relying on AI tools to generate the entire website. Manar was actively involved in building and developing the portfolio, implementing features, organizing the website's components, integrating different services, reviewing the results, and refining the experience. AI tools were used as supporting tools to assist with certain tasks and explore solutions, while Manar remained involved in the development process and the technical decisions. Was it built entirely with AI? No — AI tools support her workflow; they do not replace her development work or technical involvement. Is the portfolio finished? No. Manar continues to work on it, introduce improvements, add new features, and enhance both the user experience and ANURA. The current version represents one stage in an evolving development journey, not the final product. Do not invent specific tools, stages, or responsibilities beyond this documented account. Distinguish this portfolio's stack from technologies Manar uses in other projects.",
        ["portfolio-live"],
        ["recruiter", "storytelling"],
    ))
    c.append(chunk(
        "portfolio-build-ar", "ar", "portfolio", "كيف بُني هذا البورتفوليو",
        [
            "بورتفوليو", "معرض", "موقع", "بناء", "تطوير", "مراحل", "كيف تم بناء",
            "أنورا", "ذكاء اصطناعي", "أدوات", "انتهى", "تحسين", "دور منار", "مساهمة",
        ],
        "كيف تم بناء هذا البورتفوليو؟ تم بناء بورتفوليو منار بشكل تدريجي، بدءًا من تصميم الواجهة وتطوير الهيكل الأساسي للموقع، ثم تنفيذ التفاعلات والخصائص المختلفة، وصولًا إلى دمج المساعدة الذكية أنورا وتطوير نظامها. اعتمد الموقع على تقنيات الويب الأساسية، وهي HTML5 وCSS3 وJavaScript، دون استخدام أطر عمل للواجهة الأمامية مثل React أو Vue. وتم تطوير تصميم مخصص يدعم الوضع الفاتح والداكن، واللغتين العربية والإنجليزية، مع مراعاة تجربة المستخدم وتوافق الموقع مع مختلف أحجام الشاشات. لم يكن بناء الموقع مجرد اعتماد على أدوات الذكاء الاصطناعي لتوليد الصفحات أو الأكواد؛ فقد شاركت منار بنفسها في عملية التطوير، وتنفيذ الخصائص، وتنظيم مكونات الموقع، ودمج الخدمات والأنظمة المختلفة، ومراجعة النتائج وتحسينها. استخدمت أدوات الذكاء الاصطناعي كوسيلة مساعدة لتسريع بعض المهام واستكشاف الحلول، مع استمرارها في فهم التنفيذ ومراجعته وتطويره. هل بُني بالكامل بأدوات الذكاء الاصطناعي؟ لا — الأدوات تدعم سير عملها ولا تستبدل مشاركتها التقنية. هل انتهى التطوير؟ لا. لا تزال منار تعمل عليه، وتضيف إليه التحسينات والخصائص الجديدة، وتطوّر تجربة المستخدم والمساعدة الذكية باستمرار. لذلك، النسخة الحالية تمثل مرحلة من رحلة تطوير مستمرة وليست النهاية. لا تُخترع أدوات أو مراحل أو مسؤوليات غير موثّقة. وميّز تقنيات هذا البورتفوليو عن التقنيات اللي تستخدمها منار في مشاريع أخرى.",
        ["portfolio-live"],
        ["recruiter", "storytelling"],
    ))
    c.append(chunk(
        "portfolio-stack-en", "en", "portfolio-stack", "Portfolio technology stack",
        [
            "portfolio tech", "portfolio stack", "technologies used to build", "html5", "css3",
            "vanilla javascript", "cloudflare", "workers", "wrangler", "gpt-4o", "qwen",
            "bge-m3", "embeddings", "rag", "knowledge.json", "hosting", "deploy",
        ],
        "What technologies and tools were used to build this portfolio? Keep this stack separate from Manar's broader skills in other projects. Portfolio frontend: HTML5 for website structure and static pages; CSS3 for custom styling, the design system, and light/dark themes; vanilla JavaScript for interactions and frontend functionality; Google Fonts — Manrope, Cairo, Playfair Display, and Space Mono. ANURA frontend: vanilla JavaScript and CSS; client-side internationalization (i18n); Arabic and English support including RTL; local knowledge base using knowledge.json and chunked retrieval; hybrid RAG combining keyword matching and semantic retrieval. ANURA backend and AI: Cloudflare Workers and Wrangler; Cloudflare Workers AI; GPT-4o as the primary chat model; Qwen as the fallback chat model; BGE-M3 for embeddings; optional OpenAI text-embedding-3-small support; Node.js scripts for embedding generation and retrieval evaluation; Python for knowledge corpus preparation. Deployment and hosting: static hosting for the portfolio website; Cloudflare Workers for ANURA's backend; Wrangler for deployment and backend management. Do not introduce technologies that are not part of this actual portfolio stack.",
        ["portfolio-live"],
        ["recruiter", "storytelling"],
    ))
    c.append(chunk(
        "portfolio-stack-ar", "ar", "portfolio-stack", "تقنيات بناء البورتفوليو",
        [
            "تقنيات البورتفوليو", "ستاك", "html5", "css3", "جافاسكربت", "cloudflare",
            "workers", "wrangler", "gpt-4o", "qwen", "bge-m3", "تضمينات", "rag",
            "استضافة", "نشر", "knowledge",
        ],
        "إيش التقنيات والأدوات المستخدمة في بناء هذا البورتفوليو؟ هالتقنيات خاصة بالموقع وأنورا، ومو نفس قائمة مهارات منار في مشاريعها الأخرى. واجهة البورتفوليو: HTML5 لهيكل الصفحات الثابتة، وCSS3 للتصميم المخصص ونظام الألوان والوضع الفاتح والداكن، وJavaScript العادي للتفاعلات، وخطوط Google Fonts وهي Manrope وCairo وPlayfair Display وSpace Mono. واجهة أنورا: JavaScript وCSS، وترجمة من جهة العميل بين العربية والإنجليزية مع دعم RTL، وقاعدة معرفة محلية عبر knowledge.json والاسترجاع المجزّأ، وRAG هجين يجمع مطابقة الكلمات المفتاحية مع الاسترجاع الدلالي. خلفية أنورا والذكاء الاصطناعي: Cloudflare Workers وWrangler، وCloudflare Workers AI، وGPT-4o كنموذج محادثة أساسي، وQwen كنموذج احتياطي، وBGE-M3 للتضمينات مع دعم اختياري لـ OpenAI text-embedding-3-small، وسكربتات Node.js لتوليد التضمينات وتقييم الاسترجاع، وPython لتجهيز قاعدة المعرفة. النشر والاستضافة: استضافة ثابتة لموقع البورتفوليو، وCloudflare Workers لخلفية أنورا، وWrangler للنشر وإدارة الـ Worker. لا تُضف تقنيات ليست ضمن ستاك هذا البورتفوليو الفعلي.",
        ["portfolio-live"],
        ["recruiter", "storytelling"],
    ))

    c.append(chunk(
        "assistant-en", "en", "assistant", "About ANURA",
        ["anura", "أنورا", "assistant", "who are you", "about"],
        "ANURA is Manar Alharbi’s AI portfolio companion. It helps visitors and recruiters explore her educational background, technical skills, training experience, projects, certifications, and professional interests. ANURA answers using verified indexed information from the portfolio knowledge base in Arabic or English. It never discloses GPA or other restricted private academic details, and never discloses names of students, teammates, doctors, supervisors, or instructors — only Manar Alharbi may be named.",
        [],
        ["recruiter"],
    ))
    c.append(chunk(
        "assistant-ar", "ar", "assistant", "عن أنورا",
        ["أنورا", "anura", "مساعدة", "من أنت", "عن"],
        "أنورا (ANURA) المساعدة الذكية لمعرض أعمال منار الحربي. تساعد الزوّار ومسؤولي التوظيف يتعرّفون على تعليم منار، مهاراتها، تدريبها، مشاريعها، شهاداتها، واهتماماتها المهنية. ترد من المعلومات الموثّقة والمفهرسة في قاعدة معرفة المعرض، بالعربي أو الإنجليزي. ما تفصح عن المعدل ولا التفاصيل الأكاديمية الخاصة، وما تذكر أسماء طلاب أو زملاء أو دكاترة أو مشرفين أو مدرّسين — الاسم المسموح بس هو منار الحربي.",
        [],
        ["recruiter"],
    ))

    # Final privacy pass
    cleaned = []
    for item in c:
        if re.search(r"\b4\.88\b|\bGPA\s*\d", item["text"], re.I):
            item["text"] = scrub(item["text"])
        if "4.88" in item["text"] or re.search(r"\bGPA\b.*\d", item["text"], re.I):
            continue  # drop unsafe chunk entirely
        cleaned.append(item)
    return cleaned


def main() -> None:
    chunks = build_chunks()
    joined = "\n".join(ch["text"] for ch in chunks)
    leaks = []
    if re.search(r"4\.88", joined):
        leaks.append("4.88")
    if re.search(r"GPA\s*[:-]?\s*\d", joined, re.I):
        leaks.append("GPA+number")
    if re.search(r"2206712|50\s*731\s*6914", joined):
        leaks.append("student-id-or-phone")
    for name in BLOCKED_NAMES:
        if name and name.lower() in joined.lower():
            leaks.append(f"name:{name}")

    payload = {
        "assistant": {
            "name_en": "ANURA",
            "name_ar": "أنورا",
            "title_en": "Your AI Portfolio Companion",
            "title_ar": "مساعدتك الذكية لمعرض الأعمال",
        },
        "privacy": {
            "forbidden_topics": [
                "gpa", "grade", "grades", "transcript", "درجات", "المعدل", "معدل",
                "classmate", "teammate", "supervisor", "instructor", "doctor name",
                "زميل", "مشرف", "دكتور", "مدرس",
            ],
            "authorized_name_en": "Manar Alharbi",
            "authorized_name_ar": "منار الحربي",
            "gpa_refuse_en": "That information is private and isn’t available for disclosure.",
            "gpa_refuse_ar": "هذه المعلومة خاصة وغير متاحة للمشاركة.",
            "names_refuse_en": "I can share information about Manar’s work and projects, but I don’t disclose other individuals’ personal information.",
            "names_refuse_ar": "يمكنني مشاركة المعلومات المتعلقة بأعمال منار ومشاريعها، لكنني لا أفصح عن المعلومات الشخصية للأفراد الآخرين.",
            "blocked_names": BLOCKED_NAMES,
            "excluded_from_index": [
                "GPA and any numeric grade averages",
                "Transcripts / course grades",
                "Student IDs",
                "Phone numbers",
                "Training report evaluation scores",
                "Unauthorized personal names (students, teammates, doctors, supervisors, instructors)",
            ],
            "leak_check_passed": len(leaks) == 0,
            "leak_check_findings": leaks,
        },
        "sources_manifest": "sources.json",
        "chunk_count": len(chunks),
        "chunks": chunks,
    }
    OUT.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Wrote {OUT} with {len(chunks)} chunks; leak_check_passed={len(leaks)==0} findings={leaks}")


if __name__ == "__main__":
    main()
