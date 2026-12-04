# Hi, I'm Terry 🚀

**ML / NLP engineer** and M.S. candidate in Applied Data Science & AI at the University of Denver ('27).
I build machine learning systems end to end: training models from scratch, serving them behind APIs, and monitoring them after deployment.

[LinkedIn](https://www.linkedin.com/in/terry-h-4521b4168/)

---

## Featured projects

### 🇮🇹 [Interprete](https://github.com/Tiburon-0/Interprete): Italian → English neural machine translation

A Transformer encoder-decoder built from scratch in Keras and trained on 403k Tatoeba sentence pairs with a leakage-safe split, then benchmarked against the pretrained MarianMT model (`opus-mt-it-en`).

| Model (5,000 held-out sentences) | BLEU           | chrF           |
| -------------------------------- | -------------- | -------------- |
| My from-scratch Transformer      | **75.6** | **83.8** |
| MarianMT (pretrained)            | 73.1           | 83.1           |

`TensorFlow/Keras` `PyTorch` `Hugging Face` `sacreBLEU`

### 💬 [Sentiment-Analysis-Model](https://github.com/Tiburon-0/Sentiment-Analysis-Model): one model through the ML lifecycle

A movie-review sentiment classifier taken from interactive app, to REST API, to a two-container system that tracks data drift, target drift and live accuracy.

`scikit-learn` `FastAPI` `Streamlit` `Docker`

### 📚 [content-based-book-recommender](https://github.com/Tiburon-0/content-based-book-recommender): recommender with a full MLOps pipeline

Experiment tracking with W&B, a FastAPI backend, DynamoDB persistence, a Streamlit frontend, CI with GitHub Actions, and deployment to AWS EC2.

`FastAPI` `Streamlit` `Docker` `AWS EC2` `DynamoDB` `W&B`

### 🏦 [Bank-Account-Fraud-Detection](https://github.com/Tiburon-0/Bank-Account-Fraud-Detection): imbalanced classification

Logistic regression, decision tree, random forest and XGBoost compared on fraudulent account applications, with an interactive Dash dashboard for signal analysis.

`scikit-learn` `XGBoost` `Dash` `Plotly`

### 🧠 [dl-projects](https://github.com/Tiburon-0/dl-projects): deep learning fundamentals

A neural network from scratch in NumPy, MNIST and IMDB classifiers with regularization tuning, and YOLO11 object detection.

`NumPy` `TensorFlow/Keras` `PyTorch` `YOLO11`

---

## Tech stack

**ML / DL:** PyTorch · TensorFlow/Keras · Hugging Face Transformers · scikit-learn · XGBoost · pandas · NumPy
**Serving and MLOps:** FastAPI · Streamlit · Dash · Docker · GitHub Actions · Weights & Biases
**Cloud and data:** AWS (EC2, DynamoDB) · MySQL · SQL
