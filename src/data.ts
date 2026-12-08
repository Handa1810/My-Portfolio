// Every fact on the site lives here. Source: Yash's resume (Nov 2026) and his public GitHub repos.

export const profile = {
  name: 'Yash Handa',
  role: 'AI/ML engineer: LLM post-training, evaluation and RAG',
  location: 'Gurugram, India',
  email: 'hyash2455@gmail.com',
  resume: 'Yash_Handa_Resume.pdf',
  links: {
    github: 'https://github.com/Handa1810',
    linkedin: 'https://www.linkedin.com/in/yashhanda18/',
    kaggle: 'https://www.kaggle.com/yashhanda18',
  },
};

export const intro =
  'Software engineer at Ethara AI. I have created 50+ evaluation data bundles that frontier LLMs fail, reviewed 100+ as Quality Lead of a 10+ person team, and I build Python tooling for LLM post-training (SFT and RLHF). Before that I shipped a secure RAG platform, a multimodal pricing model and a transformer written from scratch, and first-authored an IEEE paper on diffusion models.';

export const about = [
  'Most of my work sits where models meet data: deciding what good output looks like, writing the rubrics that measure it, and building the tools that catch failures before they reach a training run. I like problems where careful evaluation matters as much as the model itself.',
  'I studied Computer Science and Engineering at Amity University and, in parallel, Data Science and Applications at IIT Madras.',
];

export type Role = { title: string; org: string; place: string; dates: string; points: string[] };

export const experience: Role[] = [
  {
    title: 'Software Engineer',
    org: 'Ethara AI',
    place: 'Gurugram',
    dates: 'Jul 2026 – present',
    points: [
      'Created 50+ adversarial AI evaluation data bundles that frontier LLMs fail.',
      'As Quality Lead, reviewed 100+ data bundles and lead a team of 10+ reviewers: task allocation, performance tracking, onboarding and the quality standards the team works to.',
      'Researched techniques that expose frontier-model failure modes and applied them to the design of evaluation tasks.',
      'Review and debug complex LLM training and evaluation tasks, using Claude and other frontier LLMs to refine prompts, responses and evaluation rubrics.',
      'Build Python tooling that automates quality assurance for LLM post-training pipelines, shipped on AWS (Docker, EC2, S3, ECS) through CI/CD with pytest and code review.',
    ],
  },
  {
    title: 'LLM Post-Training Intern',
    org: 'Ethara AI',
    place: 'Gurugram',
    dates: 'Feb 2026 – Jun 2026',
    points: [
      'Executed post-training workflows for large language models with supervised fine-tuning (SFT) and RLHF.',
      'Curated training datasets through prompt design and response evaluation, and traced model failure patterns back to targeted data fixes.',
    ],
  },
  {
    title: 'Data Science Intern',
    org: 'Navodita Infotech',
    place: 'Remote',
    dates: 'Jan 2026 – Feb 2026',
    points: [
      'Built a fraud detection system in Python that combines deep learning with ensemble methods, benchmarked on held-out transactional data.',
    ],
  },
  {
    title: 'AI and Automation Intern',
    org: 'Marksman Technologies',
    place: 'Remote',
    dates: 'May 2025 – Jul 2025',
    points: [
      'Built Python automation pipelines for NLP and machine learning workflows and integrated trained models with backend services over REST APIs.',
      'Built an AI hotel and travel booking assistant with Rasa and Flask.',
    ],
  },
];

export type Project = {
  title: string;
  summary: string;
  stack: string[];
  result?: string;
  links: { label: string; href: string }[];
};

const gh = (repo: string) => `https://github.com/Handa1810/${repo}`;

export const featured: Project = {
  title: 'DocMind AI',
  summary:
    'A secure retrieval-augmented generation platform for asking questions across many PDFs. Documents are chunked, embedded and searched in Pinecone; LLaMA-3 on Groq writes answers grounded in the retrieved passages. Sign-in and per-session isolation keep one user’s documents out of another’s answers.',
  stack: ['LangChain', 'Pinecone', 'LLaMA-3', 'Groq', 'Hugging Face', 'Streamlit'],
  links: [
    { label: 'Live demo', href: 'https://docmind-ai-secure-rag-powered-documentintelligence-platform-zo.streamlit.app' },
    { label: 'Code', href: gh('DocMind-AI-Secure-RAG-Powered-Document_Intelligence-Platform') },
  ],
};

export const projects: Project[] = [
  {
    title: 'Smart Product Pricing',
    summary: 'Predicts product prices from text and images by fusing SentenceTransformer and EfficientNet-B3 features through an attention-gated layer.',
    stack: ['PyTorch', 'SentenceTransformer', 'EfficientNet-B3'],
    result: 'Mean SMAPE 52.77%',
    links: [{ label: 'Code', href: gh('ML_Challenge_2025_Smart_Product_Pricing_Solution') }],
  },
  {
    title: 'Encoder-only transformer from scratch',
    summary: 'Multi-head self-attention and positional encoding implemented by hand and trained for sentiment classification, to understand what sits inside modern LLMs.',
    stack: ['TensorFlow', 'Keras'],
    links: [{ label: 'Code', href: gh('Encoder-Only-Transformer-Model-from-scratch') }],
  },
  {
    title: 'Comment category prediction',
    summary: 'Multi-class classifier on 198,000 rows of structured and text features, evaluated by IIT Madras: EDA, TF-IDF, feature engineering and model comparison.',
    stack: ['LightGBM', 'XGBoost', 'Scikit-learn'],
    result: '0.914 validation accuracy; 0.804 Kaggle public score',
    links: [{ label: 'Code', href: gh('MLP-Project-Comment-Category-Prediction-Challenge') }],
  },
  {
    title: 'British Airways review analysis',
    summary: 'Scrapes customer reviews, scores sentiment with TextBlob and VADER, and finds recurring topics with LDA.',
    stack: ['BeautifulSoup', 'TextBlob', 'VADER', 'Scikit-learn'],
    links: [{ label: 'Code', href: gh('British-Airways-Sentiment-Analysis') }],
  },
  {
    title: 'OnlineDoc',
    summary: 'Web app that estimates diabetes and heart-disease risk from user inputs with machine learning models.',
    stack: ['Scikit-learn', 'Flask', 'Pandas'],
    links: [{ label: 'Code', href: gh('OnlineDoc') }],
  },
  {
    title: 'DictionaryXYZ browser extension',
    summary: 'Chrome and Edge extension for definitions, translations and a word of the day, backed by a Flask API.',
    stack: ['JavaScript', 'Flask'],
    links: [{ label: 'Code', href: gh('DictionaryXYZ_Extension') }],
  },
  {
    title: 'Hotel and travel booking assistant',
    summary: 'Internship project: a Rasa chatbot with a Flask backend, SQLite and a responsive Bootstrap 5 interface.',
    stack: ['Rasa', 'Flask', 'SQLite'],
    links: [{ label: 'Write-up', href: 'https://www.linkedin.com/posts/yashhanda18_internship-ai-chatbot-activity-7350965078688493572-LV8P' }],
  },
  {
    title: 'Netflix catalogue analysis',
    summary: 'SQL analysis of catalogue quality, growth, regional spread and content formats on Databricks.',
    stack: ['SQL', 'Databricks'],
    links: [{ label: 'Code', href: gh('Netflix-Movies-TV-Shows-Analysis-Using-SQL') }],
  },
];

export const publication = {
  title: 'Diffusion Models for Medical Image Translation: A Comprehensive Clustered Review',
  venue: 'IEEE ICISESSC 2026',
  date: 'June 2026',
  authorship: 'First author of three',
  summary:
    'Groups the literature into six clusters and compares their ideas, strengths and limits. Diffusion-based models outperform GAN-era methods on efficiency and on preserving anatomical structure, especially with unpaired or small datasets.',
  href: 'https://ieeexplore.ieee.org/document/11542814',
};

export const education = [
  { degree: 'B.Tech., Computer Science and Engineering', school: 'Amity University, Noida', dates: '2022 – 2026' },
  { degree: 'B.S., Data Science and Applications', school: 'Indian Institute of Technology Madras', dates: '2023 – 2026' },
];

export const certifications: { name: string; issuer: string; href?: string }[] = [
  { name: 'Generative AI Engineer Associate', issuer: 'Databricks' },
  { name: 'Fundamentals of Deep Learning', issuer: 'NVIDIA', href: 'https://drive.google.com/file/d/173b9zcNuQWPRrYxrtgtG21Yto7IAfyfg/view?usp=drive_link' },
  { name: 'Inspect Rich Documents with Gemini Multimodality and Multimodal RAG', issuer: 'Google Cloud Skills Boost' },
  { name: 'Foundation in Programming and Data Science', issuer: 'IIT Madras', href: 'https://drive.google.com/file/d/1dKv_JA_tuLuN2zsrehyV7OQbqu-19OyS/view?usp=sharing' },
  { name: 'Python for Data Science', issuer: 'NPTEL', href: 'https://drive.google.com/file/d/1zz4b-fAR6YJ_Tf3uuM_vjjFSEQ1CKJ8Q/view?usp=drive_link' },
  { name: 'Cloud Computing', issuer: 'NPTEL', href: 'https://drive.google.com/file/d/1VVciFi4sF4Zv3rQ10RNpgGNJZObHhGjV/view?usp=drive_link' },
  { name: 'Python (Basic)', issuer: 'HackerRank', href: 'https://drive.google.com/file/d/15qTE2jOisCCupeLjTmo5_mIsrTTqmrI-/view?usp=drive_link' },
];

export const skills: { group: string; items: string }[] = [
  { group: 'LLMs', items: 'Post-training (SFT, RLHF), evaluation and rubric design, prompt engineering, RAG, AI agents, LangChain, Hugging Face, Pinecone' },
  { group: 'Machine learning', items: 'PyTorch, TensorFlow, Keras, scikit-learn, LightGBM, XGBoost, NLP, deep learning, feature engineering' },
  { group: 'Engineering', items: 'Python, SQL, C++, Java, Flask, FastAPI (basics), REST APIs, pytest, Git, Linux' },
  { group: 'Cloud and data', items: 'AWS (EC2, S3, ECS), Docker, CI/CD, MLflow, Kubernetes, GCP, Databricks, PostgreSQL, MySQL, MongoDB' },
];
