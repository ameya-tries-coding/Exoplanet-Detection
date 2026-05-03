# 🪐 Exoplanet Detection App (ExoLight)

An AI-powered web application that analyzes light curve data to detect the presence of exoplanets. The platform features a React-based frontend with interactive 3D visualizations and a high-performance FastAPI backend running a Deep Learning model (CNN-LSTM).

## 🚀 Features
- **AI Prediction:** Upload light curve CSV data and instantly predict the probability of an exoplanet being present.
- **Deep Learning Model:** Uses a custom pre-trained CNN-LSTM model built with TensorFlow for accurate time-series classification.
- **Interactive UI:** A modern, responsive React frontend utilizing Vite and Tailwind CSS.
- **3D Visualizations:** Immersive space-themed design featuring 3D model rendering.
- **Collaborative Development:** Built with multiple contributors using GitHub workflows.

## 🛠️ Tech Stack
- **Frontend:** React 18, Vite, TailwindCSS, Recharts
- **Backend:** FastAPI, Python, Uvicorn
- **Machine Learning:** TensorFlow/Keras, Pandas, NumPy

---

## ⚙️ Prerequisites
Before running the application locally, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v16+ recommended)
- [Python](https://www.python.org/) (v3.8+ recommended)

---

## 🏃‍♂️ How to Run Locally

### 1. Start the Backend (FastAPI)
The backend serves the AI model and processes prediction requests.

```bash
# Navigate to the backend directory
cd backend

# Create a virtual environment (optional but highly recommended)
python -m venv venv

# Activate the virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install the required Python packages
pip install -r requirements.txt

# Start the FastAPI development server
uvicorn app:app --reload
```
*The backend API will now be running at `http://localhost:8000`.*

### 2. Start the Frontend (React + Vite)
The frontend provides the user interface and communicates with the FastAPI backend.

```bash
# Open a NEW terminal window and navigate to the frontend directory
cd frontend

# Install Node.js dependencies
npm install

# Start the Vite development server
npm run dev
```
*The frontend will now be accessible at `http://localhost:5173`. Open this URL in your browser.*

---

## ⚠️ Important Setup Details (Action Required)
To keep this repository lightweight and within GitHub's 100 MB file size limits, two very large files were intentionally excluded from this repository. 

**If you are cloning this repository, you need to add the following files to make everything work fully:**

### 1. The 3D Earth Model (`earth.glb`)
- **Path where it belongs:** `frontend/public/models/earth.glb`
- **Context:** The original high-resolution 3D asset is ~143 MB, exceeding GitHub's file limit.
- **What you need to do:** 
  You need to provide a 3D Earth model for the UI to render correctly. You can download a free, smaller (under 100 MB) Earth `.glb` model from sites like Sketchfab. Rename the downloaded file to `earth.glb` and place it in the `frontend/public/models/` folder. 

### 2. The Training Dataset (`exoTrain.csv`) - *Optional*
- **Path where it belongs:** `backend/data/raw/exoTrain.csv`
- **Context:** The raw Kepler training dataset is ~250 MB.
- **What you need to do:** 
  You **do not** need this file to simply run the app (the pre-trained `cnn_lstm_model.h5` is already included). However, if you plan to retrain or experiment with the model's code, you must download the [Kepler Exoplanet Search dataset from Kaggle](https://www.kaggle.com/datasets/keplersmachines/kepler-labelled-time-series-data) and place `exoTrain.csv` in the `backend/data/raw/` directory.

---
*Created with ❤️ for Space & AI Enthusiasts*
