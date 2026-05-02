import pandas as pd
import numpy as np

# -------------------------------
# 🔹 TRAINING PREPROCESSING
# -------------------------------
def load_and_preprocess(path):
    """
    Loads and preprocesses dataset for training
    Returns:
        X -> shape (samples, timesteps, 1)
        y -> binary labels (0 or 1)
    """

    df = pd.read_csv(path)

    # Extract labels
    if "LABEL" not in df.columns:
        raise ValueError("Dataset must contain 'LABEL' column")

    y = df["LABEL"].values

    # Convert labels: 1 -> 0 (no planet), 2 -> 1 (planet)
    y = (y - 1)

    # Drop label column
    X = df.drop(columns=["LABEL"])

    # 🔥 Normalize EACH sample (row-wise)
    X = X.sub(X.mean(axis=1), axis=0)
    X = X.div(X.std(axis=1), axis=0)

    # Handle any NaNs (important!)
    X = X.fillna(0)

    # Convert to numpy
    X = X.values

    # Reshape for CNN + LSTM
    X = np.expand_dims(X, axis=2)

    return X, y


# -------------------------------
# 🔹 INFERENCE PREPROCESSING
# -------------------------------
def preprocess_csv(file):
    """
    Preprocess uploaded CSV for prediction (NO LABEL required)
    """

    df = pd.read_csv(file)

    # Drop LABEL if present (for safety)
    if "LABEL" in df.columns:
        df = df.drop(columns=["LABEL"])

    # Normalize row-wise (same as training!)
    df = df.sub(df.mean(axis=1), axis=0)
    df = df.div(df.std(axis=1), axis=0)

    # Handle NaNs
    df = df.fillna(0)

    data = df.values

    # Reshape
    data = np.expand_dims(data, axis=2)

    return data