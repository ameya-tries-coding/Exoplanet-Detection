from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
import numpy as np
from preprocess import preprocess_csv

app = FastAPI()

# Allow frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 🔥 Load model safely
from load_model_fixed import load_clean_model
model = load_clean_model("cnn_lstm_model.h5", (3197, 1))


@app.get("/")
def home():
    return {"message": "Exoplanet Detection API Running 🚀"}


@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    data = preprocess_csv(file.file)

    prediction = model.predict(data)
    prob = float(np.mean(prediction))

    # 🔥 Threshold fix
    THRESHOLD = 0.45

    return {
        "probability": prob,
        "result": "Exoplanet Detected 🌍" if prob > THRESHOLD else "No Exoplanet ❌"
    }