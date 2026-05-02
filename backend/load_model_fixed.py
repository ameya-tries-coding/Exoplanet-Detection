from model import build_model
from tensorflow.keras.models import load_model

def load_clean_model(model_path, input_shape):
    """
    Load model safely by rebuilding architecture and loading weights only
    """

    # 🔥 Rebuild architecture
    model = build_model(input_shape)

    # 🔥 Load weights ONLY (avoids config issues)
    model.load_weights(model_path)

    return model