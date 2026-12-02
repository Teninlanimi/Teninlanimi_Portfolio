// All the portfolio text lives here. Edit this file to update the site.

export const LINKS = {
  github: "https://github.com/Teninlanimi",
  linkedin: "https://www.linkedin.com/in/teninlanimi-faith-olajide-6b6b60236/",
  email: "mailto:oteninlanimi@gmail.com",
  paper: "https://teninlanimi.github.io/flyrank-internship-ml/",
  resume: "/resume.pdf",
};

export const stats = [
  { value: "0.83", label: "Precision@20 on clients the model never saw" },
  { value: "95.6%", label: "fake news accuracy, with a published stress test" },
  { value: "6", label: "end-to-end ML projects on GitHub" },
  { value: "2", label: "research papers: one published, one working paper" },
];

export type Project = {
  title: string;
  kind: string;
  blurb: string;
  metrics: { value: string; label: string }[];
  tags: string[];
  repo: string;
  live?: string;
  paper?: string;
  accent: "pink" | "teal" | "gold";
};

export const projects: Project[] = [
  {
    title: "Fake News Detector",
    kind: "NLP · Web app",
    blurb:
      "Word and character TF-IDF with a calibrated Linear SVC, served in a Flask app that returns a verdict and a confidence score. Every push retrains the model and must pass a 94% accuracy gate in CI.",
    metrics: [
      { value: "95.6%", label: "test accuracy" },
      { value: "48.8%", label: "on unseen LIAR statements" },
    ],
    tags: ["scikit-learn", "NLP", "Flask", "GitHub Actions"],
    repo: "https://github.com/Teninlanimi/Fake-News-",
    accent: "pink",
  },
  {
    title: "Dangote Refinery IPO: ROI Model",
    kind: "Finance · Working paper · Live app",
    blurb:
      "How do you price a refinery with one profitable half-year? Bull and bear cases are anchored on Dangote Cement and Dangote Sugar FY2025 results, and a validated twice-daily pipeline links the model to Brent, the 3-2-1 crack spread and the naira. The offer implies 13.3× annualised profit, close to Cement's 13.5×. Written up as a working paper.",
    metrics: [
      { value: "+55.4%", label: "weighted 3-year ROI (₦) at the offer" },
      { value: "+30.3%", label: "after Nov 2026 crack-spread squeeze" },
    ],
    tags: ["Python", "Flask", "PostgreSQL", "GitHub Actions"],
    repo: "https://github.com/Teninlanimi/Dangote-Refinery-ROI-Predictor",
    live: "https://dangote-refinery-roi-predictor.vercel.app",
    paper: "https://github.com/Teninlanimi/Dangote-Refinery-ROI-Predictor/blob/main/paper/dangote-refinery-ipo-paper.md",
    accent: "gold",
  },
  {
    title: "Academic Outcome Prediction",
    kind: "Classification · Streamlit",
    blurb:
      "Predicts whether a student will graduate, drop out or still be enrolled, from 4,424 university records. A Streamlit app shows the prediction and the probability of each outcome for advisers.",
    metrics: [
      { value: "0.74", label: "hold-out accuracy" },
      { value: "0.67", label: "dropout recall" },
    ],
    tags: ["Random Forest", "scikit-learn", "Streamlit"],
    repo: "https://github.com/Teninlanimi/academic-outcome-prediction",
    accent: "teal",
  },
  {
    title: "Introvert vs Extrovert",
    kind: "Classification · Streamlit",
    blurb:
      "Predicts personality type from seven social habits with CatBoost, using class weights to handle a 74/26 imbalance and stratified 5-fold cross-validation, plus a Streamlit app.",
    metrics: [
      { value: "96.9%", label: "cross-validated accuracy" },
      { value: "0.94", label: "introvert recall" },
    ],
    tags: ["CatBoost", "Imbalanced data", "Streamlit"],
    repo: "https://github.com/Teninlanimi/introvert-extrovert",
    accent: "pink",
  },
  {
    title: "Stock Price Predictor",
    kind: "Forecasting · Time series",
    blurb:
      "Next-day price forecasts from real Yahoo Finance data, with lag, momentum and volatility features and a leakage-free chronological split. None of the three models beat 'tomorrow = today', and the README says so.",
    metrics: [
      { value: "534", label: "unseen test days" },
      { value: "Naive", label: "baseline wins, reported honestly" },
    ],
    tags: ["Time series", "scikit-learn", "yfinance"],
    repo: "https://github.com/Teninlanimi/stock-price-predictor",
    accent: "teal",
  },
];

export const experience = [
  {
    role: "Machine Learning Engineer Intern",
    org: "FlyRank AI",
    dates: "Jun – Oct 2026",
    points: [
      "Built and compared Logistic Regression, Decision Tree and Random Forest ranking models in Python and scikit-learn to prioritise declining website content for human review, on about 30,000 records across 32 clients.",
      "Logistic Regression achieved the best Precision@20 (about 0.83), ahead of Random Forest (0.76), Decision Tree (0.47) and a rule-based baseline (0.43).",
      "Caught clients appearing in both training and test data, re-evaluated with client-grouped validation, audited features for leakage, and wrote the work up as a research paper.",
    ],
  },
  {
    role: "Data Operations Assistant",
    org: "WellCrest Therapy",
    dates: "Jan – Jun 2026",
    points: [
      "Maintained structured client, scheduling and billing records with high accuracy and confidentiality.",
      "Automated recurring email workflows and supported routine reporting.",
    ],
  },
  {
    role: "Data Science Intern",
    org: "NOTZERO Innovation Hub",
    dates: "Jan – Dec 2025",
    points: [
      "Built and evaluated classification and prediction models in Python and scikit-learn, including data cleaning, exploratory analysis and feature engineering on structured datasets.",
      "Turned model findings into visualisations and reports that non-technical stakeholders could act on.",
    ],
  },
  {
    role: "Data Support Intern",
    org: "Nigerian Institute for Social and Economic Research (NISER)",
    dates: "Jan – Jul 2023",
    points: [
      "Entered, cleaned and maintained large survey, interview and laboratory research datasets in specialised databases.",
      "Documented research data and prepared structured reports for researchers.",
    ],
  },
];

export const skills = [
  { group: "Languages & data", items: ["Python", "SQL", "Pandas", "NumPy", "Excel", "PostgreSQL", "DuckDB"] },
  {
    group: "Machine learning",
    items: ["scikit-learn", "Logistic Regression", "Random Forest", "CatBoost", "XGBoost", "Classification", "Regression", "Ranking", "NLP (TF-IDF)"],
  },
  {
    group: "Evaluation & analysis",
    items: ["Precision@K", "GroupKFold validation", "Leakage audits", "Feature engineering", "Data cleaning", "Baselines"],
  },
  { group: "Shipping & tools", items: ["Flask", "Streamlit", "GitHub Actions", "Docker", "Git", "Jupyter", "Quarto"] },
  { group: "Visualisation", items: ["Matplotlib", "Seaborn", "Power BI", "Tableau"] },
];

export const education = {
  degree: "BSc Computer Science",
  school: "Babcock University, Ogun State, Nigeria",
  dates: "2020 – 2024",
};

export const certifications = [
  { name: "Machine Learning Internship Program (Certificate of Completion)", issuer: "FlyRank.ai", date: "2026" },
  { name: "AI Fundamentals", issuer: "IBM", date: "May 2026" },
  { name: "Certified Data Scientist", issuer: "NOTZERO", date: "Nov 2025" },
  { name: "Introduction to Cybersecurity", issuer: "Cisco Networking Academy", date: "Jul 2023" },
];

export const volunteering = [
  {
    role: "Girls-in-STEM Advocacy",
    org: "Tech4Dev Community",
    date: "2026",
    text: "Encouraged girls to explore STEM, AI and technology careers as part of the International Day of the Girl Child drive.",
  },
];

export const notebooks = [
  {
    title: "Customer Churn Prediction",
    text: "Logistic regression on the IBM Telco dataset to flag customers likely to leave.",
    tags: ["Classification", "scikit-learn"],
  },
  {
    title: "Supermarket Sales Analysis",
    text: "Cleaned transaction data and charted sales trends by product line, branch and time.",
    tags: ["EDA", "matplotlib"],
  },
  {
    title: "Housing Data Visualization",
    text: "Explored what drives house prices with seaborn plots of size, rooms and location.",
    tags: ["Visualization", "seaborn"],
  },
];
