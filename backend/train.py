from preprocess import load_and_preprocess
from model import build_model
from sklearn.utils import class_weight
import numpy as np
from tensorflow.keras.callbacks import EarlyStopping, ModelCheckpoint
import matplotlib.pyplot as plt
from sklearn.model_selection import train_test_split

DATA_PATH = "data/raw/exoTrain.csv"

# =========================
# LOAD DATA
# =========================
print("📂 Loading data...")
X, y = load_and_preprocess(DATA_PATH)

print("✅ Data shape:", X.shape)
print("✅ Labels shape:", y.shape)

# =========================
# BUILD MODEL
# =========================
model = build_model((X.shape[1], 1))

model.compile(
    optimizer='adam',
    loss='binary_crossentropy',
    metrics=['accuracy']
)

# =========================
# CLASS WEIGHTS
# =========================
class_weights = class_weight.compute_class_weight(
    class_weight='balanced',
    classes=np.unique(y),
    y=y
)

class_weights = dict(enumerate(class_weights))
print("⚖️ Class Weights:", class_weights)

# =========================
# CALLBACKS
# =========================
early_stop = EarlyStopping(
    monitor='val_loss',
    patience=3,
    restore_best_weights=True
)

checkpoint = ModelCheckpoint(
    "cnn_lstm_model.h5",
    monitor='val_loss',
    save_best_only=True
)

# =========================
# TRAIN
# =========================

X_train, X_val, y_train, y_val = train_test_split(
    X, y,
    test_size=0.2,
    stratify=y,   # 🔥 CRITICAL FIX
    random_state=42
)
history = model.fit(
    X_train,
    y_train,
    validation_data=(X_val, y_val),
    epochs=20,
    batch_size=32,
    class_weight=class_weights,
    callbacks=[early_stop, checkpoint],
    verbose=1
)


# =========================
# SAVE MODEL
# =========================
model.save("cnn_lstm_model.keras")

print("🎉 Training complete!")

# =========================
# PLOTS
# =========================

# Loss
plt.figure()
plt.plot(history.history['loss'], label='Training Loss')
plt.plot(history.history['val_loss'], label='Validation Loss')
plt.legend()
plt.title('Loss Curve')
plt.xlabel('Epochs')
plt.ylabel('Loss')
plt.savefig("loss_curve.png", dpi=300)
plt.show()

# Accuracy
plt.figure()
plt.plot(history.history['accuracy'], label='Training Accuracy')
plt.plot(history.history['val_accuracy'], label='Validation Accuracy')
plt.legend()
plt.title('Accuracy Curve')
plt.xlabel('Epochs')
plt.ylabel('Accuracy')
plt.savefig("accuracy_curve.png", dpi=300)
plt.show()