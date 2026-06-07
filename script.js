// ==================== GLOBAL VARIABLES ====================
let currentLang = localStorage.getItem('language') || 'en';
let currentUser = null;
let users = [];
let userProgress = {};
let selectedCategory = null;
let selectedCareer = null;
let selectedSkill = null;
let orders = [];
let currentPage = 'careers';

// ==================== HELPER FUNCTIONS ====================
function t(key) {
    return translations[currentLang][key] || key;
}

function showToast(msg) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = msg;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

function generateUserId() {
    return String(users.filter(u => !u.isAdmin).length + 1).padStart(10, '0');
}

function generateOrderId() {
    return 'ORD' + Date.now() + Math.floor(Math.random() * 1000);
}

function getCategoryName(cat) {
    if (currentLang === 'en') return cat.nameEn;
    if (currentLang === 'hi') return cat.nameHi;
    return cat.nameKn;
}

function getQuestionText(q) {
    if (currentLang === 'en') return q.textEn;
    if (currentLang === 'hi') return q.textHi;
    return q.textKn;
}

// ==================== UNIQUE CAREER CONTENT GENERATOR ====================
function getCareerContent(careerName) {
    const careerLower = careerName.toLowerCase();
    
    // AI ENGINEER CONTENT
    if (careerLower === "ai engineer") {
        return {
            overview: getAIOverview(),
            roadmap: getAIRoadmap(),
            education: getAIEducation(),
            skills: getAISkills(),
            salary: getAISalary(),
            companies: getAICompanies(),
            future: getAIFuture(),
            certifications: getAICertifications(),
            resources: getAIResources(),
            tips: getAITips(),
            topColleges: getAIColleges()
        };
    }
    
    // WEB DEVELOPER CONTENT
    if (careerLower === "web developer") {
        return {
            overview: getWebOverview(),
            roadmap: getWebRoadmap(),
            education: getWebEducation(),
            skills: getWebSkills(),
            salary: getWebSalary(),
            companies: getWebCompanies(),
            future: getWebFuture(),
            certifications: getWebCertifications(),
            resources: getWebResources(),
            tips: getWebTips(),
            topColleges: getWebColleges()
        };
    }
    
    // DOCTOR CONTENT
    if (careerLower === "doctor") {
        return {
            overview: getDoctorOverview(),
            roadmap: getDoctorRoadmap(),
            education: getDoctorEducation(),
            skills: getDoctorSkills(),
            salary: getDoctorSalary(),
            companies: getDoctorCompanies(),
            future: getDoctorFuture(),
            certifications: getDoctorCertifications(),
            resources: getDoctorResources(),
            tips: getDoctorTips(),
            topColleges: getDoctorColleges()
        };
    }
    
    // IAS OFFICER CONTENT
    if (careerLower === "ias officer") {
        return {
            overview: getIASOverview(),
            roadmap: getIASRoadmap(),
            education: getIASEducation(),
            skills: getIASSkills(),
            salary: getIASSalary(),
            companies: getIASCompanies(),
            future: getIASFuture(),
            certifications: getIASCertifications(),
            resources: getIASResources(),
            tips: getIASTips(),
            topColleges: getIASColleges()
        };
    }
    
    // SCIENTIST CONTENT
    if (careerLower === "scientist") {
        return {
            overview: getScientistOverview(),
            roadmap: getScientistRoadmap(),
            education: getScientistEducation(),
            skills: getScientistSkills(),
            salary: getScientistSalary(),
            companies: getScientistCompanies(),
            future: getScientistFuture(),
            certifications: getScientistCertifications(),
            resources: getScientistResources(),
            tips: getScientistTips(),
            topColleges: getScientistColleges()
        };
    }
    
    // DEFAULT CONTENT
    return getDefaultContent(careerName);
}

// ==================== AI ENGINEER CONTENT FUNCTIONS ====================
function getAIOverview() {
    if (currentLang === 'en') {
        return `🤖 <strong style="color:#667eea; font-size:24px;">What is an AI Engineer? Complete Career Guide</strong><br><br><strong>🌟 Introduction to AI Engineering</strong><br><br>An AI Engineer is a specialized professional who builds, trains, and deploys artificial intelligence models and systems that can mimic human intelligence. Unlike traditional software developers who write explicit instructions for computers, AI Engineers create systems that learn from data and improve over time. This cutting-edge field combines computer science, mathematics, statistics, and domain expertise to solve complex problems that were previously impossible to automate.<br><br><strong>🎯 Core Responsibilities</strong><br><br>• Design and implement machine learning algorithms including supervised learning (classification, regression), unsupervised learning (clustering), and reinforcement learning.<br><br>• Build ETL pipelines to collect, clean, and preprocess massive datasets using tools like Apache Spark, Pandas, and SQL.<br><br>• Train models using distributed computing on GPU/TPU clusters with hyperparameter tuning and cross-validation.<br><br>• Deploy models to production using Docker, Kubernetes, AWS SageMaker, or Google Vertex AI.<br><br>• Stay current with latest research papers from NeurIPS, ICML, ICLR, CVPR.<br><br><strong>🏢 Work Environment</strong><br><br>AI Engineers work in tech giants (Google Brain, DeepMind), AI startups, research labs, and enterprise companies. Remote work is common.<br><br><strong>💡 Why Choose AI Engineering?</strong><br><br>• High Impact - Transform industries<br>• Excellent Compensation - Top 5% of tech salaries<br>• Intellectual Challenge - Every day brings new problems<br>• Future-Proof Career - 97 million AI jobs by 2027<br>• Global Opportunities - Work anywhere in the world<br><br><strong>⚠️ Challenges</strong><br><br>• Steep learning curve requiring strong mathematics<br>• Rapid changes - lifelong learning mandatory<br>• Expensive compute resources (GPUs/TPUs)<br>• Data requirements - large, high-quality datasets needed<br><br>This career is perfect for those who love mathematics, programming, and solving complex problems!`;
    } else if (currentLang === 'hi') {
        return `🤖 <strong style="color:#667eea; font-size:24px;">एआई इंजीनियर क्या है? संपूर्ण करियर गाइड</strong><br><br>एआई इंजीनियर एक विशेषज्ञ है जो कृत्रिम बुद्धिमत्ता मॉडल और सिस्टम बनाता है। यह क्षेत्र कंप्यूटर विज्ञान, गणित और सांख्यिकी को जोड़ता है।<br><br>एआई इंजीनियर मशीन लर्निंग एल्गोरिदम डिजाइन करते हैं, बड़े डेटासेट को प्रोसेस करते हैं, और मॉडल को प्रोडक्शन में डिप्लॉय करते हैं।<br><br>यह करियर उन लोगों के लिए है जो गणित और प्रोग्रामिंग से प्यार करते हैं!`;
    } else {
        return `🤖 <strong style="color:#667eea; font-size:24px;">ಏಐ ಇಂಜಿನಿಯರ್ ಎಂದರೇನು? ಸಂಪೂರ್ಣ ವೃತ್ತಿ ಮಾರ್ಗದರ್ಶಿ</strong><br><br>ಏಐ ಇಂಜಿನಿಯರ್ ಒಬ್ಬ ವಿಶೇಷ ವೃತ್ತಿಪರನಾಗಿದ್ದು, ಕೃತಕ ಬುದ್ಧಿಮತ್ತೆ ಮಾದರಿಗಳು ಮತ್ತು ವ್ಯವಸ್ಥೆಗಳನ್ನು ನಿರ್ಮಿಸುತ್ತಾನೆ. ಈ ಕ್ಷೇತ್ರವು ಕಂಪ್ಯೂಟರ್ ವಿಜ್ಞಾನ, ಗಣಿತ ಮತ್ತು ಸಂಖ್ಯಾಶಾಸ್ತ್ರವನ್ನು ಸಂಯೋಜಿಸುತ್ತದೆ.<br><br>ಏಐ ಇಂಜಿನಿಯರ್ಗಳು ಯಂತ್ರ ಕಲಿಕೆಯ ಕ್ರಮಾವಳಿಗಳನ್ನು ವಿನ್ಯಾಸಗೊಳಿಸುತ್ತಾರೆ, ದೊಡ್ಡ ಡೇಟಾಸೆಟ್ಗಳನ್ನು ಸಂಸ್ಕರಿಸುತ್ತಾರೆ ಮತ್ತು ಮಾದರಿಗಳನ್ನು ನಿಯೋಜಿಸುತ್ತಾರೆ.<br><br>ಗಣಿತ ಮತ್ತು ಪ್ರೋಗ್ರಾಮಿಂಗ್ ಅನ್ನು ಪ್ರೀತಿಸುವವರಿಗೆ ಈ ವೃತ್ತಿ ಸೂಕ್ತವಾಗಿದೆ!`;
    }
}

function getAIRoadmap() {
    if (currentLang === 'en') {
        return `🗺️ <strong style="color:#667eea; font-size:24px;">Complete Roadmap to Become an AI Engineer</strong><br><br><strong>📚 YEAR 1: Foundation (6-12 months)</strong><br><br><strong>Months 1-3: Programming</strong><br>• Learn Python thoroughly (variables, loops, functions, classes)<br>• Master data structures (lists, dicts, trees, graphs)<br>• Practice LeetCode (100+ problems)<br><br><strong>Months 4-6: Mathematics</strong><br>• Linear Algebra: Vectors, matrices, eigenvalues, SVD<br>• Calculus: Derivatives, gradients, optimization<br>• Probability & Statistics: Distributions, Bayes theorem<br><br><strong>Months 7-9: Data Manipulation</strong><br>• NumPy, Pandas, Matplotlib, Seaborn<br>• SQL: Joins, subqueries, window functions<br>• Build 5 analysis projects<br><br><strong>Months 10-12: Introductory ML</strong><br>• Scikit-learn: regression, classification, clustering<br>• Model evaluation, feature engineering<br>• Kaggle competition participation<br><br><strong>📈 YEAR 2: Core AI & Deep Learning</strong><br><br><strong>Months 13-16: Deep Learning</strong><br>• Complete Andrew Ng's Deep Learning Specialization<br>• Neural networks, backpropagation, optimizers<br>• TensorFlow and PyTorch basics<br><br><strong>Months 17-20: Advanced Architectures</strong><br>• Computer Vision: CNNs, ResNet, YOLO<br>• NLP: RNNs, LSTMs, Transformers, BERT, GPT<br>• Generative Models: GANs, Diffusion models<br><br><strong>Months 21-24: MLOps & Deployment</strong><br>• Docker, Kubernetes for deployment<br>• AWS SageMaker, Google Vertex AI<br>• MLflow for model tracking<br>• CI/CD for ML pipelines<br><br><strong>🚀 YEAR 3-4: Specialization & Career</strong><br><br><strong>Choose Specialization:</strong><br>• Computer Vision (object detection, segmentation)<br>• NLP (LLMs, RAG, prompt engineering)<br>• Reinforcement Learning (robotics, game AI)<br><br><strong>Job Preparation:</strong><br>• Build portfolio of 15+ projects<br>• LeetCode (200+ problems)<br>• System design for AI<br>• Network on LinkedIn<br>• Apply to FAANG, startups, research labs<br><br>💡 Start building projects from Day 1 - theory alone won't get you hired!`;
    } else {
        return `🗺️ <strong style="color:#667eea; font-size:24px;">एआई इंजीनियर बनने का रोडमैप</strong><br><br><strong>साल 1: नींव (6-12 महीने)</strong><br>• पायथन प्रोग्रामिंग सीखें<br>• गणित (लीनियर अलजेब्रा, कैलकुलस, प्रोबेबिलिटी)<br>• डाटा मैनिपुलेशन (पांडा, नम्पी)<br>• मशीन लर्निंग बेसिक्स<br><br><strong>साल 2: कोर एआई और डीप लर्निंग</strong><br>• डीप लर्निंग स्पेशलाइजेशन<br>• कंप्यूटर विजन और NLP<br>• एमएलओप्स और डिप्लॉयमेंट<br><br>💡 2-3 साल में एक्सपर्ट बन सकते हैं!`;
    }
}

function getAIEducation() {
    if (currentLang === 'en') {
        return `🎓 <strong style="color:#667eea; font-size:24px;">Educational Pathways for AI Engineer</strong><br><br><strong>📖 Minimum Qualifications</strong><br><br>• Bachelor's in CS, AI, Data Science, Mathematics, or Statistics<br>• Strong Python programming skills<br>• Mathematics: Linear Algebra, Calculus, Probability, Statistics<br>• Minimum 60-70% aggregate or 7.5+ CGPA<br><br><strong>🏫 Top Indian Colleges</strong><br><br>• IIT Bombay (JEE Advanced rank 200) - Fees ₹8-10 Lakhs<br>• IIT Delhi (rank 300) - Average package ₹30-40 LPA<br>• IIT Madras (rank 400) - Strong AI research center<br>• IIIT Hyderabad (JEE Main 5000-8000) - Research-intensive<br>• BITS Pilani (BITSAT 400+) - Flexible curriculum<br>• NIT Trichy (JEE Main 10000-15000) - Good placement<br><br><strong>🌍 International Colleges</strong><br><br>• Carnegie Mellon University (USA) - BS in AI, SAT 1500+<br>• Stanford University (USA) - BS in CS with AI, SAT 1550+<br>• MIT (USA) - Course 6-9: CS & AI, SAT 1530+<br>• UC Berkeley (USA) - BA/BS in CS with AI, 11% acceptance<br><br><strong>🎯 Higher Education</strong><br><br><strong>Master's in AI/ML (2 years)</strong><br>• India: IISc Bangalore, IITs, IIIT Hyderabad<br>• USA: Stanford, CMU, Georgia Tech (OMSCS $7,000)<br>• Europe: ETH Zurich, EPFL (many tuition-free)<br><br><strong>PhD in AI (3-6 years)</strong><br>• Fully funded with stipend ($30,000-50,000/year)<br>• Top programs: MIT CSAIL, Stanford AI Lab, CMU MLD<br><br>💡 The best AI Engineers combine formal education with continuous self-learning!`;
    } else {
        return `🎓 <strong style="color:#667eea; font-size:24px;">एआई इंजीनियर के लिए शैक्षिक पथ</strong><br><br><strong>न्यूनतम योग्यता</strong><br>• बी.टेक सीएसई, एआई, डाटा साइंस में<br>• पायथन प्रोग्रामिंग में मजबूत पकड़<br>• गणित: लीनियर अलजेब्रा, कैलकुलस, प्रोबेबिलिटी<br><br><strong>शीर्ष भारतीय कॉलेज</strong><br>• आईआईटी बॉम्बे, दिल्ली, मद्रास<br>• आईआईआईटी हैदराबाद<br>• बीआईटीएस पिलानी<br>• एनआईटी त्रिची<br><br><strong>अंतर्राष्ट्रीय कॉलेज</strong><br>• स्टैनफोर्ड, एमआईटी, कार्नेगी मेलन<br>• यूसी बर्कले, कैम्ब्रिज<br><br>💡 फॉर्मल एजुकेशन के साथ सेल्फ लर्निंग भी जरूरी है!`;
    }
}

function getAISkills() {
    return `⚡ <strong style="color:#667eea; font-size:24px;">Essential Skills for AI Engineer (50+ skills)</strong><br><br><strong>🔧 PROGRAMMING LANGUAGES:</strong><br><span class="skill-badge">Python (Expert)</span> <span class="skill-badge">SQL</span> <span class="skill-badge">R</span> <span class="skill-badge">C++</span> <span class="skill-badge">Java</span><br><br><strong>📚 ML/DEEP LEARNING FRAMEWORKS:</strong><br><span class="skill-badge">TensorFlow</span> <span class="skill-badge">PyTorch</span> <span class="skill-badge">Keras</span> <span class="skill-badge">Scikit-learn</span> <span class="skill-badge">XGBoost</span><br><br><strong>📊 DATA TOOLS:</strong><br><span class="skill-badge">NumPy</span> <span class="skill-badge">Pandas</span> <span class="skill-badge">Matplotlib</span> <span class="skill-badge">Seaborn</span> <span class="skill-badge">Plotly</span><br><br><strong>🧮 MATHEMATICS:</strong><br><span class="skill-badge">Linear Algebra</span> <span class="skill-badge">Calculus</span> <span class="skill-badge">Probability</span> <span class="skill-badge">Statistics</span><br><br><strong>☁️ MLOPS & DEPLOYMENT:</strong><br><span class="skill-badge">Docker</span> <span class="skill-badge">Kubernetes</span> <span class="skill-badge">MLflow</span> <span class="skill-badge">AWS/GCP</span><br><br><strong>🤖 ADVANCED CONCEPTS:</strong><br><span class="skill-badge">Neural Networks</span> <span class="skill-badge">CNNs</span> <span class="skill-badge">RNNs/LSTMs</span> <span class="skill-badge">Transformers</span> <span class="skill-badge">GANs</span><br><br><strong>🧠 SOFT SKILLS:</strong><br><span class="skill-badge">Problem Solving</span> <span class="skill-badge">Critical Thinking</span> <span class="skill-badge">Communication</span> <span class="skill-badge">Teamwork</span><br><br>💡 Practice on Kaggle, implement papers, contribute to open-source!`;
}

function getAISalary() {
    return `💰 <strong style="color:#667eea; font-size:24px;">AI Engineer Salary Structure</strong><br><br><strong>🇮🇳 INDIA (INR)</strong><br>• Fresher (0-1 year): ₹8-14 LPA<br>• Junior (1-3 years): ₹14-22 LPA<br>• Mid-Level (3-5 years): ₹22-35 LPA<br>• Senior (5-8 years): ₹35-55 LPA<br>• Lead/Principal (8+ years): ₹55 LPA - 1.2 Cr<br><br><strong>🌍 USA (USD)</strong><br>• Entry Level: $110,000 - $140,000<br>• Mid Level: $150,000 - $190,000<br>• Senior Level: $200,000 - $280,000<br>• FAANG: $250,000 - $450,000 with RSUs<br><br><strong>🏢 COMPANY-WISE (India)</strong><br>• FAANG: ₹30-70 LPA<br>• AI Startups: ₹15-35 LPA + Equity<br>• Product Companies: ₹20-45 LPA<br>• IT Services: ₹6-15 LPA<br><br>💡 Benefits: Bonus (10-30%), Stock options, Health insurance, Learning budget`;
}

function getAICompanies() {
    return `🏢 <strong style="color:#667eea; font-size:24px;">Top Companies Hiring AI Engineers</strong><br><br><strong>🔝 BIG TECH</strong><br>• Google (DeepMind, Google Brain) - TensorFlow, TPUs<br>• Microsoft (Azure AI, OpenAI partnership)<br>• Amazon (AWS AI, Alexa)<br>• Meta (FAIR, PyTorch)<br>• Apple, NVIDIA, IBM<br><br><strong>🇮🇳 INDIAN COMPANIES</strong><br>• Flipkart - AI for recommendations<br>• Swiggy - ML for delivery optimization<br>• Ola - AI for mobility<br>• Razorpay - ML for fraud detection<br>• Unacademy - AI for personalized learning<br><br><strong>🚀 AI STARTUPS</strong><br>• Krutrim AI - Indian LLM<br>• Sarvam AI - Indic language models<br>• CoRover - Conversational AI<br>• Niramai - Healthcare AI<br><br>💡 Strong GitHub portfolio (15+ projects), Kaggle top 10% needed!`;
}

function getAIFuture() {
    return `🔮 <strong style="color:#667eea; font-size:24px;">Future Scope of AI Engineering</strong><br><br><strong>📈 MARKET GROWTH</strong><br>• Global AI market: $1.8 trillion by 2030<br>• CAGR 37% from 2024-2030<br>• 97 million AI jobs by 2027<br><br><strong>🚀 EMERGING TRENDS</strong><br>• Generative AI (GPT-5, Gemini, Claude)<br>• Multimodal AI - text, image, audio, video<br>• Edge AI - running models on devices<br>• Federated Learning - privacy-preserving AI<br>• Responsible AI - ethics, bias, fairness<br>• AI Agents - autonomous decision-making<br><br><strong>🌍 GEOGRAPHIC HOTSPOTS</strong><br>• India: Bangalore, Hyderabad, Pune, Gurgaon<br>• USA: Bay Area, Seattle, NYC, Austin<br>• Europe: London, Berlin, Zurich<br><br>✅ AI Engineering is one of the most promising careers of the 21st century!`;
}

function getAICertifications() {
    return `📜 <strong style="color:#667eea; font-size:24px;">Top Certifications for AI Engineer</strong><br><br><strong>🏆 ENTRY LEVEL (₹5,000-20,000)</strong><br>• IBM AI Engineering Professional Certificate<br>• Google AI for Everyone (Free)<br>• DeepLearning.AI TensorFlow Developer<br><br><strong>🎯 MID-LEVEL (₹20,000-50,000)</strong><br>• AWS Certified Machine Learning - Specialty<br>• Google Professional ML Engineer<br>• Microsoft Azure AI Engineer Associate<br><br><strong>⭐ ADVANCED (₹50,000-2,00,000)</strong><br>• NVIDIA DLI Certifications<br>• Stanford AI Graduate Certificate<br><br>💡 Certifications help but projects matter more! Build a strong portfolio on GitHub.`;
}

function getAIResources() {
    return `📚 <strong style="color:#667eea; font-size:24px;">Best Resources to Learn AI Engineering</strong><br><br><strong>🎓 ONLINE COURSES</strong><br>• DeepLearning.AI Specialization (Andrew Ng) - Best for beginners<br>• Fast.ai Practical Deep Learning - Free, code-first<br>• Stanford CS229 (Andrew Ng) - Free on YouTube<br><br><strong>🆓 FREE RESOURCES</strong><br>• Google Colab - Free GPU notebooks<br>• Kaggle Learn - Free micro-courses<br>• Hugging Face Course - NLP focused<br>• Deep Learning Book - Free online<br><br><strong>📖 MUST-READ BOOKS</strong><br>• Pattern Recognition and ML (Bishop)<br>• Deep Learning (Goodfellow)<br>• Hands-On ML with Scikit-Learn (Géron)<br><br>💡 Start with Andrew Ng's course, then build projects immediately!`;
}

function getAITips() {
    return `💡 <strong style="color:#667eea; font-size:24px;">Success Tips for AI Engineers</strong><br><br><strong>🚀 TECHNICAL EXCELLENCE</strong><br>• Master Python first - 3-6 months dedicated practice<br>• Implement papers from scratch - best way to learn<br>• Build end-to-end projects - from data to deployment<br>• Contribute to open-source - PyTorch, Hugging Face<br>• Win Kaggle competitions - aim for top 10%<br><br><strong>📈 CAREER GROWTH</strong><br>• Specialize in one domain (NLP, CV, or RL)<br>• Get published at NeurIPS, ICML, ICLR<br>• Network actively - follow AI researchers<br>• Attend conferences (NeurIPS, ICML)<br>• Read 5 research papers per week<br><br><strong>💼 JOB SEARCH</strong><br>• Portfolio of 15+ projects on GitHub<br>• Write detailed case studies<br>• Get referrals from alumni<br>• Prepare for interviews - LeetCode (200+ problems)<br>• Negotiate offers - always get multiple offers<br><br>💡 Consistency beats intensity. Small daily improvements lead to mastery!`;
}

function getAIColleges() {
    return `🎓 <strong style="color:#667eea; font-size:24px;">Top Colleges for AI Engineering</strong><br><br><strong>🇮🇳 INDIA (Government)</strong><br>• IIT Bombay - JEE Advanced rank 200<br>• IIT Delhi - JEE Advanced rank 300<br>• IIT Madras - JEE Advanced rank 400<br>• IIIT Hyderabad - JEE Main rank 5000-8000<br>• NIT Trichy - JEE Main rank 10000-15000<br>• BITS Pilani - BITSAT score 400+<br><br><strong>🏫 PRIVATE COLLEGES (India)</strong><br>• VIT Vellore - VITEEE rank 5000<br>• SRM University - SRMJEEE rank 10000<br>• Manipal Institute - MET rank 3000<br><br><strong>🌍 INTERNATIONAL</strong><br>• Stanford University (USA) - SAT 1550+<br>• MIT (USA) - SAT 1530+<br>• Carnegie Mellon (USA) - SAT 1500+<br><br>💡 College brand helps but projects and skills matter more!`;
}

// ==================== WEB DEVELOPER CONTENT ====================
function getWebOverview() {
    if (currentLang === 'en') {
        return `🌐 <strong style="color:#667eea; font-size:24px;">What is a Web Developer? Complete Career Guide</strong><br><br><strong>🌟 Introduction to Web Development</strong><br><br>A Web Developer builds and maintains websites and web applications. They work on frontend (user interface), backend (servers/databases), or full-stack (both), creating the digital experiences we use daily. Web development is one of the most in-demand tech careers with excellent growth prospects.<br><br><strong>🎯 Core Responsibilities</strong><br><br>• Build responsive, user-friendly websites using HTML, CSS, JavaScript<br>• Develop server-side logic and APIs using Node.js, Python, PHP, or Java<br>• Integrate databases (MySQL, PostgreSQL, MongoDB) for data storage<br>• Ensure cross-browser compatibility and responsive design<br>• Optimize website performance and loading speed<br>• Implement security best practices (HTTPS, input validation, authentication)<br>• Collaborate with designers, product managers, and other developers<br>• Maintain and update existing websites and applications<br><br><strong>🏢 Work Environment</strong><br><br>Web Developers work in tech companies, startups, agencies, or as freelancers. Many work remotely. Typical hours are 40-45/week with flexible schedules.<br><br><strong>💡 Why Choose Web Development?</strong><br><br>• High demand - every business needs a website<br>• Excellent entry-level opportunities - no degree always required<br>• Creative work - bring designs to life<br>• Remote-friendly - work from anywhere<br>• Quick to learn - can get job in 6-12 months<br>• Freelance opportunities - earn extra income<br><br><strong>⚠️ Challenges</strong><br><br>• Rapidly changing technologies - need continuous learning<br>• Browser compatibility issues - testing required<br>• Security concerns - must stay updated<br>• Debugging can be time-consuming<br><br>Web development is perfect for creative problem-solvers who enjoy building things!`;
    } else {
        return `🌐 <strong style="color:#667eea; font-size:24px;">वेब डेवलपर क्या है? संपूर्ण करियर गाइड</strong><br><br>वेब डेवलपर वेबसाइट और वेब एप्लिकेशन बनाता है। यह सबसे अधिक डिमांड वाला टेक करियर है।<br><br>वेब डेवलपर HTML, CSS, JavaScript का उपयोग करके वेबसाइट बनाते हैं, बैकएंड लॉजिक विकसित करते हैं, और डेटाबेस को इंटीग्रेट करते हैं।<br><br>💡 हर बिजनेस को वेबसाइट की जरूरत होती है, इसलिए डिमांड हमेशा रहेगी!`;
    }
}

function getWebRoadmap() {
    return `🗺️ <strong style="color:#667eea; font-size:24px;">Complete Roadmap to Become a Web Developer</strong><br><br><strong>📚 PHASE 1: Frontend Fundamentals (3-4 months)</strong><br><br><strong>Month 1: HTML & CSS</strong><br>• Learn HTML5 tags, semantic HTML, forms, tables<br>• CSS basics: selectors, colors, typography, box model<br>• CSS Flexbox and Grid for layouts<br>• Responsive design with media queries<br>• Build 3 static websites (portfolio, blog, business site)<br><br><strong>Month 2: JavaScript Essentials</strong><br>• Variables, data types, functions, loops, arrays, objects<br>• DOM manipulation - selecting, modifying, creating elements<br>• Events - click, submit, keypress, mouse events<br>• ES6+ features: arrow functions, destructuring, promises<br>• Build interactive features: modals, sliders, form validation<br><br><strong>Month 3: Advanced Frontend</strong><br>• React.js fundamentals: components, props, state, hooks<br>• React Router for navigation<br>• State management (Context API, Redux)<br>• API integration with fetch/Axios<br>• Build 2 React projects: todo app, e-commerce cart<br><br><strong>🎓 PHASE 2: Backend Development (3-4 months)</strong><br><br><strong>Month 4: Node.js & Express</strong><br>• Node.js runtime and npm<br>• Express.js framework for REST APIs<br>• CRUD operations (Create, Read, Update, Delete)<br>• Build REST API for blog or task manager<br><br><strong>Month 5: Databases</strong><br>• SQL: PostgreSQL or MySQL (joins, aggregations)<br>• NoSQL: MongoDB (documents, collections)<br>• Authentication with JWT, bcrypt<br><br><strong>Month 6: Full-Stack Integration</strong><br>• Connect React frontend to Node.js backend<br>• Implement authentication (register, login, protected routes)<br>• Deploy full-stack app to Vercel, Netlify, Render<br>• Build complete full-stack project<br><br><strong>💼 PHASE 3: Job Preparation (2-3 months)</strong><br><br>• Build portfolio with 6-8 projects<br>• Data structures and algorithms practice (LeetCode)<br>• Behavioral interview practice (STAR method)<br>• Resume and LinkedIn optimization<br>• Apply to 50+ companies<br><br>📈 Total time: 9-12 months to get first job with consistent effort!`;
}

function getWebEducation() {
    return `🎓 <strong style="color:#667eea; font-size:24px;">Educational Pathways for Web Developer</strong><br><br><strong>📖 Minimum Qualifications</strong><br><br>• High school diploma (10+2) - no specific stream required<br>• Portfolio of projects is more important than degree<br>• Self-taught developers are common and successful<br><br><strong>🏫 Degree Options (Not Required)</strong><br><br>• Bachelor's in CS/IT (3-4 years) - helpful but not necessary<br>• BCA (Bachelor of Computer Applications) - 3 years<br>• Diploma in Web Development (1-2 years)<br><br><strong>💻 Alternative Pathways (Recommended)</strong><br><br>• Self-Study (6-12 months) - freeCodeCamp, The Odin Project<br>• Bootcamps (3-6 months) - Masai School, Newton School<br>• Online Certifications - Coursera, Udemy<br><br>📚 <strong>Recommended Free Resources</strong><br><br>• freeCodeCamp - 3000+ hours of curriculum<br>• The Odin Project - Full-stack JavaScript/React<br>• MDN Web Docs - Best documentation<br>• YouTube: Traversy Media, CodeWithHarry<br><br>💡 Most web developers are self-taught. Build a strong portfolio of 6-8 projects!`;
}

function getWebSkills() {
    return `⚡ <strong style="color:#667eea; font-size:24px;">Essential Skills for Web Developer</strong><br><br><strong>🔧 FRONTEND SKILLS</strong><br><span class="skill-badge">HTML5</span> <span class="skill-badge">CSS3</span> <span class="skill-badge">JavaScript (ES6+)</span> <span class="skill-badge">React.js</span> <span class="skill-badge">Next.js</span> <span class="skill-badge">TypeScript</span> <span class="skill-badge">Tailwind CSS</span> <span class="skill-badge">Bootstrap</span><br><br><strong>⚙️ BACKEND SKILLS</strong><br><span class="skill-badge">Node.js</span> <span class="skill-badge">Express.js</span> <span class="skill-badge">Python/Django</span> <span class="skill-badge">PHP/Laravel</span> <span class="skill-badge">REST APIs</span> <span class="skill-badge">GraphQL</span><br><br><strong>🗄️ DATABASES</strong><br><span class="skill-badge">PostgreSQL</span> <span class="skill-badge">MySQL</span> <span class="skill-badge">MongoDB</span> <span class="skill-badge">Firebase</span><br><br><strong>🛠️ DEV TOOLS</strong><br><span class="skill-badge">Git & GitHub</span> <span class="skill-badge">VS Code</span> <span class="skill-badge">Chrome DevTools</span> <span class="skill-badge">Postman</span><br><br><strong>☁️ DEPLOYMENT</strong><br><span class="skill-badge">Vercel</span> <span class="skill-badge">Netlify</span> <span class="skill-badge">Heroku</span> <span class="skill-badge">AWS</span><br><br><strong>🧠 SOFT SKILLS</strong><br><span class="skill-badge">Problem Solving</span> <span class="skill-badge">Communication</span> <span class="skill-badge">Teamwork</span><br><br>💡 Start with HTML/CSS/JavaScript, then React and Node.js. Build projects as you learn!`;
}

function getWebSalary() {
    return `💰 <strong style="color:#667eea; font-size:24px;">Web Developer Salary Structure</strong><br><br><strong>🇮🇳 INDIA (INR)</strong><br>• Fresher (0-1 year): ₹3-6 LPA<br>• Junior (1-3 years): ₹6-12 LPA<br>• Mid-Level (3-5 years): ₹12-20 LPA<br>• Senior (5-8 years): ₹18-30 LPA<br>• Lead/Architect (8+ years): ₹25-50 LPA<br><br><strong>🌍 INTERNATIONAL (USD)</strong><br>• Entry Level: $50,000 - $75,000<br>• Mid Level: $75,000 - $110,000<br>• Senior Level: $110,000 - $150,000<br>• FAANG: $150,000 - $250,000 with RSUs<br><br><strong>🏢 COMPANY-WISE (India)</strong><br>• FAANG: ₹20-50 LPA<br>• Product Companies: ₹12-30 LPA<br>• Startups: ₹6-20 LPA + Equity<br>• IT Services: ₹3-8 LPA<br><br>💡 Remote jobs for US/EU companies pay ₹20-60 LPA for experienced developers!`;
}

function getWebCompanies() {
    return `🏢 <strong style="color:#667eea; font-size:24px;">Top Companies Hiring Web Developers</strong><br><br><strong>🔝 BIG TECH</strong><br>• Google, Microsoft, Amazon, Meta, Apple<br>• Netflix, Uber, Airbnb, Stripe<br><br><strong>🇮🇳 INDIAN PRODUCT COMPANIES</strong><br>• Flipkart, Swiggy, Zomato, Ola<br>• Razorpay, CRED, Groww, Zerodha<br>• Unacademy, BYJU'S, UpGrad<br><br><strong>💼 IT SERVICES</strong><br>• TCS, Infosys, Wipro, HCL<br>• Accenture, Capgemini, Cognizant<br><br><strong>🚀 STARTUPS</strong><br>• Apply via AngelList, Wellfound<br>• Remote companies: GitLab, Vercel<br><br>💡 Build a strong portfolio (6-8 projects) and network on LinkedIn!`;
}

function getWebFuture() {
    return `🔮 <strong style="color:#667eea; font-size:24px;">Future Scope of Web Development</strong><br><br><strong>📈 MARKET GROWTH</strong><br>• 15-20% job growth by 2030<br>• Every business needs a website - evergreen demand<br>• Remote work is permanent for many web dev roles<br><br><strong>🚀 EMERGING TRENDS</strong><br>• AI-powered development tools (GitHub Copilot)<br>• WebAssembly - near-native performance<br>• Progressive Web Apps (PWAs)<br>• Serverless architecture<br>• JAMstack - JavaScript, APIs, Markup<br>• Web3 and blockchain integration<br><br><strong>🌍 REMOTE OPPORTUNITIES</strong><br>• Work for US/EU companies from India<br>• Digital nomad lifestyle<br>• Freelance platforms with global clients<br><br>✅ Web development is a stable, growing field with endless opportunities!`;
}

function getWebCertifications() {
    return `📜 <strong style="color:#667eea; font-size:24px;">Top Certifications for Web Developer</strong><br><br><strong>🏆 FREE CERTIFICATIONS</strong><br>• freeCodeCamp: Responsive Web Design, JS Algorithms<br>• The Odin Project - Full-stack curriculum<br><br><strong>🎯 PAID CERTIFICATIONS (₹5,000-30,000)</strong><br>• Meta Frontend Developer Professional Certificate<br>• IBM Full Stack Cloud Developer<br>• AWS Certified Developer - Associate<br><br><strong>⭐ ADVANCED (₹30,000-1,00,000)</strong><br>• AWS Solutions Architect<br>• MongoDB Certified Developer<br><br>💡 Your portfolio (GitHub projects) is more valuable than certificates!`;
}

function getWebResources() {
    return `📚 <strong style="color:#667eea; font-size:24px;">Best Resources to Learn Web Development</strong><br><br><strong>🎓 FREE RESOURCES (Start Here)</strong><br>• freeCodeCamp - 3000+ hours, project-based<br>• The Odin Project - Full-stack JavaScript/React<br>• MDN Web Docs - Best documentation<br>• YouTube: Traversy Media, CodeWithHarry<br><br><strong>📚 PAID COURSES</strong><br>• Udemy: Colt Steele, Angela Yu<br>• Coursera: Meta Frontend Specialization<br><br><strong>📖 MUST-READ BOOKS</strong><br>• Eloquent JavaScript (Free online)<br>• You Don't Know JS (Free on GitHub)<br>• Clean Code (Robert Martin)<br><br>💡 Build projects as you learn. Start with clone of popular sites!`;
}

function getWebTips() {
    return `💡 <strong style="color:#667eea; font-size:24px;">Success Tips for Web Developers</strong><br><br><strong>🚀 TECHNICAL EXCELLENCE</strong><br>• Master fundamentals before frameworks<br>• Build projects consistently - aim for 1 project per month<br>• Learn Git and GitHub - essential for collaboration<br>• Keep portfolio updated - show your best work<br><br><strong>📈 CAREER GROWTH</strong><br>• Start with freelancing - Upwork, Fiverr<br>• Contribute to open-source<br>• Network on LinkedIn<br>• Attend local meetups and hackathons<br><br><strong>💼 JOB SEARCH</strong><br>• Portfolio of 6-8 deployed projects<br>• GitHub with 500+ contributions<br>• Apply to 50+ companies<br>• Prepare for technical interviews<br>• Negotiate offers - always ask for more<br><br><strong>❌ COMMON MISTAKES</strong><br>• Tutorial hell - watching without building<br>• Learning too many technologies at once<br>• Ignoring Git and version control<br>• Not deploying projects<br><br>💡 Consistency beats intensity. Build projects daily, even if small!`;
}

function getWebColleges() {
    return `🎓 <strong style="color:#667eea; font-size:24px;">Top Colleges for Web Development</strong><br><br><strong>🇮🇳 INDIA (If pursuing degree)</strong><br>• IIT Bombay - CSE<br>• IIT Delhi - CSE<br>• NIT Trichy - CSE<br>• BITS Pilani - CSE<br>• VIT Vellore - CSE<br>• SRM University - CSE<br><br><strong>🌍 INTERNATIONAL</strong><br>• Stanford University (USA)<br>• MIT (USA)<br>• Carnegie Mellon (USA)<br>• UC Berkeley (USA)<br><br>💡 Most web developers are self-taught without college degrees. Your portfolio matters more than your degree!`;
}

// ==================== DOCTOR CONTENT ====================
function getDoctorOverview() {
    if (currentLang === 'en') {
        return `🏥 <strong style="color:#667eea; font-size:24px;">What is a Doctor? Complete Career Guide</strong><br><br><strong>🌟 Introduction to Medical Profession</strong><br><br>A Doctor diagnoses, treats, and prevents illnesses, injuries, and diseases. They are frontline healthcare providers who save lives. Medicine is one of the most respected professions globally, requiring extensive education, dedication, and compassion.<br><br><strong>🎯 Core Responsibilities</strong><br><br>• Examine patients and take medical histories<br>• Order and interpret diagnostic tests (blood, X-ray, MRI, CT)<br>• Diagnose medical conditions using clinical reasoning<br>• Prescribe medications and treatments<br>• Perform medical procedures and surgeries<br>• Monitor patient progress and adjust treatments<br>• Educate patients about health management<br>• Collaborate with nurses and specialists<br>• Stay updated with medical research (CME - 30 credits/year)<br><br><strong>🏢 Work Environment</strong><br><br>Hospitals (government/private), clinics, private practice, emergency rooms, ICUs, operation theaters, research institutions, teaching hospitals.<br><br><strong>💡 Why Choose Medicine?</strong><br><br>• Noble profession - directly save lives<br>• High job satisfaction - meaningful work<br>• Excellent earning potential (₹10 LPA to ₹2 Cr+)<br>• Respect and prestige in society<br>• Job security - healthcare always needed<br>• Global opportunities (USMLE, PLAB, AMC)<br><br><strong>⚠️ Challenges</strong><br><br>• Long working hours (60-80 hours/week during residency)<br>• High stress - life-or-death decisions<br>• Emotional toll - patient deaths, difficult diagnoses<br>• Extensive education (5.5 years MBBS + 3 years residency)<br>• Huge responsibility - medical malpractice risks<br>• Student debt (₹20-50 Lakhs for private colleges)<br><br>This career is perfect for those with compassion, intellectual curiosity, and dedication to serving others!`;
    } else {
        return `🏥 <strong style="color:#667eea; font-size:24px;">डॉक्टर क्या है? संपूर्ण करियर गाइड</strong><br><br>डॉक्टर बीमारियों का निदान, उपचार और रोकथाम करता है। यह सबसे सम्मानित पेशों में से एक है।<br><br>डॉक्टर मरीजों की जांच करते हैं, टेस्ट ऑर्डर करते हैं, दवाएं लिखते हैं, और सर्जरी करते हैं।<br><br>💡 यह करियर उन लोगों के लिए है जिनमें करुणा और समर्पण है!`;
    }
}

function getDoctorRoadmap() {
    return `🗺️ <strong style="color:#667eea; font-size:24px;">Complete Roadmap to Become a Doctor</strong><br><br><strong>📚 PHASE 1: Foundation (Class 11-12, 2 years)</strong><br><br>• Choose PCB stream (Physics, Chemistry, Biology)<br>• Score minimum 50% in PCB (60% for government colleges)<br>• Start NEET preparation from 11th standard<br>• Complete NCERT textbooks thoroughly (90% of NEET questions)<br>• Practice previous 10 years NEET papers<br>• <strong>NEET Exam:</strong> 720 marks, 200 questions, 3 hours, 16L students for 90k seats<br>• Target score: 650+ for government college, 500+ for private<br><br><strong>🎓 PHASE 2: MBBS (5.5 years including internship)</strong><br><br>• 1st Year: Anatomy (dissection), Physiology, Biochemistry<br>• 2nd Year: Pathology, Pharmacology, Microbiology, Forensic Medicine<br>• 3rd Year: Community Medicine, ENT, Ophthalmology<br>• 4th Year: Surgery, Pediatrics, Orthopedics, Radiology, Anesthesia<br>• Internship: 1 year rotating in all departments (₹15-25k/month stipend)<br><br><strong>💼 PHASE 3: Licensing (1 year)</strong><br><br>• Complete internship, pass final MBBS exams<br>• Register with Medical Council of India (MCI)<br>• Get license to practice as General Practitioner (GP)<br>• Starting salary: ₹30,000-60,000/month or ₹4-8 LPA<br><br><strong>🚀 PHASE 4: Postgraduate Specialization (3 years)</strong><br><br>• Prepare for NEET-PG - 800 marks, 300 questions<br>• Choose specialization: MD (Medicine), MS (Surgery), Pediatrics, Radiology, Dermatology, Psychiatry, Orthopedics<br>• Complete 3 years residency (₹80,000-1,20,000/month)<br>• Pass PG exit exams to become specialist<br>• Pursue DM/MCh for super-specialization (3 more years)<br><br>📈 Total time: 5.5 years MBBS + 3 years PG = 8.5 years minimum to become specialist!`;
}

function getDoctorEducation() {
    return `🎓 <strong style="color:#667eea; font-size:24px;">Educational Path for Doctor (MBBS)</strong><br><br><strong>📖 NEET Requirements</strong><br><br>• 10+2 PCB with 50%+ (40% for SC/ST/OBC)<br>• Age 17-25 years<br>• NEET exam: 720 marks, 200 questions, 3 hours 20 min<br>• Difficulty: Very high - 16 lakh students for 90,000 seats<br><br><strong>🏫 Top Government Medical Colleges (NEET rank)</strong><br><br>• AIIMS Delhi (Rank 1-50) - Fees ₹10,000/year<br>• JIPMER Puducherry (Rank 1-100)<br>• Maulana Azad Medical College, Delhi (50-200)<br>• Grant Medical College, Mumbai (200-500)<br>• KGMU Lucknow (500-1000)<br>• B.J. Medical College, Pune (1000-2000)<br><br><strong>🏫 Private Medical Colleges (rank 10k-5L)</strong><br><br>• Kasturba Medical College, Manipal - ₹50 Lakhs total<br>• SRM Medical College, Chennai - ₹60 Lakhs<br>• Christian Medical College, Vellore - ₹30 Lakhs (reputed)<br>• DY Patil Medical College, Pune - ₹75 Lakhs<br><br><strong>📚 MBBS Curriculum (5.5 years)</strong><br><br>• 1st Year: Anatomy, Physiology, Biochemistry<br>• 2nd Year: Pathology, Pharmacology, Microbiology, Forensic Medicine<br>• 3rd Year: Community Medicine, ENT, Ophthalmology<br>• 4th Year: General Medicine, General Surgery, Pediatrics, Orthopedics, Radiology<br>• Internship: 1 year rotating, ₹15-25k/month stipend<br><br>💡 Start NEET preparation from 11th standard. Focus on NCERT textbooks - 90% of questions come from NCERT!`;
}

function getDoctorSkills() {
    return `⚡ <strong style="color:#667eea; font-size:24px;">Essential Skills for Doctor</strong><br><br><strong>🔧 MEDICAL KNOWLEDGE</strong><br><span class="skill-badge">Anatomy</span> <span class="skill-badge">Physiology</span> <span class="skill-badge">Pathology</span> <span class="skill-badge">Pharmacology</span> <span class="skill-badge">Microbiology</span><br><br><strong>🩺 CLINICAL SKILLS</strong><br><span class="skill-badge">Diagnosis</span> <span class="skill-badge">Patient Examination</span> <span class="skill-badge">Medical Procedures</span> <span class="skill-badge">Emergency Care</span> <span class="skill-badge">Suturing</span><br><br><strong>📊 DIAGNOSTIC TOOLS</strong><br><span class="skill-badge">Blood Tests Interpretation</span> <span class="skill-badge">X-Ray Reading</span> <span class="skill-badge">CT Scan Interpretation</span> <span class="skill-badge">ECG</span><br><br><strong>🧠 SOFT SKILLS</strong><br><span class="skill-badge">Communication</span> <span class="skill-badge">Empathy</span> <span class="skill-badge">Decision Making</span> <span class="skill-badge">Teamwork</span> <span class="skill-badge">Stress Management</span><br><br>💡 Develop through clinical rotations, patient interaction, and continuous learning!`;
}

function getDoctorSalary() {
    return `💰 <strong style="color:#667eea; font-size:24px;">Doctor Salary Structure</strong><br><br><strong>🇮🇳 INDIA (INR)</strong><br>• Intern: ₹15-25k/month<br>• Junior Resident: ₹80k-1.2L/month<br>• Consultant: ₹1-3 Lakhs/month<br>• Private Practice: ₹5-20 Lakhs/month<br>• Super-specialist (Cardiology, Neurology): ₹40L - 2 Cr/year<br><br><strong>🌍 INTERNATIONAL (After Licensing Exams)</strong><br>• USA (USMLE): $200,000-500,000/year<br>• UK (PLAB): £50,000-150,000/year<br>• Australia (AMC): $150,000-400,000/year<br>• Canada (MCCEE): $150,000-350,000/year<br><br><strong>🏢 EMPLOYER TYPE</strong><br>• Government Hospital: ₹1-2 Lakhs/month + benefits, pension<br>• Private Hospital: ₹1-3 Lakhs/month (consultant)<br>• Private Practice: ₹5-20 Lakhs/month after establishment<br>• Academics (Professor): ₹1-2 Lakhs/month + pension<br><br>💡 Government hospitals offer job security and pension. Private practice has higher earning potential!`;
}

function getDoctorCompanies() {
    return `🏢 <strong style="color:#667eea; font-size:24px;">Top Employers for Doctors</strong><br><br><strong>🏥 MAJOR HOSPITAL CHAINS</strong><br>• Apollo Hospitals - pan-India presence<br>• Fortis Healthcare - metro cities<br>• Max Healthcare - North India<br>• Narayana Health - affordable cardiac care<br>• Manipal Hospitals - South India<br>• AIIMS (government) - 20+ across India<br><br><strong>🏛️ GOVERNMENT SECTOR</strong><br>• Central/State Health Services - UPSC CMS exam<br>• Railways, Defense, ESIC hospitals<br>• Municipal Corporations - urban healthcare<br>• Primary Health Centers (PHCs) - rural healthcare<br><br><strong>💼 OTHER OPPORTUNITIES</strong><br>• Private Practice (own clinic) - highest earning potential<br>• Medical Colleges - teaching (Professor roles)<br>• Research Institutions - ICMR, TIFR, DBT<br>• Pharmaceutical Companies - Medical Advisor, Clinical Research<br>• International (USMLE/PLAB/AMC) - 3-5x salary<br><br>💡 Many doctors combine hospital work with private practice!`;
}

function getDoctorFuture() {
    return `🔮 <strong style="color:#667eea; font-size:24px;">Future Scope for Doctors</strong><br><br><strong>📈 MARKET GROWTH</strong><br>• India's healthcare market: $372 billion by 2030<br>• Doctor demand: 25% growth by 2030<br>• Current doctor-population ratio: 1:1,500 (WHO recommends 1:1,000)<br><br><strong>🚀 EMERGING TRENDS</strong><br>• AI in diagnostics - radiology, pathology AI tools<br>• Robotic surgery - da Vinci system<br>• Telemedicine - 40% of consultations now online<br>• Personalized medicine - genomics, precision medicine<br>• Preventive healthcare - wellness focus<br><br><strong>🎯 SPECIALIZATIONS IN DEMAND</strong><br>• Cardiology, Neurology, Oncology<br>• Radiology, Dermatology, Ophthalmology<br>• Orthopedics, Pediatrics, Psychiatry<br>• Emergency Medicine, Critical Care<br><br>✅ Medicine is a respected, rewarding career with lifelong learning and job security!`;
}

function getDoctorCertifications() {
    return `📜 <strong style="color:#667eea; font-size:24px;">Certifications for Doctors</strong><br><br><strong>🇮🇳 INDIA</strong><br>• MD/MS (3 years after MBBS) - NEET-PG exam<br>• DM/MCh (3 years super-specialization) - NEET-SS exam<br>• Fellowship programs (1-2 years)<br>• DNB (Diplomate of National Board) - alternative to MD/MS<br><br><strong>🌍 INTERNATIONAL LICENSING</strong><br>• USMLE (USA) - 3 steps, ₹5-10 Lakhs total<br>• PLAB (UK) - 2 parts, ₹3-5 Lakhs<br>• AMC (Australia) - ₹4-6 Lakhs<br>• MCCQE (Canada) - ₹4-6 Lakhs<br><br><strong>📚 CONTINUING EDUCATION</strong><br>• CME (Continuing Medical Education) - 30 credits/year mandatory<br>• Workshops and conferences<br>• Online courses (Coursera, edX, UpToDate)<br><br>💡 International licensing can lead to 3-5x higher salaries abroad!`;
}

function getDoctorResources() {
    return `📚 <strong style="color:#667eea; font-size:24px;">Resources for Medical Students</strong><br><br><strong>📖 NEET PREPARATION</strong><br>• NCERT textbooks (11th & 12th) - 90% of questions<br>• Coaching: Allen, Aakash, Narayana (₹2-4 Lakhs)<br>• Online: Unacademy, BYJU'S, Vedantu (₹30k-1L/year)<br>• Practice papers: Previous 10 years<br><br><strong>📚 MBBS RESOURCES</strong><br>• Standard textbooks: Gray's Anatomy, Harrison's, Robbins Pathology<br>• Online: Medscape, UpToDate, PubMed<br>• Apps: Epocrates, MedCalc, Figure 1<br><br><strong>🎓 PG PREPARATION</strong><br>• NEET-PG prep: Marrow, PrepLadder, DAMS, Bhatia<br>• Question banks: 1000+ MCQs daily practice<br><br>💡 Consistent studying (8-10 hours daily) is key for medical success!`;
}

function getDoctorTips() {
    return `💡 <strong style="color:#667eea; font-size:24px;">Success Tips for Medical Students</strong><br><br><strong>📚 DURING MBBS</strong><br>• Study daily (8-10 hours) - medical syllabus is vast<br>• Focus on clinical postings - learn from real patients<br>• Build patient interaction skills - empathy matters<br>• Participate in research - helps for PG applications<br>• Network with seniors and professors<br><br><strong>💼 PG PREPARATION</strong><br>• Start PG prep from 3rd year<br>• Join coaching for NEET-PG<br>• Practice MCQs daily (100-200 questions)<br>• Attend workshops and conferences<br><br><strong>🤝 NETWORKING</strong><br>• Join medical associations (IMA)<br>• Attend medical conferences<br>• Connect on LinkedIn<br>• Seek mentorship<br><br><strong>⚖️ WORK-LIFE BALANCE</strong><br>• Manage stress - yoga, meditation, exercise<br>• Sleep 6-7 hours - don't compromise health<br>• Take breaks to avoid burnout<br><br>💡 Medicine is a marathon, not a sprint. Consistency is key!`;
}

function getDoctorColleges() {
    return `🎓 <strong style="color:#667eea; font-size:24px;">Top Medical Colleges in India</strong><br><br><strong>🏫 GOVERNMENT (NEET rank)</strong><br>• AIIMS Delhi (1-50) - Premier institute, ₹10k/year<br>• JIPMER Puducherry (1-100)<br>• Maulana Azad Delhi (50-200)<br>• Grant Medical Mumbai (200-500)<br>• KGMU Lucknow (500-1000)<br>• B.J. Medical Pune (1000-2000)<br><br><strong>🏫 PRIVATE (Fees ₹30L-1.5Cr total)</strong><br>• Kasturba Medical College, Manipal - ₹50L<br>• Christian Medical College, Vellore - ₹30L<br>• SRM Medical College, Chennai - ₹60L<br>• DY Patil Medical College, Pune - ₹75L<br><br>💡 Start NEET preparation from 11th standard. Aim for 650+ marks for government college!`;
}

// ==================== IAS OFFICER CONTENT ====================
function getIASOverview() {
    if (currentLang === 'en') {
        return `🇮🇳 <strong style="color:#667eea; font-size:24px;">What is an IAS Officer? Complete Career Guide</strong><br><br><strong>🌟 Introduction to Indian Administrative Service</strong><br><br>The Indian Administrative Service (IAS) is the premier civil service of India. IAS officers hold key positions in the central and state governments, implementing policies, administering laws, and managing government affairs. It is one of the most prestigious and powerful careers in India.<br><br><strong>🎯 Core Responsibilities</strong><br><br>• Implement government policies and programs<br>• Collect revenue and maintain law and order (as District Magistrate)<br>• Manage disaster response (floods, earthquakes, pandemics)<br>• Oversee development projects (infrastructure, healthcare, education)<br>• Advise ministers on policy matters<br>• Represent India internationally (diplomatic assignments)<br><br><strong>🏢 Work Environment</strong><br><br>IAS officers work in district collectorates, state secretariats, central ministries, and field postings.<br><br><strong>💡 Why Become an IAS Officer?</strong><br><br>• Power and prestige - among the most respected positions<br>• Direct impact - shape policies that affect millions<br>• Job security - permanent government position<br>• Excellent perks - housing, car, security, staff<br>• Pension after retirement<br>• International opportunities<br><br><strong>⚠️ Challenges</strong><br><br>• Extremely competitive - 10 lakh applicants for 1000 positions<br>• Tough exam - UPSC syllabus is vast (3 stages)<br>• Transfers every 2-3 years<br>• High pressure - political interference<br>• Work-life balance challenges<br><br>IAS is for those with a passion for public service and nation-building!`;
    } else {
        return `🇮🇳 <strong style="color:#667eea; font-size:24px;">आईएएस अधिकारी क्या है? संपूर्ण करियर गाइड</strong><br><br>आईएएस भारत की सर्वोच्च सिविल सेवा है। आईएएस अधिकारी केंद्र और राज्य सरकारों में महत्वपूर्ण पदों पर रहते हैं।<br><br>यह सबसे प्रतिष्ठित और शक्तिशाली करियर में से एक है!`;
    }
}

function getIASRoadmap() {
    return `🗺️ <strong style="color:#667eea; font-size:24px;">Complete Roadmap to Become an IAS Officer</strong><br><br><strong>📚 PHASE 1: Foundation (Any Graduation, 3-4 years)</strong><br><br>• Complete graduation in any discipline (55% minimum)<br>• Choose optional subject wisely<br>• Start reading NCERT textbooks<br>• Develop newspaper reading habit (The Hindu, Indian Express)<br><br><strong>🎓 PHASE 2: UPSC Preparation (1-2 years)</strong><br><br><strong>Stage 1: Prelims (400 marks, MCQs)</strong><br>• GS Paper 1: Current events, History, Geography, Polity, Economy<br>• CSAT Paper 2: Comprehension, Reasoning, Math (qualifying)<br><br><strong>Stage 2: Mains (1750 marks, Descriptive)</strong><br>• 9 papers including Essay, GS I-IV, Optional, and language papers<br><br><strong>Stage 3: Personality Test (275 marks, Interview)</strong><br><br><strong>💼 PHASE 3: Training (2 years)</strong><br><br>• LBSNAA Mussoorie - Foundation Course<br>• Professional Training - district training, law, administration<br>• Assistant Collector posting<br><br><strong>🚀 PHASE 4: Career Progression</strong><br><br>• SDM/Assistant Collector - ₹56,100/month<br>• District Magistrate - ₹78,800/month<br>• Divisional Commissioner - ₹1,18,500/month<br>• Secretary - ₹1,44,200/month<br>• Chief Secretary/Cabinet Secretary - ₹2,50,000/month<br><br>📈 Total time: 4 years graduation + 2 years preparation + 2 years training!`;
}

function getIASEducation() {
    return `🎓 <strong style="color:#667eea; font-size:24px;">Educational Path for IAS Officer</strong><br><br><strong>📖 Minimum Qualification</strong><br><br>• Bachelor's degree from recognized university (any discipline)<br>• Minimum 55% for general, 50% for SC/ST/OBC<br>• Age limit: 21-32 years<br>• Number of attempts: 6 for general, 9 for OBC, unlimited for SC/ST<br><br><strong>🏫 Recommended Graduation Subjects</strong><br><br>• B.A. History (good for History optional)<br>• B.A. Geography (good for Geography optional)<br>• B.A. Political Science (good for PSIR optional)<br>• B.A. Public Administration (directly useful)<br>• B.Tech (optional: Engineering)<br><br><strong>📚 Optional Subjects for UPSC Mains</strong><br><br>• Geography - popular, high scoring<br>• Public Administration - overlapping with GS<br>• Sociology - good for ethics<br>• History - vast but interesting<br>• Political Science & IR - overlaps with GS<br><br>💡 UPSC is a marathon, not a sprint. Consistent effort over 1-2 years is key!`;
}

function getIASSkills() {
    return `⚡ <strong style="color:#667eea; font-size:24px;">Essential Skills for IAS Officer</strong><br><br><strong>📚 KNOWLEDGE AREAS</strong><br><span class="skill-badge">Indian Polity</span> <span class="skill-badge">Indian History</span> <span class="skill-badge">Indian Geography</span> <span class="skill-badge">Indian Economy</span> <span class="skill-badge">Environment</span> <span class="skill-badge">International Relations</span><br><br><strong>🔧 ADMINISTRATIVE SKILLS</strong><br><span class="skill-badge">Decision Making</span> <span class="skill-badge">Policy Implementation</span> <span class="skill-badge">Public Dealing</span> <span class="skill-badge">Crisis Management</span> <span class="skill-badge">Budget Management</span><br><br><strong>🧠 SOFT SKILLS</strong><br><span class="skill-badge">Leadership</span> <span class="skill-badge">Communication</span> <span class="skill-badge">Negotiation</span> <span class="skill-badge">Integrity</span> <span class="skill-badge">Pressure Handling</span><br><br><strong>📝 EXAM SKILLS</strong><br><span class="skill-badge">Essay Writing</span> <span class="skill-badge">Answer Writing</span> <span class="skill-badge">Time Management</span> <span class="skill-badge">Current Affairs Analysis</span><br><br>💡 Develop through reading, answer writing practice, and mock interviews!`;
}

function getIASSalary() {
    return `💰 <strong style="color:#667eea; font-size:24px;">IAS Officer Salary Structure</strong><br><br><strong>🇮🇳 INDIA (INR per month)</strong><br><br>• SDM/Assistant Collector: ₹56,100 + allowances ≈ ₹80,000-90,000/month<br>• Additional Collector: ₹67,700 + allowances ≈ ₹1,00,000-1,20,000/month<br>• District Magistrate: ₹78,800 + allowances ≈ ₹1,20,000-1,50,000/month<br>• Divisional Commissioner: ₹1,18,500 + allowances ≈ ₹1,80,000-2,20,000/month<br>• Secretary: ₹1,44,200 + allowances ≈ ₹2,20,000-2,50,000/month<br>• Chief Secretary/Cabinet Secretary: ₹2,50,000 + allowances ≈ ₹3,50,000-4,00,000/month<br><br><strong>💰 ADDITIONAL ALLOWANCES & PERKS</strong><br><br>• Dearness Allowance (DA): 34% of basic<br>• House Rent Allowance (HRA): 8-24% depending on city<br>• Official car with driver<br>• Official residence (free or subsidized)<br>• Security guards<br>• Medical facilities (free for self and family)<br>• Pension after retirement - 50% of last salary for life<br><br><strong>📊 YEARLY BREAKDOWN</strong><br>• Entry Level: ₹10-12 LPA<br>• Mid Level (DM): ₹18-22 LPA<br>• Senior Level (Secretary): ₹30-35 LPA<br><br>💡 IAS offers excellent lifetime perks and pension!`;
}

function getIASCompanies() {
    return `🏢 <strong style="color:#667eea; font-size:24px;">Career Paths for IAS Officers</strong><br><br><strong>🏛️ CENTRAL GOVERNMENT POSTINGS</strong><br>• Ministry of Home Affairs<br>• Ministry of Finance<br>• Ministry of External Affairs<br>• Cabinet Secretariat<br>• Prime Minister's Office<br>• NITI Aayog<br><br><strong>🏢 STATE GOVERNMENT POSTINGS</strong><br>• District Magistrate/Collector<br>• Divisional Commissioner<br>• Secretary to State Government<br>• Chief Secretary<br>• Development Commissioner<br><br><strong>🌍 INTERNATIONAL OPPORTUNITIES</strong><br>• United Nations (UN)<br>• World Bank<br>• IMF<br>• Diplomatic posts as Ambassador<br><br>💡 IAS is a lifetime career with diverse opportunities!`;
}

function getIASFuture() {
    return `🔮 <strong style="color:#667eea; font-size:24px;">Future Scope for IAS Officers</strong><br><br><strong>📈 CURRENT SCENARIO</strong><br>• Total IAS officers: Approximately 5,000-6,000<br>• Annual recruitment: 150-200 through UPSC<br>• Cadre system: 24 cadres across states<br><br><strong>🚀 EMERGING AREAS</strong><br>• Digital Governance - e-governance, IT systems<br>• Climate Change - environment policy<br>• Smart Cities - urban development<br>• Start-up India - entrepreneurship policy<br>• Skill India - vocational training<br>• Ayushman Bharat - healthcare policy<br><br><strong>🎯 CAREER PROGRESSION TIMELINE</strong><br>• 0-4 years: SDM - ₹56k<br>• 4-7 years: Additional Collector - ₹67k<br>• 7-12 years: DM - ₹78k<br>• 12-18 years: Commissioner - ₹1.18L<br>• 18-25 years: Secretary - ₹1.44L<br>• 25+ years: Chief Secretary - ₹2.5L<br><br>✅ IAS is the most prestigious and secure career in India!`;
}

function getIASCertifications() {
    return `📜 <strong style="color:#667eea; font-size:24px;">Roadmap to Become IAS Officer</strong><br><br><strong>📚 UPSC EXAM STRUCTURE</strong><br><br><strong>Stage 1: Prelims (400 marks, MCQs)</strong><br>• Paper 1: GS (History, Polity, Geography, Economy, Science, Environment, Current Affairs)<br>• Paper 2: CSAT (Comprehension, Logical Reasoning, Math) - qualifying<br><br><strong>Stage 2: Mains (1750 marks, Descriptive)</strong><br>• Paper A & B: Language papers (qualifying)<br>• Paper 1: Essay (250)<br>• Papers 2-5: GS I, II, III, IV (250 each)<br>• Papers 6-7: Optional Subject (250 each)<br><br><strong>Stage 3: Personality Test (275 marks)</strong><br><br><strong>📖 RECOMMENDED BOOKS</strong><br>• Polity: Laxmikanth<br>• History: NCERTs + Spectrum<br>• Geography: NCERTs + GC Leong<br>• Economy: Ramesh Singh<br>• Environment: Shankar IAS<br><br>💡 Dedicate 1-2 years with 8-10 hours daily study for UPSC success!`;
}

function getIASResources() {
    return `📚 <strong style="color:#667eea; font-size:24px;">Best Resources for UPSC Preparation</strong><br><br><strong>📖 STANDARD BOOKS</strong><br>• Polity: Laxmikanth<br>• Modern History: Spectrum<br>• Geography: NCERTs + GC Leong<br>• Economy: Ramesh Singh + Economic Survey<br>• Environment: Shankar IAS<br>• Ethics: Subba Rao<br><br><strong>📰 CURRENT AFFAIRS</strong><br>• The Hindu newspaper - daily reading<br>• Indian Express - for analysis<br>• PIB - government releases<br>• Yojana Magazine<br><br><strong>💻 ONLINE PLATFORMS</strong><br>• Unacademy - video lectures<br>• StudyIQ - affordable courses<br>• Vision IAS - test series<br>• Insights on India - free resources<br><br>💡 Consistent answer writing practice is the key to clearing UPSC Mains!`;
}

function getIASTips() {
    return `💡 <strong style="color:#667eea; font-size:24px;">Success Tips for IAS Aspirants</strong><br><br><strong>📚 STUDY STRATEGY</strong><br>• Make a timetable - 8-10 hours daily<br>• Follow standard books - don't refer too many sources<br>• Revise multiple times - at least 5-6 revisions<br>• Make short notes<br>• Practice answer writing daily<br>• Take mock tests weekly<br><br><strong>📰 CURRENT AFFAIRS</strong><br>• Read The Hindu daily - 1-2 hours<br>• Make notes of important news<br>• Connect with static syllabus<br>• Follow PIB for government schemes<br><br><strong>🤝 MENTORSHIP</strong><br>• Join coaching (optional but helpful)<br>• Find a mentor<br>• Join test series<br>• Discuss with peers<br><br><strong>⚖️ WORK-LIFE BALANCE</strong><br>• Manage stress - meditation, exercise<br>• Take breaks every 2 hours<br>• Sleep 7-8 hours<br>• Maintain hobbies<br><br>💡 UPSC is a test of patience and consistency. Stay motivated, keep learning!`;
}

function getIASColleges() {
    return `🎓 <strong style="color:#667eea; font-size:24px;">Top Resources for IAS Preparation</strong><br><br><strong>📚 STANDARD BOOKS (MUST READ)</strong><br>• Polity: M. Laxmikanth<br>• Modern History: Spectrum by Rajiv Ahir<br>• Geography: NCERTs + GC Leong<br>• Economy: Ramesh Singh + Economic Survey<br>• Environment: Shankar IAS<br>• Ethics: Subba Rao<br><br><strong>📰 CURRENT AFFAIRS SOURCES</strong><br>• The Hindu newspaper<br>• Indian Express<br>• PIB (Press Information Bureau)<br>• Yojana Magazine<br><br><strong>💻 ONLINE PLATFORMS</strong><br>• Unacademy - best for video lectures<br>• StudyIQ - affordable courses<br>• Vision IAS - test series<br>• Insights on India - free resources<br><br><strong>🏫 COACHING INSTITUTES</strong><br>• Vajiram and Ravi (Delhi)<br>• Vision IAS (Delhi)<br>• ALS (Delhi)<br>• Rau's IAS (Delhi)<br><br>💡 Start with NCERTs, then move to standard books. Consistency and revision are key!`;
}

// ==================== SCIENTIST CONTENT ====================
function getScientistOverview() {
    if (currentLang === 'en') {
        return `🔬 <strong style="color:#667eea; font-size:24px;">What is a Scientist? Complete Career Guide</strong><br><br><strong>🌟 Introduction to Scientific Research</strong><br><br>A Scientist conducts research to advance knowledge in their field (physics, chemistry, biology, space science, etc.). They design experiments, analyze data, publish findings, and contribute to scientific progress. Scientists work in universities, research labs, government agencies, and private industry.<br><br><strong>🎯 Core Responsibilities</strong><br><br>• Design and conduct experiments to test hypotheses<br>• Analyze data using statistical methods<br>• Write research papers for publication<br>• Present findings at conferences<br>• Apply for research grants<br>• Collaborate with other scientists<br>• Mentor students and research assistants<br>• Develop new theories or refine existing ones<br><br><strong>🏢 Work Environment</strong><br><br>Research laboratories, universities, government agencies (ISRO, DRDO, CSIR), private R&D departments.<br><br><strong>💡 Why Become a Scientist?</strong><br><br>• Intellectual fulfillment - discover new knowledge<br>• Contribution to society - solve real problems<br>• Job satisfaction - meaningful work<br>• Respect in scientific community<br>• Opportunity to work on cutting-edge technology<br>• Travel opportunities (conferences)<br><br><strong>⚠️ Challenges</strong><br><br>• Long education path (PhD required)<br>• Competitive funding - grant success rates 10-20%<br>• Publication pressure<br>• Job security issues<br>• Lower pay than industry<br><br>Science is for curious minds passionate about discovery!`;
    } else {
        return `🔬 <strong style="color:#667eea; font-size:24px;">वैज्ञानिक क्या है? संपूर्ण करियर गाइड</strong><br><br>वैज्ञानिक अपने क्षेत्र में ज्ञान को आगे बढ़ाने के लिए शोध करता है। वे प्रयोग डिजाइन करते हैं, डेटा का विश्लेषण करते हैं, और निष्कर्ष प्रकाशित करते हैं।<br><br>विज्ञान उन जिज्ञासु दिमागों के लिए है जो खोज के बारे में भावुक हैं!`;
    }
}

function getScientistRoadmap() {
    return `🗺️ <strong style="color:#667eea; font-size:24px;">Complete Roadmap to Become a Scientist</strong><br><br><strong>📚 PHASE 1: Foundation (Class 11-12, 2 years)</strong><br><br>• Choose Science stream (PCM/PCB)<br>• Score minimum 60% in core subjects<br>• Participate in Olympiads and science fairs<br>• Prepare for entrance exams (JEE, NEET, IISER Aptitude)<br><br><strong>🎓 PHASE 2: Undergraduate (3-4 years)</strong><br><br>• B.Sc in your field (Physics, Chemistry, Biology, Mathematics)<br>• B.Tech for applied science fields<br>• Integrated M.Sc (5 years) at IISERs<br>• Maintain high GPA (8+ CGPA)<br>• Participate in research projects<br><br><strong>💼 PHASE 3: Master's Degree (2 years)</strong><br><br>• M.Sc in specialization<br>• M.Tech for applied sciences<br>• Thesis-based program with original research<br>• Publish at least 1 paper<br><br><strong>🚀 PHASE 4: Doctorate (PhD) - 4-6 years</strong><br><br>• PhD from top institute (IISc, IITs, TIFR)<br>• Fully funded with stipend (₹30-50k/month)<br>• Original research contributing new knowledge<br>• Publish 3-5 papers in high-impact journals<br><br><strong>📈 PHASE 5: Postdoctoral Research (2-6 years)</strong><br><br>• Postdoc positions with stipend (₹50-70k/month)<br>• Build independent research profile<br>• Apply for faculty positions<br><br><strong>🏛️ PHASE 6: Independent Scientist</strong><br><br>• Assistant Professor/Scientist B (entry level)<br>• Establish independent research lab<br>• Secure external funding<br><br>📈 Total time: 14+ years minimum!`;
}

function getScientistEducation() {
    return `🎓 <strong style="color:#667eea; font-size:24px;">Educational Path for Scientist</strong><br><br><strong>📖 Minimum Qualification</strong><br><br>• PhD in relevant field (essential)<br>• Strong academic record (8+ CGPA)<br>• Publications in peer-reviewed journals<br><br><strong>🏫 Top Indian Institutes</strong><br><br>• IISc Bangalore - India's premier research institute<br>• IITs (Bombay, Delhi, Madras, Kharagpur)<br>• TIFR Mumbai - physics, biology<br>• IISERs (Pune, Kolkata, Mohali, Bhopal)<br>• NISER Bhubaneswar - integrated M.Sc-PhD<br><br><strong>🌍 International Institutes</strong><br><br>• USA: MIT, Stanford, Harvard, Caltech<br>• UK: Cambridge, Oxford, Imperial<br>• Germany: Max Planck Institutes<br>• Switzerland: ETH Zurich, EPFL<br><br><strong>📚 Entrance Exams</strong><br><br>• JAM - for IITs, IISc<br>• IISER Aptitude Test - for IISERs<br>• NEST - for NISER<br>• GATE - for M.Tech/PhD<br>• JGEEBILS - for TIFR, NCBS<br><br>💡 Research experience and publications are more important than exam scores!`;
}

function getScientistSkills() {
    return `⚡ <strong style="color:#667eea; font-size:24px;">Essential Skills for Scientist</strong><br><br><strong>🔬 LABORATORY SKILLS</strong><br><span class="skill-badge">Experimental Design</span> <span class="skill-badge">Data Collection</span> <span class="skill-badge">Statistical Analysis</span> <span class="skill-badge">Microscopy</span> <span class="skill-badge">Spectroscopy</span> <span class="skill-badge">PCR</span><br><br><strong>💻 COMPUTATIONAL SKILLS</strong><br><span class="skill-badge">Python/R/Matlab</span> <span class="skill-badge">Data Analysis</span> <span class="skill-badge">Bioinformatics</span> <span class="skill-badge">Computational Modeling</span><br><br><strong>📝 RESEARCH SKILLS</strong><br><span class="skill-badge">Literature Review</span> <span class="skill-badge">Grant Writing</span> <span class="skill-badge">Scientific Writing</span> <span class="skill-badge">Peer Review</span><br><br><strong>🧠 SOFT SKILLS</strong><br><span class="skill-badge">Critical Thinking</span> <span class="skill-badge">Problem Solving</span> <span class="skill-badge">Attention to Detail</span> <span class="skill-badge">Collaboration</span><br><br>💡 Develop through research internships, reading papers, and lab experience!`;
}

function getScientistSalary() {
    return `💰 <strong style="color:#667eea; font-size:24px;">Scientist Salary Structure</strong><br><br><strong>🇮🇳 INDIA (Government - DST, CSIR, ISRO, DRDO)</strong><br>• Scientist B (Entry): ₹56,100 + allowances ≈ ₹90k-1L/month<br>• Scientist C (3-5 years): ₹67,700 + allowances ≈ ₹1.1-1.2L/month<br>• Scientist D (5-8 years): ₹78,800 + allowances ≈ ₹1.3-1.5L/month<br>• Scientist E/F (10-15 years): ₹1,18,500 + allowances ≈ ₹1.8-2.2L/month<br>• Scientist G/H (15-20 years): ₹1,44,200 + allowances ≈ ₹2.2-2.8L/month<br><br><strong>🏫 ACADEMIA (Professor Track)</strong><br>• Assistant Professor: ₹70,000-1,00,000/month<br>• Associate Professor: ₹1,20,000-1,80,000/month<br>• Professor: ₹2,00,000-3,00,000/month<br><br><strong>💼 INDUSTRY R&D</strong><br>• Research Scientist: ₹80,000-1,50,000/month<br>• Senior Scientist: ₹1,50,000-2,50,000/month<br>• Principal Scientist: ₹2,50,000-4,00,000/month<br><br>💡 Government offers job security and pension; industry pays more!`;
}

function getScientistCompanies() {
    return `🏢 <strong style="color:#667eea; font-size:24px;">Top Employers for Scientists</strong><br><br><strong>🏛️ GOVERNMENT RESEARCH AGENCIES</strong><br>• ISRO - Indian Space Research Organisation<br>• DRDO - Defence Research Organisation<br>• CSIR - 40+ labs across India<br>• DST, DBT, ICMR, ICAR<br>• BARC - Bhabha Atomic Research Centre<br><br><strong>🏫 ACADEMIC INSTITUTES</strong><br>• IISc Bangalore<br>• IITs (all 23)<br>• IISERs (7)<br>• TIFR Mumbai<br>• Central Universities (DU, JNU, HCU, BHU)<br><br><strong>💼 INDUSTRY R&D</strong><br>• Biocon, Syngene - biotech<br>• Dr. Reddy's, Sun Pharma - pharma<br>• TCS Research, Infosys Labs - tech research<br>• Reliance Industries - energy R&D<br><br>💡 Most scientists work in government research or academia!`;
}

function getScientistFuture() {
    return `🔮 <strong style="color:#667eea; font-size:24px;">Future Scope for Scientists</strong><br><br><strong>📈 MARKET GROWTH</strong><br>• India increasing R&D spending: target 2% of GDP<br>• New research institutes being established<br>• Industry R&D growing in pharma, biotech, tech<br><br><strong>🚀 EMERGING AREAS</strong><br>• Quantum computing and quantum materials<br>• AI and Machine Learning<br>• CRISPR gene editing and synthetic biology<br>• Personalized medicine and genomics<br>• Climate science and renewable energy<br>• Space exploration (Chandrayaan, Gaganyaan)<br>• Nanotechnology and advanced materials<br><br><strong>🎯 CAREER PROGRESSION</strong><br>Government: Scientist B → C → D → E → F → G → Director<br>Academia: Assistant Professor → Associate Professor → Professor → Dean<br>Industry: Research Scientist → Senior Scientist → Principal Scientist → R&D Head<br><br>✅ Science is a rewarding career for those passionate about discovery!`;
}

function getScientistCertifications() {
    return `📜 <strong style="color:#667eea; font-size:24px;">Pathway to Becoming a Scientist</strong><br><br><strong>📚 ESSENTIAL EXAMINATIONS</strong><br><br>• JAM - for IITs, IISc M.Sc<br>• IISER Aptitude Test - for IISERs<br>• NEST - for NISER<br>• GATE - for M.Tech/PhD, score >800 for top institutes<br>• JGEEBILS - for TIFR, NCBS<br>• CSIR-NET JRF - for PhD funding<br>• GRE (for international) - score 320+<br>• TOEFL/IELTS - English proficiency (100+ or 7.5+)<br><br>💡 For PhD admissions, research experience and publications are more important than exam scores alone!`;
}

function getScientistResources() {
    return `📚 <strong style="color:#667eea; font-size:24px;">Best Resources for Science Research</strong><br><br><strong>📖 JOURNALS FOR READING</strong><br>• Nature, Science, Cell - top-tier journals<br>• Physical Review Letters (physics)<br>• JACS (chemistry)<br>• PLOS ONE, Scientific Reports (open access)<br>• ArXiv.org - preprints (free)<br><br><strong>📚 BOOKS FOR FOUNDATION</strong><br>• Physics: Feynman Lectures<br>• Chemistry: Atkins Physical Chemistry<br>• Biology: Campbell Biology<br><br><strong>💻 ONLINE PLATFORMS</strong><br>• Coursera/edX - online courses<br>• NPTEL - free Indian courses<br>• ArXiv - preprint server<br>• ResearchGate - connect with researchers<br><br>💡 Read papers regularly (10-20 per week), attend seminars!`;
}

function getScientistTips() {
    return `💡 <strong style="color:#667eea; font-size:24px;">Success Tips for Scientists</strong><br><br><strong>🔬 DURING EDUCATION</strong><br>• Maintain high GPA (8+ CGPA)<br>• Join research labs early (from 2nd year)<br>• Present at conferences<br>• Publish undergraduate research<br>• Network with professors<br><br><strong>📝 DURING RESEARCH CAREER</strong><br>• Read papers daily (10-20 per week)<br>• Collaborate with other labs<br>• Apply for grants regularly<br>• Publish consistently (3-5 papers per year)<br>• Review for journals<br>• Attend international conferences<br>• Mentor students<br><br><strong>💼 JOB MARKET STRATEGY</strong><br>• Build strong publication record (10+ papers)<br>• Get postdoc experience<br>• Develop independent research vision<br>• Network at conferences<br><br>💡 Science requires perseverance, curiosity, and collaboration!`;
}

function getScientistColleges() {
    return `🎓 <strong style="color:#667eea; font-size:24px;">Top Institutes for Scientific Research</strong><br><br><strong>🇮🇳 INDIA</strong><br>• IISc Bangalore - India's #1 research institute<br>• IIT Bombay, Delhi, Madras, Kharagpur<br>• TIFR Mumbai - physics, biology<br>• IISERs (Pune, Kolkata, Mohali, Bhopal)<br>• NISER Bhubaneswar<br>• NCBS Bangalore - biology<br><br><strong>🌍 INTERNATIONAL</strong><br>• USA: MIT, Stanford, Harvard, Caltech<br>• UK: Cambridge, Oxford, Imperial<br>• Germany: Max Planck Institutes<br>• Switzerland: ETH Zurich, EPFL, CERN<br><br>💡 Research experience, publications, and strong LORs matter more than exam scores!`;
}

// ==================== DEFAULT CONTENT ====================
function getDefaultContent(careerName) {
    return {
        overview: `🎯 <strong style="color:#667eea; font-size:24px;">What is ${careerName}?</strong><br><br>${careerName} is a specialized professional who plays a crucial role in their industry. This career requires dedication, specific education, continuous learning, and passion for excellence.<br><br><strong>📌 Key Responsibilities</strong><br><br>• Execute core job functions effectively with precision and quality<br>• Collaborate with team members, stakeholders, and clients<br>• Maintain industry standards, best practices, and compliance<br>• Stay updated with latest developments and technologies<br>• Solve complex problems and optimize processes<br>• Contribute to organizational goals and growth<br><br><strong>🏢 Work Environment</strong><br><br>${careerName}s work in diverse settings including offices, field locations, remote work, or hybrid models.<br><br><strong>💡 Why Choose This Career?</strong><br><br>• Excellent growth opportunities<br>• Competitive salaries and benefits<br>• Chance to make real impact<br>• Continuous learning<br>• Global opportunities<br><br><strong>⚠️ Challenges</strong><br><br>• Steep learning curve<br>• Need for continuous upskilling<br>• Work pressure and deadlines<br>• Competition for top positions`,
        
        roadmap: `🗺️ <strong style="color:#667eea; font-size:24px;">Career Roadmap for ${careerName}</strong><br><br><strong>📚 PHASE 1: Foundation (Class 11-12)</strong><br>• Choose relevant stream<br>• Score minimum 50-60% in core subjects<br>• Research career paths early<br>• Prepare for entrance exams<br><br><strong>🎓 PHASE 2: Undergraduate (3-4 years)</strong><br>• Pursue Bachelor's degree<br>• Focus on core subjects, maintain 7+ CGPA<br>• Complete internships<br>• Build projects and portfolio<br>• Network with professionals<br><br><strong>💼 PHASE 3: Skill Specialization (1-2 years)</strong><br>• Choose specialization niche<br>• Earn certifications<br>• Build advanced portfolio<br>• Gain practical experience<br><br><strong>🚀 PHASE 4: Professional Growth</strong><br>• Start entry-level position<br>• Gain 2-3 years experience<br>• Seek mentorship<br>• Aim for promotion in 3-4 years<br>• Transition to senior role in 5-7 years<br><br>📈 Total time: 4-7 years to reach senior level`,
        
        education: `🎓 <strong style="color:#667eea; font-size:24px;">Educational Path for ${careerName}</strong><br><br><strong>📖 Minimum Qualification</strong><br>• Complete 10+2 from recognized board<br>• Score minimum 50-60% marks<br><br><strong>🏫 Undergraduate Degree Options</strong><br>• Bachelor's Degree (3-4 years)<br>• Integrated Master's Programs (4-5 years)<br>• Diploma Programs (1-2 years)<br><br><strong>🎯 Higher Education Options</strong><br>• Master's Degree (1-2 years)<br>• Doctorate (PhD) - 3-6 years<br>• Professional Certifications<br><br>💡 Build projects alongside education - practical skills matter more than grades!`,
        
        skills: `⚡ <strong style="color:#667eea; font-size:24px;">Essential Skills for ${careerName}</strong><br><br><strong>🔧 TECHNICAL SKILLS</strong><br><span class="skill-badge">Core Domain Knowledge</span> <span class="skill-badge">Industry Tools</span> <span class="skill-badge">Data Analysis</span> <span class="skill-badge">Project Management</span><br><br><strong>🧠 SOFT SKILLS</strong><br><span class="skill-badge">Communication</span> <span class="skill-badge">Problem Solving</span> <span class="skill-badge">Teamwork</span> <span class="skill-badge">Leadership</span> <span class="skill-badge">Time Management</span><br><br>💡 Focus on both technical and soft skills for career success!`,
        
        salary: `💰 <strong style="color:#667eea; font-size:24px;">Salary Structure for ${careerName}</strong><br><br><strong>🇮🇳 INDIA (INR)</strong><br>• Entry Level (0-2 years): ₹3-8 LPA<br>• Mid Level (2-5 years): ₹6-15 LPA<br>• Senior Level (5-8 years): ₹12-25 LPA<br>• Leadership (8+ years): ₹20-40 LPA<br><br><strong>🌍 INTERNATIONAL (USD)</strong><br>• Entry Level: $45,000 - $70,000<br>• Mid Level: $70,000 - $110,000<br>• Senior Level: $110,000 - $160,000<br><br>💡 Factors: Experience, skills, location, company, negotiation`,
        
        companies: `🏢 <strong style="color:#667eea; font-size:24px;">Top Companies Hiring ${careerName}</strong><br><br><strong>🔝 MULTINATIONAL CORPORATIONS</strong><br>• Google, Microsoft, Amazon, Apple, Meta<br>• IBM, Oracle, SAP, Adobe, Salesforce<br>• Accenture, Deloitte, PwC, KPMG<br><br><strong>🇮🇳 INDIAN COMPANIES</strong><br>• IT Services: TCS, Infosys, Wipro, HCL<br>• Product: Flipkart, Swiggy, Ola, Paytm<br>• Banking: HDFC, ICICI, SBI<br><br><strong>🚀 STARTUPS</strong><br>• Unicorns and soon-unicorns<br><br>💡 Get referrals - 5x more likely to get hired!`,
        
        future: `🔮 <strong style="color:#667eea; font-size:24px;">Future Scope for ${careerName}</strong><br><br><strong>📈 MARKET GROWTH</strong><br>• 15-25% job growth by 2030<br>• Digital transformation driving demand<br>• Remote work opening global opportunities<br><br><strong>🚀 EMERGING TRENDS</strong><br>• AI & Automation across industries<br>• Sustainability & Green Jobs<br>• Gig economy and freelancing<br>• Remote and hybrid work models<br><br><strong>🌍 GEOGRAPHIC HOTSPOTS</strong><br>• India: Bangalore, Mumbai, Delhi NCR, Hyderabad<br>• USA: Silicon Valley, Seattle, NYC, Austin<br>• Europe: London, Berlin, Amsterdam<br><br>✅ ${careerName} has excellent growth prospects!`,
        
        certifications: `📜 <strong style="color:#667eea; font-size:24px;">Top Certifications for ${careerName}</strong><br><br><strong>🏆 ENTRY LEVEL (₹5,000-20,000)</strong><br>• Foundation certifications<br>• Google IT Support Certificate<br>• IBM Data Science Certificate<br><br><strong>🎯 MID-LEVEL (₹20,000-80,000)</strong><br>• AWS Solutions Architect<br>• PMP, PRINCE2<br>• Six Sigma Green Belt<br><br><strong>⭐ ADVANCED (₹80,000-2,00,000)</strong><br>• AWS Professional<br>• CISSP<br>• CFA<br><br>💡 Certifications can increase salary by 15-30%!`,
        
        resources: `📚 <strong style="color:#667eea; font-size:24px;">Learning Resources for ${careerName}</strong><br><br><strong>🎓 ONLINE COURSES</strong><br>• Coursera, edX, Udemy<br>• LinkedIn Learning, Pluralsight<br><br><strong>🆓 FREE RESOURCES</strong><br>• YouTube (Crash Course, TED-Ed)<br>• MIT OpenCourseWare, NPTEL<br>• GeeksforGeeks, Medium<br><br><strong>📖 RECOMMENDED BOOKS</strong><br>• "Atomic Habits" by James Clear<br>• "Deep Work" by Cal Newport<br><br>💡 40% theory + 60% practice = Best learning!`,
        
        tips: `💡 <strong style="color:#667eea; font-size:24px;">Success Tips for ${careerName}</strong><br><br><strong>🎯 PROFESSIONAL EXCELLENCE</strong><br>• Set SMART goals<br>• Create 5-year plan<br>• Seek feedback regularly<br>• Document achievements<br>• Build portfolio<br><br><strong>🤝 NETWORKING</strong><br>• Optimize LinkedIn profile<br>• Connect with professionals<br>• Attend industry events<br>• Find mentors<br><br><strong>📈 CONTINUOUS LEARNING</strong><br>• Dedicate 1-2 hours daily to learning<br>• Read industry news daily<br>• Take at least 2 courses per year<br><br><strong>⚖️ WORK-LIFE BALANCE</strong><br>• Set boundaries<br>• Prioritize health<br>• Take breaks<br><br>💡 Consistency beats intensity!`,
        
        topColleges: `🎓 <strong style="color:#667eea; font-size:24px;">Top Colleges for ${careerName}</strong><br><br><strong>🇮🇳 INDIA (By Field)</strong><br>• Engineering: IITs, NITs, BITS, IIITs<br>• Management: IIMs, XLRI, FMS<br>• Law: NLSIU, NALSAR, NLU Delhi<br>• Medicine: AIIMS, JIPMER, CMC Vellore<br><br><strong>🌍 INTERNATIONAL</strong><br>• USA: MIT, Stanford, Harvard, UC Berkeley<br>• UK: Oxford, Cambridge, Imperial, LSE<br>• Canada: Toronto, UBC, McGill<br><br>💡 Start early (Class 9/10), focus on grades and extracurriculars!`
    };
}

function getCareerContentArray(careerName) {
    const content = getCareerContent(careerName);
    return [
        content.overview, content.roadmap, content.education, content.skills,
        content.salary, content.companies, content.future, content.certifications,
        content.resources, content.tips, content.topColleges
    ];
}

// ==================== DATA PERSISTENCE ====================
function loadData() {
    const savedUser = localStorage.getItem('careerLearnUser');
    if (savedUser) currentUser = JSON.parse(savedUser);
    const savedUsers = localStorage.getItem('careerLearnUsers');
    if (savedUsers) users = JSON.parse(savedUsers);
    const savedProgress = localStorage.getItem('careerLearnProgress');
    if (savedProgress) userProgress = JSON.parse(savedProgress);
    const savedOrders = localStorage.getItem('userOrders');
    if (savedOrders) orders = JSON.parse(savedOrders);
}

function saveData() {
    if (currentUser) localStorage.setItem('careerLearnUser', JSON.stringify(currentUser));
    localStorage.setItem('careerLearnUsers', JSON.stringify(users));
    localStorage.setItem('careerLearnProgress', JSON.stringify(userProgress));
    localStorage.setItem('userOrders', JSON.stringify(orders));
}

// ==================== AUTH FUNCTIONS ====================
function renderAuth() {
    const app = document.getElementById('app');
    app.innerHTML = `
        <div style="min-height:100vh;display:flex;justify-content:center;align-items:center;padding:20px;background:linear-gradient(135deg,#667eea,#764ba2);">
            <div style="background:white;border-radius:32px;padding:40px;max-width:500px;width:100%;text-align:center;">
                <div style="width:80px;height:80px;background:linear-gradient(135deg,#667eea,#764ba2);border-radius:20px;display:flex;align-items:center;justify-content:center;margin:0 auto 20px;"><i class="fas fa-graduation-cap" style="font-size:40px;color:white;"></i></div>
                <h1 style="font-size:32px;background:linear-gradient(135deg,#667eea,#764ba2);-webkit-background-clip:text;-webkit-text-fill-color:transparent;">${t('appName')}</h1>
                <p style="color:#718096;margin-bottom:30px;">Your AI-Powered Career Guide</p>
                <div id="step1"><input type="text" id="goalInput" class="search-bar" placeholder="What is your career goal?" style="margin-bottom:15px;"><input type="text" id="fieldInput" class="search-bar" placeholder="Which field interests you?" style="margin-bottom:20px;"><button id="continueBtn" style="background:linear-gradient(135deg,#667eea,#764ba2);color:white;border:none;padding:14px;border-radius:50px;width:100%;font-weight:600;cursor:pointer;">Continue →</button></div>
                <div id="authForms" style="display:none;"><div style="display:flex;gap:12px;margin-bottom:20px;"><button id="showSignupBtn" style="flex:1;background:linear-gradient(135deg,#667eea,#764ba2);color:white;border:none;padding:12px;border-radius:50px;font-weight:600;cursor:pointer;">${t('signup')}</button><button id="showLoginBtn" style="flex:1;background:#e2e8f0;border:none;padding:12px;border-radius:50px;font-weight:600;cursor:pointer;">${t('login')}</button></div>
                <div id="signupContainer" style="display:none;"><input type="text" id="signupName" class="search-bar" placeholder="Full Name"><input type="text" id="signupLevel" class="search-bar" placeholder="Level"><input type="number" id="signupAge" class="search-bar" placeholder="Age"><input type="text" id="signupClass" class="search-bar" placeholder="Class"><input type="text" id="signupLocation" class="search-bar" placeholder="Location"><input type="tel" id="signupPhone" class="search-bar" placeholder="Phone"><input type="email" id="signupEmail" class="search-bar" placeholder="Email"><input type="password" id="signupPassword" class="search-bar" placeholder="Password"><button id="signupSubmitBtn" style="background:linear-gradient(135deg,#10b981,#059669);color:white;border:none;padding:14px;border-radius:50px;width:100%;font-weight:600;cursor:pointer;">${t('signup')}</button></div>
                <div id="loginContainer" style="display:none;"><input type="text" id="loginName" class="search-bar" placeholder="Name"><input type="text" id="loginLevel" class="search-bar" placeholder="Level"><input type="number" id="loginAge" class="search-bar" placeholder="Age"><input type="text" id="loginClass" class="search-bar" placeholder="Class"><input type="password" id="loginPassword" class="search-bar" placeholder="Password"><button id="loginSubmitBtn" style="background:linear-gradient(135deg,#667eea,#764ba2);color:white;border:none;padding:14px;border-radius:50px;width:100%;font-weight:600;cursor:pointer;">${t('login')}</button></div></div>
                <button id="adminLoginBtn" style="margin-top:20px;background:none;border:none;color:#667eea;cursor:pointer;font-weight:600;">Admin Login →</button>
            </div>
        </div>
    `;

    document.getElementById('continueBtn').onclick = () => {
        document.getElementById('step1').style.display = 'none';
        document.getElementById('authForms').style.display = 'block';
    };
    document.getElementById('showSignupBtn').onclick = () => {
        document.getElementById('signupContainer').style.display = 'block';
        document.getElementById('loginContainer').style.display = 'none';
    };
    document.getElementById('showLoginBtn').onclick = () => {
        document.getElementById('signupContainer').style.display = 'none';
        document.getElementById('loginContainer').style.display = 'block';
    };

    document.getElementById('signupSubmitBtn').onclick = () => {
        const userData = {
            id: generateUserId(),
            name: document.getElementById('signupName').value,
            level: document.getElementById('signupLevel').value,
            age: parseInt(document.getElementById('signupAge').value),
            class: document.getElementById('signupClass').value,
            location: document.getElementById('signupLocation').value,
            phone: document.getElementById('signupPhone').value,
            email: document.getElementById('signupEmail').value,
            password: document.getElementById('signupPassword').value,
            isAdmin: false
        };
        if (!userData.name || !userData.email) { showToast('Fill all fields'); return; }
        if (users.find(u => u.email === userData.email)) { showToast('Email registered'); return; }
        users.push(userData);
        userProgress[userData.id] = {
            points: 0, level: 1, achievements: [], testResults: [], skillCertificates: [], orders: [], notes: []
        };
        saveData();
        currentUser = userData;
        saveData();
        showToast('Account created! ID: ' + userData.id);
        renderDashboard();
    };

    document.getElementById('loginSubmitBtn').onclick = () => {
        const user = users.find(u => u.name === document.getElementById('loginName').value &&
            u.level === document.getElementById('loginLevel').value &&
            u.age == document.getElementById('loginAge').value &&
            u.class === document.getElementById('loginClass').value &&
            u.password === document.getElementById('loginPassword').value);
        if (user) { currentUser = user; saveData(); showToast('Login successful!'); renderDashboard(); }
        else showToast('Invalid credentials');
    };

    document.getElementById('adminLoginBtn').onclick = () => {
        const pwd = prompt("Enter Admin Password:");
        if (pwd === "admin123") { currentUser = { id: "ADMIN", name: "Admin", isAdmin: true }; renderDashboard(); }
        else showToast("Wrong password");
    };
}

// ==================== DASHBOARD FUNCTIONS ====================
function renderDashboard() {
    const app = document.getElementById('app');
    app.innerHTML = `
        <div class="main-container">
            <div class="header">
                <div class="logo-area"><div class="logo-icon"><i class="fas fa-graduation-cap"></i></div><span class="logo-text">${t('appName')}</span></div>
                <div class="header-actions"><button class="settings-btn" id="settingsBtn"><i class="fas fa-cog"></i></button><div class="user-info"><div class="user-name">${t('welcome')}, ${currentUser.name}</div><div class="user-id">ID: ${currentUser.id}</div></div><button class="logout-btn" id="logoutBtn">${t('logout')}</button></div>
            </div>
            <div class="nav-tabs"><button class="nav-tab active" data-page="careers">${t('careers')}</button><button class="nav-tab" data-page="courses">${t('courses')}</button><button class="nav-tab" data-page="skills">${t('skills')}</button><button class="nav-tab" data-page="books">${t('books')}</button><button class="nav-tab" data-page="tests">${t('tests')}</button><button class="nav-tab" data-page="careerPath">${t('careerPath')}</button><button class="nav-tab" data-page="achievements">${t('achievements')}</button><button class="nav-tab" data-page="progress">${t('progress')}</button></div>
            <div class="content-area" id="contentArea"></div>
            <div class="cc-float" id="ccBtn">CC</div>
        </div>
    `;

    document.getElementById('logoutBtn').onclick = () => { currentUser = null; saveData(); renderAuth(); };
    document.getElementById('settingsBtn').onclick = () => showSettings();
    document.getElementById('ccBtn').onclick = () => showToast("Complete Career Path to claim certificate!");

    document.querySelectorAll('.nav-tab').forEach(btn => {
        btn.onclick = () => {
            document.querySelectorAll('.nav-tab').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentPage = btn.dataset.page;
            showPage(btn.dataset.page);
        };
    });
    showPage('careers');
}

function showPage(page) {
    const container = document.getElementById('contentArea');
    if (!container) return;
    selectedCareer = null;
    selectedCategory = null;
    selectedSkill = null;
    
    if (page === 'careers') renderCareers(container);
    else if (page === 'courses') renderCourses(container);
    else if (page === 'skills') renderSkills(container);
    else if (page === 'books') renderBooks(container);
    else if (page === 'tests') renderTests(container);
    else if (page === 'careerPath') renderCareerPath(container);
    else if (page === 'achievements') renderAchievements(container);
    else if (page === 'progress') renderProgress(container);
}

// ==================== CAREERS RENDERING ====================
function renderCareers(container) {
    if (selectedCareer) {
        renderCareerDetail(container);
        return;
    }
    if (selectedCategory) {
        renderCareersList(container);
        return;
    }

    container.innerHTML = `<h2>✨ ${t('careers')}</h2><input type="text" id="careerSearch" class="search-bar" placeholder="🔍 ${t('search')} careers..."><div class="categories-grid" id="categoriesGrid"></div>`;
    const grid = document.getElementById('categoriesGrid');

    Object.entries(careerCategories).forEach(([id, cat]) => {
        const card = document.createElement('div');
        card.className = 'category-card';
        card.innerHTML = `<i class="fas ${cat.icon}"></i><h3>${getCategoryName(cat)}</h3><p>${cat.careers.length}+ career paths</p><div style="margin-top:10px;"><strong>Explore →</strong></div>`;
        card.onclick = () => {
            selectedCategory = id;
            selectedCareer = null;
            renderCareers(container);
        };
        grid.appendChild(card);
    });

    document.getElementById('careerSearch').addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const cards = grid.children;
        for (let card of cards) {
            const title = card.querySelector('h3').innerText.toLowerCase();
            card.style.display = title.includes(searchTerm) ? 'block' : 'none';
        }
    });
}

function renderCareersList(container) {
    const category = careerCategories[selectedCategory];
    container.innerHTML = `<button class="back-btn" id="backBtn"><i class="fas fa-arrow-left"></i> ${t('back')}</button><h2>📁 ${getCategoryName(category)}</h2><input type="text" id="careerListSearch" class="search-bar" placeholder="🔍 ${t('search')} careers in this category..."><div class="skills-grid" id="careersList"></div>`;

    const careersGrid = document.getElementById('careersList');
    careersGrid.innerHTML = category.careers.map(c => `
        <div class="skill-card">
            <i class="fas fa-briefcase" style="font-size:30px;color:#667eea;margin-bottom:10px;"></i>
            <h4>${c}</h4>
            <p>Click to view detailed roadmap, salary, skills & more →</p>
        </div>
    `).join('');

    document.getElementById('backBtn').onclick = () => {
        selectedCategory = null;
        selectedCareer = null;
        renderCareers(container);
    };

    document.getElementById('careerListSearch').addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        const cards = document.querySelectorAll('#careersList .skill-card');
        cards.forEach(card => {
            const title = card.querySelector('h4').innerText.toLowerCase();
            card.style.display = title.includes(term) ? 'block' : 'none';
        });
    });

    document.querySelectorAll('#careersList .skill-card').forEach((card, idx) => {
        card.onclick = () => {
            selectedCareer = category.careers[idx];
            renderCareers(container);
        };
    });
}

function renderCareerDetail(container) {
    const topics = [t('overview'), t('roadmap'), t('education'), t('skillsRequired'), t('salaryRange'), t('topCompanies'), t('futureScope'), t('certifications'), t('resources'), t('successTips'), t('topColleges')];
    let activeTopic = 0;
    const careerContent = getCareerContent(selectedCareer);
    const contentArray = [
        careerContent.overview, careerContent.roadmap, careerContent.education, careerContent.skills,
        careerContent.salary, careerContent.companies, careerContent.future, careerContent.certifications,
        careerContent.resources, careerContent.tips, careerContent.topColleges
    ];

    function renderTopicContent() {
        document.getElementById('topicContent').innerHTML = `<div style="white-space:pre-wrap; line-height:1.8; font-size:15px;">${contentArray[activeTopic]}</div>`;
        document.querySelectorAll('.topic-tab').forEach((tab, idx) => {
            if (idx === activeTopic) tab.classList.add('active');
            else tab.classList.remove('active');
        });
    }

    container.innerHTML = `<button class="back-btn" id="backBtn"><i class="fas fa-arrow-left"></i> ${t('back')}</button><h2 style="color:#667eea; margin-bottom:15px;">✨ ${selectedCareer}</h2><div class="topic-tabs" id="topicTabs"></div><div class="topic-content" id="topicContent"></div>`;

    const tabsDiv = document.getElementById('topicTabs');
    const icons = ["📋", "🗺️", "🎓", "⚡", "💰", "🏢", "🔮", "📜", "📚", "💡", "🎓"];

    topics.forEach((topic, idx) => {
        const tab = document.createElement('div');
        tab.className = 'topic-tab';
        tab.innerHTML = `${icons[idx]} ${topic}`;
        tab.onclick = () => {
            activeTopic = idx;
            renderTopicContent();
        };
        tabsDiv.appendChild(tab);
    });

    document.getElementById('backBtn').onclick = () => {
        selectedCareer = null;
        renderCareers(container);
    };
    renderTopicContent();
}

// ==================== COURSES RENDERING ====================
function renderCourses(container) {
    let activeTab = 'videos';
    const notes = userProgress[currentUser.id]?.notes || [];

    function renderContent() {
        if (activeTab === 'videos') {
            document.getElementById('courseContent').innerHTML = `
                <div class="videos-grid">
                    <div class="video-card"><div class="video-container"><iframe src="https://www.youtube.com/embed/rfscVS0vtbw" frameborder="0" allowfullscreen></iframe></div><h3>Python Full Course for Beginners</h3><p>Master Python from basics to advanced</p><button class="nav-tab" style="background:#10b981;color:white;margin-top:10px;" onclick="showToast('Enrolled!')">📚 ${t('enrollNow')}</button></div>
                    <div class="video-card"><div class="video-container"><iframe src="https://www.youtube.com/embed/zJSY8tbf_ys" frameborder="0" allowfullscreen></iframe></div><h3>Complete Web Development Bootcamp</h3><p>Full-stack development - HTML, CSS, JavaScript, React, Node.js</p><button class="nav-tab" style="background:#10b981;color:white;margin-top:10px;" onclick="showToast('Enrolled!')">📚 ${t('enrollNow')}</button></div>
                </div>
            `;
        } else if (activeTab === 'live') {
            let liveHtml = `<h3>🎥 Live Classes Schedule</h3><div class="timetable">`;
            Object.entries(liveTimetable).forEach(([day, classes]) => {
                liveHtml += `<div class="day-card"><h4>📌 ${day}</h4><ul>${classes.map(c => `<li>${c}</li>`).join('')}</ul><button class="nav-tab" style="background:#667eea;color:white;margin-top:10px;" onclick="showToast('Reminder set!')">Set Reminder</button></div>`;
            });
            liveHtml += `</div><h3 style="margin-top:30px;">🔗 Live Class Links</h3><div class="skills-grid">`;
            Object.entries(liveClassLinks).forEach(([career, link]) => {
                liveHtml += `<div class="skill-card"><i class="fas fa-video" style="font-size:30px;color:#667eea;"></i><h4>${career}</h4><a href="${link}" target="_blank" style="background:#667eea;color:white;padding:8px 16px;border-radius:50px;text-decoration:none;display:inline-block;margin-top:10px;">Join Live →</a></div>`;
            });
            liveHtml += `</div>`;
            document.getElementById('courseContent').innerHTML = liveHtml;
        } else if (activeTab === 'notes') {
            let notesHtml = `
                <button id="createNoteBtn" class="nav-tab" style="background:#10b981;color:white;margin-bottom:20px;">+ 📝 ${t('createNote')}</button>
                <div id="notesList" class="books-grid">
                    ${notes.map((note, i) => `
                        <div class="book-card">
                            <i class="fas fa-file-alt" style="font-size:30px;color:#667eea;"></i>
                            <strong>${note.title}</strong><br>📅 ${note.date}<br>
                            <button onclick="viewNote(${i})" class="nav-tab" style="background:#667eea;color:white;margin-top:5px;">👁️ ${t('view')}</button>
                            <button onclick="editNote(${i})" class="nav-tab" style="background:#f59e0b;color:white;margin-top:5px;">✏️ ${t('edit')}</button>
                            <button onclick="deleteNote(${i})" class="nav-tab" style="background:#ef4444;color:white;margin-top:5px;">🗑️ ${t('delete')}</button>
                        </div>
                    `).join('')}
                </div>
                <div id="noteEditor" style="display:none; margin-top:20px;">
                    <input type="text" id="noteTitle" class="search-bar" placeholder="📌 ${t('title')}">
                    <textarea id="noteContent" class="notes-editor" placeholder="Write notes..."></textarea>
                    <button id="saveNoteBtn" class="nav-tab" style="background:#10b981;color:white;">💾 ${t('save')}</button>
                    <button id="cancelNoteBtn" class="nav-tab" style="background:#ef4444;color:white;">❌ ${t('cancel')}</button>
                </div>
            `;
            document.getElementById('courseContent').innerHTML = notesHtml;
            
            window.viewNote = (i) => {
                const modal = document.createElement('div');
                modal.className = 'modal';
                modal.style.display = 'flex';
                modal.innerHTML = `
                    <div class="modal-content">
                        <h2 style="color:#667eea;">📄 ${notes[i].title}</h2>
                        <div style="margin:20px 0; padding:15px; background:#f8fafc; border-radius:12px; white-space:pre-wrap;">${notes[i].content}</div>
                        <p><strong>📅 Created:</strong> ${notes[i].date}</p>
                        <button onclick="this.closest('.modal').remove()" class="nav-tab" style="background:#667eea;color:white;width:100%;">${t('close')}</button>
                    </div>
                `;
                document.body.appendChild(modal);
            };
            
            window.editNote = (i) => {
                const password = prompt(t('enterPassword'));
                const user = users.find(u => u.id === currentUser.id);
                if (user && user.password === password) {
                    const newTitle = prompt(t('title'), notes[i].title);
                    const newContent = prompt(t('editNote'), notes[i].content);
                    if (newContent) {
                        notes[i].title = newTitle || notes[i].title;
                        notes[i].content = newContent;
                        notes[i].date = new Date().toLocaleString() + ' (edited)';
                        userProgress[currentUser.id].notes = notes;
                        saveData();
                        renderContent();
                        showToast('Note updated successfully!');
                    }
                } else {
                    showToast('Incorrect password!');
                }
            };
            
            window.deleteNote = (i) => { 
                if(confirm('Delete this note?')) { 
                    notes.splice(i,1); 
                    userProgress[currentUser.id].notes = notes; 
                    saveData(); 
                    renderContent(); 
                    showToast('Note deleted'); 
                } 
            };
            
            document.getElementById('createNoteBtn').onclick = () => { 
                document.getElementById('noteEditor').style.display = 'block'; 
            };
            document.getElementById('saveNoteBtn').onclick = () => { 
                const title = document.getElementById('noteTitle').value; 
                const content = document.getElementById('noteContent').value; 
                if(content) { 
                    notes.push({ 
                        title: title || `Note ${notes.length+1}`, 
                        content: content, 
                        date: new Date().toLocaleString() 
                    }); 
                    userProgress[currentUser.id].notes = notes; 
                    saveData(); 
                    renderContent(); 
                    showToast('Note saved!'); 
                } else { 
                    showToast('Write something'); 
                } 
            };
            document.getElementById('cancelNoteBtn').onclick = () => { 
                document.getElementById('noteEditor').style.display = 'none'; 
            };
        }
    }

    container.innerHTML = `<div style="display:flex;gap:12px;margin-bottom:20px;"><button id="videosTab" class="course-tab active">📺 ${t('videoLessons')}</button><button id="liveTab" class="course-tab">🔴 ${t('liveClasses')}</button><button id="notesTab" class="course-tab">📓 ${t('myNotes')}</button></div><div id="courseContent"></div>`;
    document.getElementById('videosTab').onclick = () => { activeTab = 'videos'; document.querySelectorAll('.course-tab').forEach(t=>t.classList.remove('active')); document.getElementById('videosTab').classList.add('active'); renderContent(); };
    document.getElementById('liveTab').onclick = () => { activeTab = 'live'; document.querySelectorAll('.course-tab').forEach(t=>t.classList.remove('active')); document.getElementById('liveTab').classList.add('active'); renderContent(); };
    document.getElementById('notesTab').onclick = () => { activeTab = 'notes'; document.querySelectorAll('.course-tab').forEach(t=>t.classList.remove('active')); document.getElementById('notesTab').classList.add('active'); renderContent(); };
    renderContent();
}

// ==================== SKILLS RENDERING ====================
function renderSkills(container) {
    if (selectedSkill) {
        renderSkillDetail(container);
        return;
    }
    container.innerHTML = `<h2>⚡ ${t('skills')}</h2><div class="skills-grid" id="skillsGrid"></div>`;
    const grid = document.getElementById('skillsGrid');
    Object.entries(skillsDatabase).forEach(([id, skill]) => {
        const card = document.createElement('div'); card.className = 'skill-card';
        card.innerHTML = `<i class="${skill.icon}" style="font-size:50px;color:${skill.color};margin-bottom:15px;"></i><h3>${skill.name}</h3><p>Master with videos, coding exercises & tests</p><div><span class="skill-badge">🎥 2+ Videos</span> <span class="skill-badge">📝 Test</span> <span class="skill-badge">💻 6+ Languages</span></div>`;
        card.onclick = () => { selectedSkill = id; renderSkills(container); };
        grid.appendChild(card);
    });
}

function renderSkillDetail(container) {
    const skill = skillsDatabase[selectedSkill];
    let activeTab = 'videos', codeLanguage = 'python', testStarted = false, testScore = null, testAnswers = [];

    function executeCode() {
        const code = document.getElementById('codeInput').value;
        const outputDiv = document.getElementById('codeOutput');
        if (codeLanguage === 'htmlcssjs') {
            const iframe = document.createElement('iframe');
            iframe.style.width = '100%'; iframe.style.height = '400px'; iframe.style.border = 'none'; iframe.style.borderRadius = '12px';
            outputDiv.innerHTML = ''; outputDiv.appendChild(iframe);
            const doc = iframe.contentWindow.document; doc.open(); doc.write(code); doc.close();
        } else if (codeLanguage === 'javascript') { try { outputDiv.innerHTML = eval(code); } catch(e) { outputDiv.innerHTML = e.message; } }
        else { outputDiv.innerHTML = `<strong>Output:</strong><br><pre>${code.substring(0, 500)}</pre>`; }
    }

    function renderContent() {
        if (activeTab === 'videos') {
            container.innerHTML = `<button class="back-btn" id="backBtn"><i class="fas fa-arrow-left"></i> ${t('back')}</button><h2>🎓 ${skill.name}</h2><div class="nav-tabs" style="margin-bottom:20px;"><button class="nav-tab ${activeTab==='videos'?'active':''}" data-tab="videos">📺 ${t('videos')}</button><button class="nav-tab" data-tab="steps">🗺️ ${t('stepByStep')}</button><button class="nav-tab" data-tab="code">💻 ${t('codeWriting')}</button><button class="nav-tab" data-tab="test">📝 ${t('skillTest')}</button></div><div id="skillContent"></div>`;
            document.getElementById('skillContent').innerHTML = `<div class="videos-grid">${skill.videos.map(v => `<div class="video-card"><div class="video-container"><iframe src="${v.url}" frameborder="0" allowfullscreen></iframe></div><h3>${v.title}</h3><p>Duration: ${v.duration}</p></div>`).join('')}</div>`;
        } else if (activeTab === 'steps') {
            container.innerHTML = `<button class="back-btn" id="backBtn"><i class="fas fa-arrow-left"></i> ${t('back')}</button><h2>📚 ${skill.name}</h2><div class="nav-tabs" style="margin-bottom:20px;"><button class="nav-tab" data-tab="videos">📺 Videos</button><button class="nav-tab ${activeTab==='steps'?'active':''}" data-tab="steps">🗺️ Steps</button><button class="nav-tab" data-tab="code">💻 Code</button><button class="nav-tab" data-tab="test">📝 Test</button></div><div id="skillContent"></div>`;
            document.getElementById('skillContent').innerHTML = `<div class="book-card" style="white-space:pre-line;">${skill.steps}</div>`;
        } else if (activeTab === 'code') {
            container.innerHTML = `<button class="back-btn" id="backBtn"><i class="fas fa-arrow-left"></i> ${t('back')}</button><h2>💻 ${skill.name}</h2><div class="nav-tabs" style="margin-bottom:20px;"><button class="nav-tab" data-tab="videos">📺 Videos</button><button class="nav-tab" data-tab="steps">🗺️ Steps</button><button class="nav-tab ${activeTab==='code'?'active':''}" data-tab="code">💻 Code</button><button class="nav-tab" data-tab="test">📝 Test</button></div><div id="skillContent"></div>`;
            document.getElementById('skillContent').innerHTML = `<select id="codeLanguageSelect" style="background:#1e293b;color:white;border:none;padding:10px 20px;border-radius:50px;margin-bottom:20px;"><option value="python">🐍 Python</option><option value="javascript">🟨 JavaScript</option><option value="htmlcssjs">🌐 HTML/CSS/JS</option><option value="cpp">⚙️ C++</option><option value="java">☕ Java</option><option value="kotlin">📱 Kotlin</option></select><div class="code-editor"><textarea id="codeInput" rows="12">${skill.codeExamples.python}</textarea><button id="runCodeBtn" class="nav-tab" style="background:#10b981;color:white;margin-top:10px;">▶️ ${t('runCode')}</button><div id="codeOutput" class="code-output"></div></div>`;
            const codeSelect = document.getElementById('codeLanguageSelect'); const codeArea = document.getElementById('codeInput');
            codeSelect.onchange = () => { codeLanguage = codeSelect.value; codeArea.value = skill.codeExamples[codeLanguage] || skill.codeExamples.python; };
            document.getElementById('runCodeBtn').onclick = executeCode;
        } else if (activeTab === 'test') {
            if (!testStarted) {
                container.innerHTML = `<button class="back-btn" id="backBtn"><i class="fas fa-arrow-left"></i> ${t('back')}</button><h2>📝 ${skill.name} Test</h2><div class="nav-tabs" style="margin-bottom:20px;"><button class="nav-tab" data-tab="videos">📺 Videos</button><button class="nav-tab" data-tab="steps">🗺️ Steps</button><button class="nav-tab" data-tab="code">💻 Code</button><button class="nav-tab ${activeTab==='test'?'active':''}" data-tab="test">📝 Test</button></div><div id="skillContent"></div>`;
                document.getElementById('skillContent').innerHTML = `<div class="book-card" style="text-align:center;"><h3>🎯 ${skill.name} - ${t('skillTest')}</h3><p>📊 ${t('questions')}: ${skill.test.questions.length} | ✅ ${t('passingMarks')}: 40%</p><button id="startTestBtn" class="nav-tab" style="background:#667eea;color:white;margin-top:15px;">🚀 ${t('startTest')}</button></div>`;
                document.getElementById('startTestBtn').onclick = () => { testStarted = true; renderContent(); };
            } else if (testScore !== null) {
                const passed = testScore >= 40;
                container.innerHTML = `<button class="back-btn" id="backBtn"><i class="fas fa-arrow-left"></i> ${t('back')}</button><h2>📊 ${skill.name} Results</h2><div class="book-card" style="text-align:center;"><h3>🏆 ${t('score')}: ${testScore}/100</h3><p>${passed ? '🎉 ' + t('certificate') + ' Earned!' : '❌ ' + t('passingMarks') + ' required (40%)'}</p>${passed ? `<button id="downloadCertBtn" class="nav-tab" style="background:#10b981;color:white;margin-top:15px;">📥 ${t('download')} 🎓 ${t('certificate')}</button>` : `<button id="retryTestBtn" class="nav-tab" style="background:#667eea;color:white;">🔄 ${t('startTest')} Again</button>`}</div>`;
                if(passed) document.getElementById('downloadCertBtn').onclick = () => { const cert = `CAREER LEARN CERTIFICATE\n${'='.repeat(50)}\n\nThis certifies that\n${currentUser.name}\nhas completed\n${skill.name} Skill Test\nwith score ${testScore}/100\nDate: ${new Date().toLocaleString()}\n${'='.repeat(50)}`; const blob = new Blob([cert], {type:'text/plain'}); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = `Certificate_${skill.name}.txt`; a.click(); showToast('Certificate downloaded!'); };
                document.getElementById('retryTestBtn')?.addEventListener('click', () => { testStarted = true; testScore = null; testAnswers = []; renderContent(); });
            } else {
                let currentQ = 0;
                function showQuestion() {
                    const q = skill.test.questions[currentQ];
                    container.innerHTML = `<button class="back-btn" id="backBtn"><i class="fas fa-arrow-left"></i> ${t('back')}</button><h2>📝 ${skill.name} Test - Q${currentQ+1}/${skill.test.questions.length}</h2><div class="question-card"><h3>Q${currentQ+1}. ${q.text}</h3>${q.options.map((opt, idx) => `<div class="option" onclick="selectAnswer(${idx})">${String.fromCharCode(65+idx)}. ${opt}</div>`).join('')}</div><div style="display:flex;justify-content:space-between;margin-top:20px;"><button id="prevQ" class="nav-tab">⬅️ ${t('previous')}</button><button id="nextQ" class="nav-tab" style="background:#667eea;color:white;">${currentQ === skill.test.questions.length-1 ? '✅ ' + t('submitTest') : '➡️ ' + t('next')}</button></div>`;
                    window.selectAnswer = (idx) => { testAnswers[currentQ] = idx; showQuestion(); };
                    document.getElementById('prevQ').onclick = () => { if(currentQ > 0) { currentQ--; showQuestion(); } };
                    document.getElementById('nextQ').onclick = () => { if(testAnswers[currentQ] === undefined) { showToast('Select answer'); return; } if(currentQ === skill.test.questions.length-1) { let score = 0; skill.test.questions.forEach((q,i) => { if(testAnswers[i] === q.correct) score += (100/skill.test.questions.length); }); testScore = Math.round(score); renderContent(); } else { currentQ++; showQuestion(); } };
                }
                showQuestion();
            }
        }
        document.querySelectorAll('[data-tab]').forEach(btn => { btn.onclick = () => { activeTab = btn.dataset.tab; renderContent(); }; });
        document.getElementById('backBtn').onclick = () => { selectedSkill = null; renderSkills(container); };
    }
    renderContent();
}

// ==================== BOOKS RENDERING ====================
function renderBooks(container) {
    const userOrderHistory = orders.filter(o => o.userId === currentUser.id);
    container.innerHTML = `<h2>📚 ${t('books')}</h2><div class="books-grid" id="booksGrid"></div><h3 style="margin-top:40px;">📦 ${t('orderHistory')}</h3><div id="orderHistory">${userOrderHistory.map(order => `<div class="book-card" style="background:linear-gradient(135deg,#f0fdf4,#dcfce7);"><strong>📄 ${t('orderId')}:</strong> ${order.orderId}<br><strong>📅 ${t('date')}:</strong> ${order.date}<br><strong>📖 Book:</strong> ${order.bookTitle}<br><strong>🔢 ${t('quantity')}:</strong> ${order.quantity}<br><strong>💰 ${t('amount')}:</strong> ₹${order.totalAmount}<br><strong>✅ Status:</strong> ${order.status || 'Processing'}</div>`).join('') || '<div class="book-card"><p>🛒 No orders yet - Browse books and place your first order!</p></div>'}</div>`;
    const grid = document.getElementById('booksGrid');
    Object.values(booksDatabase).forEach(book => {
        const card = document.createElement('div'); card.className = 'book-card';
        card.innerHTML = `<i class="fas fa-book" style="font-size:45px;color:#667eea;margin-bottom:15px;"></i><h3>${book.title}</h3><p>✍️ ${book.author}</p><p>📘 ${book.description}</p><p><strong style="color:#667eea;font-size:20px;">💰 ₹${book.price}</strong></p><button class="nav-tab" style="background:#10b981;color:white;margin-top:15px;" onclick="placeOrder('${book.id}', '${book.title}', ${book.price})">🛒 ${t('orderNow')} →</button>`;
        grid.appendChild(card);
    });
}

window.placeOrder = (bookId, bookTitle, price) => {
    let quantity = 1;
    const modal = document.createElement('div'); modal.className = 'modal'; modal.style.display = 'flex';
    modal.innerHTML = `<div class="modal-content"><h2 style="color:#667eea;">📖 Order: ${bookTitle}</h2><p><strong>💰 Price:</strong> ₹${price}</p><div style="display:flex;align-items:center;gap:15px;margin:20px 0;"><span>🔢 ${t('quantity')}:</span><button id="minusQty" style="background:#e2e8f0;border:none;width:35px;height:35px;border-radius:50%;cursor:pointer;font-size:20px;">-</button><span id="qty" style="font-size:20px;font-weight:700;">1</span><button id="plusQty" style="background:#e2e8f0;border:none;width:35px;height:35px;border-radius:50%;cursor:pointer;font-size:20px;">+</button></div><p><strong>💰 ${t('total')}: ₹<span id="total" style="font-size:24px;color:#667eea;font-weight:700;">${price}</span></strong></p><input type="text" id="address" class="search-bar" placeholder="📍 ${t('address')}" style="margin:15px 0;"><button id="placeOrderBtn" class="nav-tab" style="background:#10b981;color:white;width:100%;padding:14px;">✅ ${t('placeOrder')}</button><button onclick="this.closest('.modal').remove()" class="nav-tab" style="background:#ef4444;color:white;margin-top:12px;">❌ ${t('cancel')}</button></div>`;
    document.body.appendChild(modal);
    document.getElementById('minusQty').onclick = () => { if(quantity > 1) { quantity--; document.getElementById('qty').innerText = quantity; document.getElementById('total').innerText = price * quantity; } };
    document.getElementById('plusQty').onclick = () => { quantity++; document.getElementById('qty').innerText = quantity; document.getElementById('total').innerText = price * quantity; };
    document.getElementById('placeOrderBtn').onclick = () => { const address = document.getElementById('address').value; if(!address) { showToast('Enter address'); return; } const orderId = generateOrderId(); const totalAmount = price * quantity; const bill = `CAREER LEARN BILL\nOrder ID: ${orderId}\nBook: ${bookTitle}\nQuantity: ${quantity}\nTotal: ₹${totalAmount}\nCustomer: ${currentUser.name}\nAddress: ${address}`; const blob = new Blob([bill], {type:'text/plain'}); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `Bill_${orderId}.txt`; a.click(); orders.push({ orderId, userId: currentUser.id, bookTitle, quantity, totalAmount, date: new Date().toLocaleString(), status: "Confirmed" }); saveData(); showToast('Order placed! Bill downloaded.'); modal.remove(); renderBooks(document.getElementById('contentArea')); };
};

// ==================== TESTS RENDERING ====================
function renderTests(container) {
    let allCareers = []; Object.values(careerCategories).forEach(cat => { allCareers = allCareers.concat(cat.careers); });
    container.innerHTML = `<h2>📝 ${t('tests')}</h2><div class="book-card"><p>${t('whichCareer')}</p><div class="career-select-grid" id="careerSelectGrid"></div><button id="cancelTestBtn" class="nav-tab" style="background:#ef4444;color:white;margin-top:20px;">❌ ${t('cancel')}</button></div>`;
    const grid = document.getElementById('careerSelectGrid');
    allCareers.slice(0, 20).forEach(career => { const card = document.createElement('div'); card.className = 'career-select-card'; card.innerHTML = `<i class="fas fa-briefcase" style="font-size:24px;color:#667eea;"></i><h4>${career}</h4><p>Click to test →</p>`; card.onclick = () => startCareerTest(career); grid.appendChild(card); });
    document.getElementById('cancelTestBtn').onclick = () => { showToast("Cancelled"); };
}

function startCareerTest(careerName) {
    const questions = [
        { text: `What is important for ${careerName}?`, options: ["Skills", "Degree", "Experience", "All"], correct: 3 },
        { text: `Is ${careerName} growing?`, options: ["Yes", "No", "Maybe", "Not sure"], correct: 0 },
        { text: `Which is valuable for ${careerName}?`, options: ["Certifications", "Degree", "Experience", "All"], correct: 3 },
        { text: `Future scope of ${careerName}?`, options: ["Excellent", "Good", "Average", "Poor"], correct: 0 },
        { text: `Should you pursue ${careerName}?`, options: ["Yes", "No", "Depends", "Maybe"], correct: 0 }
    ];
    let currentQ = 0, answers = [], score = 0, testCompleted = false;
    function showQuestion() {
        if (testCompleted) {
            const passed = score >= 60;
            const modal = document.createElement('div'); modal.className = 'modal'; modal.style.display = 'flex';
            modal.innerHTML = `<div class="modal-content" style="text-align:center;"><h2>${careerName} - ${t('result')}</h2><div><div style="font-size:48px;color:${passed?'#10b981':'#ef4444'}">${score}%</div><p>${passed ? '🎉 ' + t('passed') + '!' : '❌ ' + t('failed')}</p></div>${passed ? '<button id="downloadCert">📥 ' + t('certificate') + '</button>' : ''}<button onclick="this.closest(\'.modal\').remove()">${t('close')}</button></div>`;
            document.body.appendChild(modal);
            if(passed) document.getElementById('downloadCert').onclick = () => { const cert = `CERTIFICATE\n${careerName}\nScore: ${score}%`; const blob = new Blob([cert], {type:'text/plain'}); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `Certificate_${careerName}.txt`; a.click(); modal.remove(); showToast('Certificate downloaded!'); };
            return;
        }
        const q = questions[currentQ];
        const progress = (currentQ / questions.length) * 100;
        const modal = document.createElement('div'); modal.className = 'test-modal';
        modal.innerHTML = `<div class="test-container"><div class="test-header"><h2>${careerName} Test</h2><span>Q${currentQ+1}/${questions.length}</span></div><div class="test-progress"><div class="test-progress-fill" style="width:${progress}%"></div></div><div class="test-question"><h3>${q.text}</h3>${q.options.map((opt, idx) => `<div class="test-option" onclick="selectAnswer(${idx})">${String.fromCharCode(65+idx)}. ${opt}</div>`).join('')}</div><div><button id="prevQ">${t('previous')}</button><button id="nextQ" style="background:#667eea;color:white;">${currentQ === questions.length-1 ? t('submitTest') : t('next')}</button><button id="cancelTest" style="background:#ef4444;color:white;">${t('cancel')}</button></div></div>`;
        document.body.appendChild(modal);
        window.selectAnswer = (idx) => { answers[currentQ] = idx; showQuestion(); };
        document.getElementById('prevQ').onclick = () => { if(currentQ > 0) { currentQ--; showQuestion(); } };
        document.getElementById('nextQ').onclick = () => { if(answers[currentQ] === undefined) { showToast('Select answer'); return; } if(currentQ === questions.length-1) { score = 0; questions.forEach((q,i) => { if(answers[i] === q.correct) score += 20; }); testCompleted = true; modal.remove(); showQuestion(); } else { currentQ++; showQuestion(); } };
        document.getElementById('cancelTest').onclick = () => { modal.remove(); showToast("Cancelled"); renderTests(document.getElementById('contentArea')); };
    }
    showQuestion();
}

// ==================== CAREER PATH RENDERING ====================
function renderCareerPath(container) {
    let currentQ = 0, answers = [];
    function showStart() { container.innerHTML = `<h2>🎯 ${t('careerPath')}</h2><div class="book-card"><p>Answer ${careerQuestions.length} questions to find your career path!</p><button id="startBtn" class="nav-tab" style="background:#667eea;color:white;">${t('startAssessment')} →</button></div>`; document.getElementById('startBtn').onclick = () => showQuestion(); }
    function showQuestion() {
        if (currentQ >= careerQuestions.length) {
            let tech = 0, medical = 0, business = 0, creative = 0;
            answers.forEach(ans => { if(ans === 0) tech++; else if(ans === 1) medical++; else if(ans === 2) business++; else creative++; });
            const max = Math.max(tech, medical, business, creative);
            let career = max === tech ? "Technology & AI Careers" : max === medical ? "Healthcare Careers" : max === business ? "Business & Finance Careers" : "Creative & Media Careers";
            let level = "Beginner"; const total = tech + medical + business + creative;
            if(total > 15) level = "Advanced"; else if(total > 10) level = "Intermediate";
            userProgress[currentUser.id].careerPathCompleted = true; saveData();
            container.innerHTML = `<h2>🎯 ${t('careerPath')}</h2><div id="reportCard" class="certificate"><h1>🎉 ${t('yourResult')}</h1><div class="recipient">${currentUser.name}</div><p><strong>${t('recommendedCareer')}:</strong> ${career}</p><p><strong>${t('yourLevel')}:</strong> ${level}</p><div><button id="downloadReport" class="nav-tab" style="background:#10b981;color:white;">📄 ${t('downloadPDF')}</button><button id="restartBtn" class="nav-tab" style="background:#ef4444;color:white;">🔄 ${t('startAssessment')} Again</button></div></div>`;
            document.getElementById('downloadReport').onclick = () => downloadReport();
            document.getElementById('restartBtn').onclick = () => { currentQ = 0; answers = []; showStart(); };
            return;
        }
        const q = careerQuestions[currentQ];
        const progress = (currentQ / careerQuestions.length) * 100;
        container.innerHTML = `<h2>📋 ${t('careerPath')}</h2><div class="progress-bar"><div class="progress-fill" style="width:${progress}%"></div></div><div class="question-box"><h3>${t('question')} ${currentQ+1}/${careerQuestions.length}</h3><p>${getQuestionText(q)}</p><div class="options-grid">${q.options.map((opt, idx) => `<button class="option-btn" data-opt="${idx}">${opt}</button>`).join('')}</div></div>`;
        document.querySelectorAll('.option-btn').forEach(btn => { btn.onclick = () => { answers.push(parseInt(btn.dataset.opt)); currentQ++; showQuestion(); }; });
    }
    showStart();
}

function downloadReport() {
    const element = document.getElementById('reportCard');
    html2canvas(element).then(canvas => { const link = document.createElement('a'); link.download = 'Career_Report.png'; link.href = canvas.toDataURL(); link.click(); showToast('Report downloaded!'); });
}

// ==================== ACHIEVEMENTS & PROGRESS ====================
function renderAchievements(container) { const p = userProgress[currentUser.id] || {}; container.innerHTML = `<h2>🏆 ${t('achievements')}</h2>${(p.achievements || []).map(a => `<div class="book-card"><i class="fas fa-medal" style="color:#f59e0b;"></i> ${a}</div>`).join('') || '<p>No achievements yet</p>'}`; }

function renderProgress(container) { const p = userProgress[currentUser.id] || {}; container.innerHTML = `<h2>📊 ${t('progress')}</h2><div class="book-card">${t('points')}: ${p.points || 0}</div><div class="book-card">${t('level')}: ${p.level || 1}</div><div class="book-card">${t('testsTaken')}: ${p.testResults?.length || 0}</div><div class="book-card">${t('achievementsCount')}: ${p.achievements?.length || 0}</div><div class="book-card">${t('careerPathStatus')}: ${p.careerPathCompleted ? '✅ ' + t('completed') : '❌ ' + t('notStarted')}</div>`; }

// ==================== SETTINGS ====================
function showSettings() {
    const modal = document.createElement('div'); modal.className = 'modal'; modal.style.display = 'flex';
    modal.innerHTML = `<div class="modal-content"><h2>⚙️ ${t('settings')}</h2><p><strong>📞 ${t('customerSupport')}:</strong> 9448749572</p><p><strong>📧 Email:</strong> support@careerlearn.com</p><div><strong>🌐 ${t('language')}:</strong></div><div><button onclick="changeLanguage('en')" class="nav-tab">English</button><button onclick="changeLanguage('hi')" class="nav-tab">हिन्दी</button><button onclick="changeLanguage('kn')" class="nav-tab">ಕನ್ನಡ</button></div><button onclick="closeSettingsModal(this)" class="nav-tab" style="background:#ef4444;color:white;">${t('close')}</button></div>`;
    document.body.appendChild(modal);
}

function closeSettingsModal(btn) { btn.closest('.modal').remove(); }

function changeLanguage(lang) { currentLang = lang; localStorage.setItem('language', lang); document.querySelector('.modal')?.remove(); showToast(`Language changed to ${lang === 'en' ? 'English' : lang === 'hi' ? 'हिन्दी' : 'ಕನ್ನಡ'}`); renderDashboard(); }

// ==================== INITIALIZATION ====================
function init() { loadData(); if (currentUser) renderDashboard(); else renderAuth(); }
init();