from fastapi import FastAPI, Request
from pydantic import BaseModel, Field
import joblib
import numpy as np

app = FastAPI()

# Load scaler & model at startup
scaler = joblib.load("scaler_trajectories.pkl")
kmeans = joblib.load("kmeans_trajectories.pkl")

class TrajectoryInput(BaseModel):
    SlopeTotalDistance: float = Field(..., alias="slopeTotalDistance")
    SlopeMaxSpeed:       float = Field(..., alias="slopeMaxSpeed")
    SlopeVo2Max:         float = Field(..., alias="slopeVo2Max")

@app.post("/predict-trajectory-cluster")
async def predict_trajectory_cluster(request: Request):
    body_json = await request.json()
    print(">>> Received JSON:", body_json)
    input_data = TrajectoryInput(**body_json)
    raw = np.array([[input_data.SlopeTotalDistance,
                     input_data.SlopeMaxSpeed,
                     input_data.SlopeVo2Max]], dtype=np.float32)
    scaled = scaler.transform(raw)
    cluster_id = int(kmeans.predict(scaled)[0])
    return {"clusterId": cluster_id}
