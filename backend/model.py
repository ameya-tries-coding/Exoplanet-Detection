from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import Conv1D, MaxPooling1D, LSTM, Dense, Dropout, Input

def build_model(input_shape):
    model = Sequential()

    model.add(Input(shape=input_shape))

    model.add(Conv1D(32, 5, activation='relu'))
    model.add(Conv1D(64, 5, activation='relu'))
    model.add(MaxPooling1D(2))

    model.add(LSTM(64, return_sequences=True))
    model.add(LSTM(128))

    # 🔥 IMPORTANT CHANGE (must match Colab)
    model.add(Dense(64, activation='relu'))  # ← was 32 before
    model.add(Dropout(0.5))

    model.add(Dense(1, activation='sigmoid'))

    return model