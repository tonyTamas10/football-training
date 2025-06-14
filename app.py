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
    input_data = TrajectoryInput(**body_json)
    raw = np.array([[input_data.SlopeTotalDistance,
                     input_data.SlopeMaxSpeed,
                     input_data.SlopeVo2Max]], dtype=np.float32)
    scaled = scaler.transform(raw)
    cluster_id = int(kmeans.predict(scaled)[0])
    return {"clusterId": cluster_id}


scaler_role = joblib.load("scaler_role.pkl")
kmeans_role = joblib.load("kmeans_role.pkl")

class RoleInput(BaseModel):
    AvgMaxSpeed7:      float = Field(..., alias="avgMaxSpeed7")
    MaxMaxSpeed7:      float = Field(..., alias="maxMaxSpeed7")
    AvgTotalDistance7: float = Field(..., alias="avgTotalDistance7")
    AvgAverageSpeed7:  float = Field(..., alias="avgAverageSpeed7")
    AvgVo2Max7:        float = Field(..., alias="avgVo2Max7")
    AvgHR_Change7:     float = Field(..., alias="avgHR_Change7")
    AvgBodyTemp7:      float = Field(..., alias="avgBodyTemp7")
    SessionCount7:     float = Field(..., alias="sessionCount7")

@app.post("/predict-role-cluster")
def predict_role_cluster(input: RoleInput):
    raw = np.array([[ 
        input.AvgMaxSpeed7,
        input.MaxMaxSpeed7,
        input.AvgTotalDistance7,
        input.AvgAverageSpeed7,
        input.AvgVo2Max7,
        input.AvgHR_Change7,
        input.AvgBodyTemp7,
        input.SessionCount7
    ]], dtype=np.float32)
    scaled = scaler_role.transform(raw)
    cid = int(kmeans_role.predict(scaled)[0])
    name = ["Top Sprinter","Endurance Specialist","At-Risk/Injured"][cid]
    return {"clusterId": cid, "clusterName": name}