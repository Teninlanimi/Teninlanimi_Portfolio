// All the portfolio text lives here. Edit this file to update the site.

export const profile = {
  name: "Teninlanimi",
  role: "Data Scientist & ML Engineer",
  tagline:
    "I build machine learning models that are honest about their limits, and ship them as tools people can actually use.",
  location: "Nigeria",
  github: "https://github.com/Teninlanimi",
  // Fill these in to show the buttons; leave empty to hide them.
  email: "",
  linkedin: "",
  resume: "", // e.g. "/resume.pdf" after adding the file to /public
};

export const about = [
  "I work end to end: framing the question, cleaning the data, choosing a model that can be explained, and deploying it as a web app or data pipeline with tests and monitoring around it.",
  "I care about the part most projects skip, which is saying plainly what a model gets wrong. Every project below reports its weak spots next to its headline numbers.",
];

export type Metric = { value: string; label: string };

export type Project = {
  slug: string;
  title: string;
  kicker: string;
  summary: string;
  highlights: string[];
  metrics: Metric[];
  stack: string[];
  repo?: string;
  live?: string;
};

export const projects: Project[] = [
  {
    slug: "dangote",
    title: "Dangote Refinery IPO ROI Predictor",
    kicker: "Live data product · Finance",
    summary:
      "A scenario model for the return on the Dangote Refinery public offer, built from sister companies' audited results because the refinery has only one profitable half-year of history.",
    highlights: [
      "Bull, base and bear cases benchmarked on Dangote Cement, the refinery's H1 2026 run-rate and Dangote Sugar",
      "Twice-daily pipeline pulls Brent, petrol, diesel and USD/NGN, validates it, and stores it in PostgreSQL",
      "Live 3-2-1 crack spread feeds the refinery's margin in the model",
      "Runs free on Vercel + Neon with GitHub Actions; Docker-ready for AWS",
    ],
    metrics: [
      { value: "≈ +55%", label: "probability-weighted 3-yr ROI (₦)" },
      { value: "13.4×", label: "implied P/E at the offer price" },
      { value: "4", label: "automated data checks per run" },
    ],
    stack: ["Python", "Flask", "PostgreSQL", "GitHub Actions", "Docker", "Vercel"],
    repo: "https://github.com/Teninlanimi/Dangote-Refinery-ROI-Predictor",
    live: "https://dangote-refinery-roi-predictor.vercel.app",
  },
  {
    slug: "fake-news",
    title: "Fake News Detector",
    kicker: "NLP · Web app",
    summary:
      "Classifies a news article or headline as real or fake with a calibrated confidence score, and can search the web for coverage of the claim.",
    highlights: [
      "Compared logistic regression baselines with a word + character TF-IDF Linear SVC",
      "Calibrated probabilities so the confidence score means something",
      "Headline augmentation lifted a real headline's confidence from 25% to 79%",
      "CI retrains on every push and blocks merges below 94% test accuracy",
    ],
    metrics: [
      { value: "95.6%", label: "held-out accuracy" },
      { value: "0.956", label: "F1 score" },
      { value: "1,267", label: "test articles" },
    ],
    stack: ["Python", "scikit-learn", "Flask", "Transformers", "GitHub Actions"],
    repo: "https://github.com/Teninlanimi/Fake-News-",
  },
  {
    slug: "dropout",
    title: "Student Dropout & Academic Success",
    kicker: "Classification · Streamlit app",
    summary:
      "Predicts whether a university student will graduate, drop out or still be enrolled, so advisers can reach at-risk students early.",
    highlights: [
      "Random forest pipeline on 4,424 students and 19 features from the UCI dataset",
      "Balanced class weights for the smaller Dropout and Enrolled groups",
      "App shows each outcome's probability, not just a single label",
      "Semester results drive 57% of feature importance",
    ],
    metrics: [
      { value: "0.86", label: "dropout precision" },
      { value: "0.67", label: "dropout recall" },
      { value: "73.9%", label: "overall accuracy" },
    ],
    stack: ["Python", "scikit-learn", "Streamlit", "pandas"],
    repo: "https://github.com/Teninlanimi/academic-outcome-prediction",
  },
  {
    slug: "flyrank",
    title: "FlyRank ML Internship",
    kicker: "Internship · Search ranking",
    summary:
      "Applied search intelligence on anonymized real Google Search data: what makes a page rank and get discovered.",
    highlights: [
      "Weekly research notebooks, from framing an ML task to a data contract",
      "Readable, rule-like models before complex ones",
      "Queried the full ~79M-row release with DuckDB without downloading it",
    ],
    metrics: [
      { value: "~79M", label: "rows queried" },
      { value: "Weekly", label: "graded deliverables" },
    ],
    stack: ["Python", "DuckDB", "pandas", "Google Colab"],
    repo: "https://github.com/Teninlanimi/flyrank-interenship-ml",
  },
];

export const notebooks = [
  {
    title: "Customer Churn Prediction",
    text: "Logistic regression on the IBM Telco dataset to flag customers likely to leave.",
    tags: ["Classification", "scikit-learn"],
  },
  {
    title: "Introvert or Extrovert",
    text: "Compared six classifiers, from Naive Bayes to random forest, on personality survey data.",
    tags: ["Model comparison", "Pipelines"],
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

export const skills = [
  { group: "Languages", items: ["Python", "SQL"] },
  {
    group: "Machine learning",
    items: ["scikit-learn", "Hugging Face Transformers", "TF-IDF / NLP", "Model calibration", "Classification"],
  },
  { group: "Data", items: ["pandas", "NumPy", "DuckDB", "PostgreSQL", "matplotlib", "seaborn"] },
  {
    group: "Shipping",
    items: ["Flask", "Streamlit", "Docker", "GitHub Actions", "Vercel", "Data validation"],
  },
];
