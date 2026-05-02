from preprocess import load_and_preprocess
from sklearn.metrics import (
    classification_report,
    confusion_matrix,
    accuracy_score,
    roc_curve,
    auc,
    precision_recall_curve
)
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
from sklearn.manifold import TSNE
import tensorflow as tf

# =========================
# CONFIG
# =========================
TEST_PATH = "data/raw/exoTest.csv"
MODEL_PATH = "cnn_lstm_model.h5"

# =========================
# LOAD DATA
# =========================
print("📂 Loading test data...")
X_test, y_test = load_and_preprocess(TEST_PATH)

print("✅ X_test shape:", X_test.shape)
print("✅ y_test shape:", y_test.shape)

# =========================
# LOAD MODEL
# =========================
from load_model_fixed import load_clean_model

print("🤖 Loading model...")
model = load_clean_model(MODEL_PATH, (X_test.shape[1], 1))

# =========================
# PREDICTIONS
# =========================
print("🔮 Running predictions...")
pred_probs = model.predict(X_test)

# 🔥 IMPORTANT FIX
pred_probs = pred_probs.flatten()

THRESHOLD = 0.45
preds = (pred_probs > THRESHOLD).astype(int)

# =========================
# METRICS
# =========================
print("\n📊 Evaluation Results:\n")

print("Accuracy:", accuracy_score(y_test, preds))

print("\nClassification Report:")
print(classification_report(y_test, preds, target_names=["No Planet", "Planet"]))

# =========================
# CONFUSION MATRIX
# =========================
cm = confusion_matrix(y_test, preds)

plt.figure(figsize=(6,5))
sns.heatmap(cm, annot=True, fmt='d', cmap='Blues',
            xticklabels=['No Planet', 'Planet'],
            yticklabels=['No Planet', 'Planet'])
plt.title('Confusion Matrix')
plt.xlabel('Predicted')
plt.ylabel('Actual')
plt.tight_layout()
plt.savefig("confusion_matrix.png", dpi=300)
plt.show()

# =========================
# ROC CURVE
# =========================
print("📈 Generating ROC Curve...")

fpr, tpr, _ = roc_curve(y_test, pred_probs)
roc_auc = auc(fpr, tpr)

plt.figure(figsize=(6,5))
plt.plot(fpr, tpr, label=f'AUC = {roc_auc:.3f}')
plt.plot([0,1], [0,1], linestyle='--')
plt.title('ROC Curve')
plt.xlabel('False Positive Rate')
plt.ylabel('True Positive Rate')
plt.legend()
plt.tight_layout()
plt.savefig("roc_curve.png", dpi=300)
plt.show()

# =========================
# PRECISION-RECALL CURVE
# =========================
print("📉 Generating Precision-Recall Curve...")

precision, recall, _ = precision_recall_curve(y_test, pred_probs)

plt.figure(figsize=(6,5))
plt.plot(recall, precision)
plt.title('Precision-Recall Curve')
plt.xlabel('Recall')
plt.ylabel('Precision')
plt.tight_layout()
plt.savefig("pr_curve.png", dpi=300)
plt.show()

# =========================
# t-SNE VISUALIZATION
# =========================
print("🧬 Running t-SNE...")

feature_model = tf.keras.Model(
    inputs=model.input,
    outputs=model.layers[-2].output
)

features = feature_model.predict(X_test)

tsne = TSNE(n_components=2, random_state=42)
tsne_results = tsne.fit_transform(features)

plt.figure(figsize=(6,5))
plt.scatter(tsne_results[:,0], tsne_results[:,1], c=y_test, cmap='viridis')
plt.colorbar(label='Class')
plt.title('t-SNE Visualization')
plt.tight_layout()
plt.savefig("tsne_plot.png", dpi=300)
plt.show()

# =========================
# EXTRA INFO
# =========================
planet_count = np.sum(preds)
total = len(preds)

print(f"\n🌍 Predicted planets: {planet_count}/{total}")
print(f"📈 Detection rate: {(planet_count / total) * 100:.2f}%")