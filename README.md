<!-- Profile README for github.com/Tiburon-0 (repo Tiburon-0/Tiburon-0).
     Banner and cards are generated from the landing site's assets/profile.js:  node scripts/make-cards.mjs -->

<a href="https://tiburon-0.github.io"><img src="assets/banner.svg" width="100%" alt="Terry Lee Harris III: I build machine learning models that catch fraud and rank risk" /></a>

<p align="center">
  <a href="https://tiburon-0.github.io"><img src="https://img.shields.io/badge/Portfolio-5cffb5?style=for-the-badge&logoColor=04110d" alt="Portfolio" /></a>
  <a href="https://tiburon-0.github.io/resume.html"><img src="https://img.shields.io/badge/Résumé-7fe0b8?style=for-the-badge" alt="Résumé" /></a>
  <a href="https://tiburon-0.github.io/#ask"><img src="https://img.shields.io/badge/Ask_my_résumé-AI_chat-5cffb5?style=for-the-badge&labelColor=04110d" alt="Ask my résumé: AI chat" /></a>
  <a href="https://www.linkedin.com/in/terry-h-4521b4168/"><img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" /></a>
</p>

<h3 align="center">About me</h3>

- **USAF Veteran**
- **Former Intelligence Specialist** and **Investigative Analyst**
- **M.S. in Applied Data Science & AI** - **University of Denver '27**
- **Graduate Researcher**
- **Data Science** | **ML** | **LLMs**

<h3 align="center">Machine learning work</h3>

<p align="center">
  <a href="https://github.com/Tiburon-0/Bank-Account-Fraud-Signal-Analysis"><img src="assets/cards/fraud.svg" width="49%" alt="Bank Account Fraud Signals: 0.894 test ROC-AUC" /></a>
  <a href="https://github.com/Tiburon-0/Interprete"><img src="assets/cards/interprete.svg" width="49%" alt="Interprete: 75.6 BLEU" /></a>
  <a href="https://github.com/Tiburon-0/dl-projects"><img src="assets/cards/dl.svg" width="49%" alt="From One Neuron to YOLO: 29 of 30" /></a>
  <a href="https://github.com/Tiburon-0/Sentiment-Analysis-Model"><img src="assets/cards/sentiment.svg" width="49%" alt="Sentiment: Model to API to Monitoring" /></a>
  <a href="https://github.com/Tiburon-0/content-based-book-recommender"><img src="assets/cards/books.svg" width="49%" alt="Content-Based Book Recommender on AWS" /></a>
  <a href="https://github.com/Tiburon-0/ml-projects"><img src="assets/cards/classic.svg" width="49%" alt="Classical ML Pipelines" /></a>
</p>

<h3 align="center">Engineering Workflow</h3>

<div align="center">

| Step | What I do | Where I did it |
| --- | --- | --- |
| **Frame** | Turn the question into a target and a cost of being wrong | Fraud: flag the top 1% for analyst review, so precision at that cut is what matters |
| **Explore** | Find leakage, imbalance and broken values before modeling | Fraud: 89:1 imbalance, sentinel-coded missing values; bike share: leakage analysis |
| **Engineer** | Keep the signal that cleaning would throw away | Fraud: missingness indicators built before imputation |
| **Validate** | Split so the test set stays honest | Interprete: grouped split kept 5,904 test pairs out of training; fraud: 0.8957 CV vs 0.8938 test ROC-AUC |
| **Tune** | Search, compare and pick a champion on held-out data | GridSearchCV across four model families; tuned XGBoost, SVC and random forest champions |
| **Ship** | Serve it, then watch it in production | FastAPI + Docker, EC2 + DynamoDB, data-drift and live-accuracy monitoring |

</div>

<h3 align="center">Where I'm growing: language models</h3>

<p align="center">
  <a href="https://github.com/Tiburon-0/diritti"><img src="assets/cards/diritti.svg" width="49%" alt="Diritti: bilingual RAG assistant" /></a>
  <a href="https://tiburon-0.github.io/#ai"><img src="assets/cards/lora.svg" width="49%" alt="ELECTRA + LoRA on Banking77: 0.828 test F1" /></a>
</p>

- **Retrieve:** Diritti answers only from retrieved legal text, runs a safety check before retrieval, and cites the article it used.
- **Adapt:** LoRA fine-tuning that trains under 1% of a model's weights, with every run tracked in Weights & Biases.
- **Compare and audit:** a 3.4B small language model against statistical classifiers, and an LLM data-cleaning pass against a programmatic audit.
- **Ship:** Anthropic certified in the Claude API and Model Context Protocol; if you have any questions regarding my experience, explore the chatbot on my portfolio

<h3 align="center">Experience</h3>

<div align="center">

| Role | Where | When |
| --- | --- | --- |
| Graduate Researcher | Purdue University (Safe Cyber Range for Space Delta 6) | Summer 2026 – present |
| Investigative Analyst / Adjudicator | Department of Homeland Security | Jun 2023 – Aug 2025 |
| Intelligence Analyst | 4th Judicial District Attorney | Jun 2022 – May 2023 |
| Security Forces Airman | U.S. Air Force | Sep 2016 – Mar 2019 |

**[Read the full résumé →](https://tiburon-0.github.io/resume.html)**

</div>

<h3 align="center">Activity</h3>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Tiburon-0/Tiburon-0/output/github-snake-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/Tiburon-0/Tiburon-0/output/github-snake.svg" />
    <img width="100%" alt="Animated contribution graph" src="https://raw.githubusercontent.com/Tiburon-0/Tiburon-0/output/github-snake.svg" />
  </picture>
</p>

<p align="center">
  <img height="165" src="https://raw.githubusercontent.com/Tiburon-0/Tiburon-0/output/stats.svg" alt="GitHub activity over the last 12 months" />
  <img height="165" src="https://streak-stats.demolab.com?user=Tiburon-0&hide_border=true&border_radius=16&background=04110D&ring=5CFFB5&fire=5CFFB5&currStreakNum=EAF7F1&sideNums=EAF7F1&currStreakLabel=7FE0B8&sideLabels=9DBFB1&dates=9DBFB1&stroke=17392D" alt="Contribution streak" />
</p>

<h3 align="center">Tech stack</h3>

<p align="center">
  <img src="https://skillicons.dev/icons?i=python,pytorch,tensorflow,sklearn,fastapi,docker,aws,sqlite,git,linux,vscode&perline=11" alt="Tech stack" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/XGBoost-337AB7?style=flat-square" alt="XGBoost" />
  <img src="https://img.shields.io/badge/Hugging%20Face-FFD21E?style=flat-square&logo=huggingface&logoColor=black" alt="Hugging Face" />
  <img src="https://img.shields.io/badge/Streamlit-FF4B4B?style=flat-square&logo=streamlit&logoColor=white" alt="Streamlit" />
  <img src="https://img.shields.io/badge/Chroma-RAG-5A45FF?style=flat-square" alt="Chroma" />
  <img src="https://img.shields.io/badge/Plotly-3F4F75?style=flat-square&logo=plotly&logoColor=white" alt="Plotly" />
  <img src="https://img.shields.io/badge/DynamoDB-4053D6?style=flat-square&logo=amazondynamodb&logoColor=white" alt="DynamoDB" />
  <img src="https://img.shields.io/badge/Jupyter-F37626?style=flat-square&logo=jupyter&logoColor=white" alt="Jupyter" />
</p>

<div align="center">
<details>
<summary><b>Graduate coursework (University of Denver)</b></summary>
<br>

| Area | Courses |
| --- | --- |
| AI & ML | Machine Learning · Deep Learning · Large Language Models · MLOps |
| Data | Advanced Statistics · Data Visualization · Database Organization & Management · Essential Math |
| Engineering | Python Software Development · Algorithms |

</details>
</div>

<!-- Private view counter: a 1px image. Check the count at https://komarev.com/ghpvc/?username=Tiburon-0 (each check adds one). -->
<img src="https://komarev.com/ghpvc/?username=Tiburon-0" width="1" height="1" alt="" />
