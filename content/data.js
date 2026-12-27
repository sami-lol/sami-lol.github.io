/*
  ALL CONTENT LIVES HERE.
  To add something new, copy an existing item in the right list and edit it.
  The layout, navigation and pages do not need to change.

  Fields set to null or "" are hidden automatically.
*/
window.SITE = {
  profile: {
    name: "Mehedi Islam Miazi Sami",
    short: "Mehedi Sami",
    role: "Computer Science and Engineering graduate",
    tagline:
      "I study why students adopt AI tools like ChatGPT, using PLS-SEM and explainable machine learning side by side.",
    location: "Chandpur, Bangladesh",
    email: "Mehedi.islam.sami.bd@gmail.com",
    phone: "+8801643694884",
    linkedin: "https://www.linkedin.com/in/mehedi-islam-sami/",
    github: "https://github.com/sami-lol",
    // Put your CV PDF in assets/docs/ and set this, for example "assets/docs/Mehedi_Islam_Miazi_Sami_CV.pdf".
    cv: "assets/docs/Mehedi_Islam_Miazi_Sami_CV.pdf",
    photo: "assets/img/profile.png",
    lookingFor:
      "Internships in AI and machine learning, deep learning, data science, computer vision and R&D. Remote is preferred. Longer term, I want to teach and do research.",
  },

  about: {
    paragraphs: [
      "I'm a Computer Science & Engineering graduate of Daffodil International University (CGPA 3.42), passionate about problem-solving and innovation. I thrive both in collaborative environments and independent projects.",
      "As team leader of my Final Year Design Project, I designed a 28-item survey, collected and analyzed 553 responses, and built a hybrid analysis combining PLS-SEM (SmartPLS 4) with a full Python machine learning pipeline: regression, ANN, DNN with SHAP explainability, and classification.",
      "My ultimate aspiration is to excel as a teacher, a dedicated researcher, and a web developer, contributing to academia and groundbreaking advancements. I'm currently seeking AI/ML, Deep Learning, Data Science, Computer Vision and R&D internships, remote preferred.",
    ],
    meta: [
      ["BASED IN", "Chandpur, Bangladesh"],
      ["EDUCATION", "B.Sc. in CSE"],
      ["RESEARCH", "ML · PLS-SEM · XAI"],
      ["FOCUS", "AI/ML Internships"],
    ],
    stats: [
      ["553", "Survey respondents analyzed"],
      ["3.42", "CGPA, final semester"],
      ["13th", "DIU Programming Contest, final round"],
    ],
  },

  education: [
    {
      level: "B.Sc. in Computer Science and Engineering",
      school: "Daffodil International University",
      place: "Dhaka, Bangladesh",
      period: "Graduated December 2026",
      // Add your final result here when you are ready, for example "CGPA 3.xx / 4.00".
      result: "CGPA 3.42 (final semester)",
      notes: [
        "Final year design project: an extended Technology Acceptance Model for ChatGPT use, moderated by trust.",
        "Supervised by Muhammed Masum Bakaul (Senior Lecturer) and co-supervised by Dr. Sheak Rashed Haider Noori (Professor).",
      ],
    },
    {
      level: "Higher Secondary Certificate (HSC), Science",
      school: "Noor Mohammad Public College",
      place: "Dhaka",
      period: "2021",
      result: "GPA 5.00 out of 5.00",
      notes: ["Behavior Champ, College Debating Club."],
    },
    {
      level: "Secondary School Certificate (SSC), Science",
      school: "Chandpur Hasan Ali Govt. High School",
      place: "Chandpur",
      period: "2019",
      result: "GPA 5.00 out of 5.00",
      notes: [],
    },
  ],

  research: [
    {
      id: "thesis",
      type: "Final year design project",
      status: "Completed, B.Sc. thesis",
      title:
        "An Investigation of Academic Stress and Behavioral Intention of ChatGPT in Higher Education",
      subtitle:
        "A hybrid PLS-SEM and machine learning approach using an extended TAM moderated by Trust",
      summary:
        "553 survey responses, six constructs and eight hypotheses, tested with SmartPLS 4 and cross-checked with regression, neural networks, SHAP and classification models in Python.",
      people: [
        "Mehedi Islam Miazi Sami (team leader)",
        "Mohammad Abiduzzaman Khan Mugdho",
        "Supervisor: Muhammed Masum Bakaul",
        "Co-supervisor: Dr. Sheak Rashed Haider Noori",
      ],
      links: [{ label: "Read the case study", href: "#thesis" }],
    },
    {
      id: "manuscript",
      type: "Journal manuscript",
      // Update this once you have submitted, for example "Under review at <journal name>".
      status: "In preparation",
      title:
        "Academic Stress and Trust-Moderated Behavioral Intention toward ChatGPT in Higher Education",
      subtitle:
        "A hybrid PLS-SEM and machine learning investigation of an extended technology acceptance model",
      summary:
        "The thesis work rewritten as a journal paper by the same four authors.",
      people: [
        "Mehedi Islam Miazi Sami",
        "Mohammad Abiduzzaman Khan Mugdho",
        "Muhammed Masum Bakaul",
        "Sheak Rashed Haider Noori",
      ],
      links: [],
    },
    {
      id: "dengue",
      type: "Research letter to the editor",
      status: "Accepted",
      title: "Dengue Fever: A Persistent Public Health Challenge in Bangladesh",
      subtitle: "DIU Journal of Allied Health & Sciences",
      summary: "",
      people: [],
      links: [],
    },
  ],

  // Set to true only after the repository is public, otherwise the link shows a 404 page to visitors.
  repoPublic: true,
  repoUrl: "https://github.com/sami-lol/chatgpt-tam-academic-stress-thesis",

  leadership: {
    roles: [
      {
        org: "DIU Research Society",
        title: "Executive Member",
        period: "July 2024 to December 2026",
        note: "Coordinated the society's lecture series.",
      },
      {
        org: "4th International Robo Tech Olympiad",
        title: "Volunteer",
        period: "19 October 2024",
        note: "",
      },
      {
        org: "DIU Computer Programming Club",
        title: "Executive Member",
        period: "July 2023 to January 2024",
        note: "Joined as an associate member in January 2023 and was promoted after six months.",
      },
      {
        org: "CSE-Fest 2022, DIU Computer Programming Club",
        title: "Organizer",
        period: "2022",
        note: "Ran four events during the fest.",
      },
      {
        org: "6th National Girls' Programming Contest",
        title: "Food support volunteer",
        period: "2022",
        note: "",
      },
      {
        org: "DIU Volunteer Club",
        title: "Active Member",
        period: "Present",
        note: "",
      },
      {
        org: "Bangladesh Scouts",
        title: "Active Member",
        period: "Since school, ongoing",
        note: "Takes part in the major annual camps and national scouting events.",
      },
    ],
    seminars:
      "Organised more than eight seminars at Daffodil International University.",
    lectureSeries: {
      intro:
        "Coordinated the DIU Research Society lecture series. Speakers included:",
      speakers: [
        ["Prof. Dr. Muhammad Aziz Rahman", "Federation University Australia"],
        ["Dr. Sharif Ahmed Chowdhury", "BIDD"],
        ["Prof. Sheikh Asif S. Mizan", "Daaru Salaam University, Somalia"],
        ["Md. Obaidullah Siam", "University of Southern Mississippi, USA"],
        ["Dr. Md. Mizanur Rahman", "BRAC University"],
      ],
    },
  },

  awards: [
    {
      title: "Research Proposal Award",
      org: "DIU Research Society, Meet the Researchers programme",
      year: "2024",
      note: "For a research proposal developed in the Research Proposal Development programme.",
    },
    {
      title: "Take-off Certificate",
      org: "DIU Computer Programming Club",
      year: "",
      note: "Final round, 13th position.",
    },
    {
      title: "Behavior Champ",
      org: "Noor Mohammad Public College Debating Club",
      year: "",
      note: "",
    },
  ],

  certifications: [
    {
      title: "ChatGPT Basics, Usage and Prospects",
      org: "GoEdu.ac",
      date: "17 April 2025",
      note: "Completed with distinction.",
    },
    {
      title: "Thinking in Object Oriented Programming: Basic Concept",
      org: "GoEdu.ac",
      date: "17 April 2025",
      note: "Completed with distinction.",
    },
    {
      title: "Scout Day Camp and Initiation Ceremony 2016, participant",
      org: "Hasan Ali Govt. High School Scout Group, Chandpur",
      date: "12 April 2016",
      note: "",
    },
    {
      title: "Scouting certificate",
      org: "Bangladesh Scouts",
      date: "",
      note: "For participation in scouting activities and programmes.",
    },
  ],

  skills: [
    {
      group: "Research and statistics",
      items: [
        "PLS-SEM in SmartPLS 4",
        "Survey design (28-item instrument)",
        "Reliability and validity testing",
        "Moderation analysis",
        "Academic writing",
      ],
    },
    {
      group: "Machine learning",
      items: [
        "scikit-learn regression and classification",
        "ANN and DNN",
        "SHAP explainability",
        "Nested cross-validation",
        "Google Colab",
      ],
    },
    {
      group: "Programming",
      items: ["Python", "C", "C++", "Basic Java", "Data structures"],
    },
    { group: "Web", items: ["HTML", "CSS"] },
    {
      group: "Tools",
      items: [
        "MS Office (Word, PowerPoint, Excel)",
        "Google Workspace (Docs, Sheets, Forms, Sites)",
        "Windows and macOS",
        "Canva, CapCut, Snapseed",
      ],
    },
  ],

  thesis: {
    abstract: [
      "This study extends the Technology Acceptance Model with academic stress as a direct predictor of behavioral intention, and with trust as a moderator. 553 students and teachers across six disciplines answered a 28-item survey that measures six constructs.",
      "PLS-SEM showed reliable measurement (Cronbach's alpha 0.817 to 0.901, average variance extracted above 0.62) and supported seven of the eight hypotheses. Adding trust raised the variance explained in behavioral intention from 28.8% to 33.1%. Actual use stayed at 47.9%.",
      "Machine learning models cross-checked the result. SHAP ranked perceived usefulness first for behavioral intention, then academic stress, trust and perceived ease of use. A logistic regression separated high from low intention with 75.7% accuracy and high from low actual use with 82.0%.",
    ],
    design: [
      ["Respondents", "553"],
      ["Survey items", "28"],
      ["Constructs", "6"],
      ["Hypotheses supported", "7 of 8"],
    ],
    r2: {
      note: "Share of variance explained, without and with Trust as a moderator.",
      rows: [
        { label: "Behavioral Intention", base: 0.288, withTrust: 0.331 },
        { label: "Actual Use", base: 0.479, withTrust: 0.479 },
        { label: "Perceived Usefulness", base: 0.369, withTrust: 0.369 },
      ],
    },
    shap: {
      note: "Mean absolute SHAP value for each predictor of behavioral intention.",
      rows: [
        ["Perceived Usefulness", 0.25],
        ["Academic Stress", 0.16],
        ["Trust", 0.1],
        ["Perceived Ease of Use", 0.1],
      ],
    },
    accuracy: {
      note: "Test accuracy of the best classifier against always guessing the most common class.",
      rows: [
        { label: "Behavioral Intention", model: 75.7, baseline: 52.3 },
        { label: "Actual Use", model: 82.0, baseline: 51.4 },
      ],
    },
    method: [
      ["Collect", "A 28-item survey of bachelor, master and PhD students and teachers across six disciplines."],
      ["Measure", "Cronbach's alpha, average variance extracted and cross-loadings checked in SmartPLS 4."],
      ["Test", "PLS-SEM with bootstrapping for the paths, and a moderation test for Trust."],
      ["Cross-check", "Regression, ANN and DNN in Python with nested cross-validation, SHAP for explanations, and classification models against a majority-class baseline."],
    ],
    figures: [
      { file: "conceptual-model", alt: "Conceptual model of the extended TAM with Trust as a moderator", caption: "The conceptual model. Hypotheses H1 to H4c are labelled on the paths." },
      { file: "hypothesis-results", alt: "Structural model with path coefficients and significance for the baseline model", caption: "Baseline structural model with path coefficients and significance." },
      { file: "r2-with-without-trust", alt: "Bar charts comparing R squared and Q squared predict with and without Trust", caption: "R² and predictive relevance with and without Trust as a moderator." },
      { file: "trust-slopes", alt: "Simple slope plots showing how Trust moderates three paths to behavioral intention", caption: "Simple slopes: how low, mean and high Trust change each path to Behavioral Intention." },
      { file: "shap-importance", alt: "Bar chart of mean absolute SHAP importance for predictors of behavioral intention", caption: "SHAP importance of each predictor of Behavioral Intention." },
      { file: "correlations", alt: "Heatmap of construct level Pearson correlations", caption: "Construct-level Pearson correlations." },
      { file: "nested-cv", alt: "Nested cross-validation RMSE for six regression models", caption: "Nested cross-validated error for the regression models, with a dummy baseline." },
      { file: "classification-bi", alt: "Test accuracy of classification models for behavioral intention", caption: "Classification models for Behavioral Intention." },
      { file: "classification-au", alt: "Test accuracy of classification models for actual use", caption: "Classification models for Actual Use." },
    ],
  },
};
