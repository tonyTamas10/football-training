import pandas as pd
import numpy as np
from sklearn.preprocessing import MinMaxScaler
from sklearn.cluster import KMeans
import joblib

# 1. Load the CSV
df = pd.read_csv("player_trajectories.csv")

# 2. Extract slope columns
feature_cols = ["SlopeTotalDistance", "SlopeMaxSpeed", "SlopeVo2Max"]
X = df[feature_cols].values.astype(np.float32)

# 3. Scale to [0,1]
scaler = MinMaxScaler()
X_scaled = scaler.fit_transform(X)

# 4. Fit KMeans with K=3
kmeans = KMeans(n_clusters=3, random_state=42)
kmeans.fit(X_scaled)

# 5. Save scaler and model
joblib.dump(scaler, "scaler_trajectories.pkl")
joblib.dump(kmeans, "kmeans_trajectories.pkl")
