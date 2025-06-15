import numpy as np
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from sklearn.cluster import KMeans
from sklearn.decomposition import PCA
from sklearn.preprocessing import StandardScaler
from typing import List, Dict
import uvicorn

class TrajectoryRequest(BaseModel):
    player_data: Dict[str, List[float]]
    nClusters: int

class PlayerPoint(BaseModel):
    PlayerUid: str
    ClusterId: int
    X_Component: float
    Y_Component: float

class TrajectoryResponse(BaseModel):
    PlayerPoints: List[PlayerPoint]
    Centroids: List[List[float]]


app = FastAPI()

def create_clustering_model(player_data: Dict[str, List[float]], n_clusters: int):
    """
    Performs PCA and K-Means clustering on high-dimensional data.
    This version is for an API and returns a structured object, not raw JSON.
    """
    player_names = list(player_data.keys())
    
    raw_values = [np.array(v) for v in player_data.values()]
    
    max_len = 30
    padded_X = []
    for arr in raw_values:
        if arr.size == 0:
            padded_X.append(np.zeros(max_len))
            continue

        mean_val = np.mean(arr)
        pad_width = max_len - len(arr)
        if pad_width > 0:
            padded_arr = np.pad(arr, (0, pad_width), 'constant', constant_values=mean_val)
        else:
            padded_arr = arr[:max_len]
        padded_X.append(padded_arr)

    X = np.array(padded_X)

    if X.shape[0] < n_clusters:
        raise ValueError(f"Number of players ({X.shape[0]}) cannot be less than the number of clusters ({n_clusters}).")

    scaler = StandardScaler()
    X_scaled = scaler.fit_transform(X)

    pca = PCA(n_components=2, random_state=42)
    X_pca = pca.fit_transform(X_scaled)

    kmeans = KMeans(n_clusters=n_clusters, random_state=42, n_init="auto")
    kmeans.fit(X_pca)

    labels = kmeans.labels_
    centroids_pca = kmeans.cluster_centers_

    output_points = []
    for i, name in enumerate(player_names):
        output_points.append(PlayerPoint(
            PlayerUid=name,
            ClusterId=int(labels[i]),
            X_Component=X_pca[i, 0],
            Y_Component=X_pca[i, 1]
        ))

    return TrajectoryResponse(
        PlayerPoints=output_points,
        Centroids=centroids_pca.tolist()
    )

@app.post("/predict-trajectory-cluster", response_model=TrajectoryResponse)
def predict_trajectory_cluster(request_data: TrajectoryRequest):
    """
    API endpoint to receive player trajectory data and return clusters.
    - **player_data**: A dictionary where keys are player UIDs and values are lists of their performance metrics over 30 sessions.
    - **nClusters**: The desired number of clusters.
    """
    try:
        result = create_clustering_model(request_data.player_data, request_data.nClusters)
        return result
    except ValueError as ve:
        raise HTTPException(status_code=400, detail=str(ve))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"An internal error occurred: {str(e)}")

if __name__ == '__main__':
    uvicorn.run("cluster_service:app", host="0.0.0.0", port=5000, reload=True)
