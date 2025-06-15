# app.py
from fastapi import FastAPI, Request
from pydantic import BaseModel, Field
import numpy as np
from sklearn.discriminant_analysis import StandardScaler
from sklearn.preprocessing import MinMaxScaler
from sklearn.cluster import KMeans

app = FastAPI()

class MetricReq(BaseModel):
    # Accept either "Values" or "values"
    Values: list[float] = Field(..., alias="values")
    # Accept either "NClusters" or "nClusters"
    NClusters: int      = Field(3,       alias="nClusters")

    class Config:
        # allow both alias (camelCase) and field name (PascalCase)
        allow_population_by_field_name = True

class MetricRes(BaseModel):
    Labels:    list[int]
    Centroids: list[float]

@app.post("/predict-metric-cluster", response_model=MetricRes)
async def predict_metric_cluster(req: MetricReq):
    # Debug: print exactly what we received
    print(">>> Received:", req.dict(by_alias=True))

    arr = np.array(req.Values, dtype=float).reshape(-1, 1)

    scaler = StandardScaler()
    Xs     = scaler.fit_transform(arr)

    kmeans = KMeans(n_clusters=req.NClusters, random_state=42).fit(Xs)

    labels    = kmeans.labels_.tolist()
    cents     = scaler.inverse_transform(kmeans.cluster_centers_).flatten().tolist()
    print(">>> Centroids:", cents)
    
    return MetricRes(Labels=labels, Centroids=cents)
