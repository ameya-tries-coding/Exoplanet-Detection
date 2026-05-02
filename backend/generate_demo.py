import pandas as pd
import numpy as np

df = pd.read_csv("data/raw/exoTrain.csv")

planet_rows = df[df.iloc[:, 0] == 1]

best_row = None
best_score = -1

for _, row in planet_rows.iterrows():
    values = row.iloc[1:].values.astype(float)

    # normalize
    values = (values - np.mean(values)) / np.std(values)

    # detect smooth dips
    dips = values < -1.5

    # count consecutive dips (this is key)
    max_streak = 0
    current = 0

    for d in dips:
        if d:
            current += 1
            max_streak = max(max_streak, current)
        else:
            current = 0

    # prioritize long smooth dips
    if max_streak > best_score:
        best_score = max_streak
        best_row = row

best_row.to_frame().T.to_csv("demo_true_planet.csv", index=False)

print("✅ TRUE transit sample created")