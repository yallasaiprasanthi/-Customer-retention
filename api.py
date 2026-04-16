from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import pickle
import numpy as np
import pandas as pd

app = FastAPI()

# -----------------------------
# ENABLE CORS
# -----------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -----------------------------
# LOAD MODEL
# -----------------------------
with open("model.pkl", "rb") as f:
    model = pickle.load(f)

# load dataset for stats
df = pd.read_csv("final_dataset.csv")

# -----------------------------
# ACTION LOGIC
# -----------------------------
def suggest_action(data):
    if data["payment_failures"] > 3:
        return "Fix payment gateway"
    elif data["cart_abandonment"] > 0.7:
        return "Offer discount"
    elif data["search_failure_rate"] > 0.6:
        return "Improve search"
    elif data["affordability_issue"] == 1:
        return "Provide EMI options"
    else:
        return "General engagement"

# -----------------------------
# FEATURE BUILDER
# -----------------------------
def build_features(data):
    return np.array([[
        10,                              # total_events
        5,                               # search_count
        data["search_failure_rate"],
        0.5,                             # search_ctr
        data["cart_abandonment"],
        data["payment_failures"],
        1,                               # error_count
        2.0,                             # avg_load_time
        20000,                           # avg_cart_value
        data["affordability_issue"],
        0,                               # switching_risk
        0                                # low_engagement
    ]])

# -----------------------------
# HEALTH CHECK
# -----------------------------
@app.get("/health")
def health():
    return {"status": "API is running"}

# -----------------------------
# SINGLE PREDICTION
# -----------------------------
@app.post("/predict")
def predict(data: dict):

    input_data = build_features(data)
    prediction = model.predict(input_data)[0]

    # 🔥 Confidence score
    probability = model.predict_proba(input_data)[0][1]

    return {
        "churn": int(prediction),
        "action": suggest_action(data),
        "confidence": round(float(probability), 2)
    }

# -----------------------------
# BULK PREDICTION
# -----------------------------
@app.post("/predict-bulk")
def predict_bulk(data: list):

    results = []

    for user in data:
        input_data = build_features(user)
        prediction = model.predict(input_data)[0]
        probability = model.predict_proba(input_data)[0][1]

        results.append({
            "churn": int(prediction),
            "action": suggest_action(user),
            "confidence": round(float(probability), 2)
        })

    return {"results": results}

# -----------------------------
# STATS API
# -----------------------------
@app.get("/stats")
def get_stats():

    total_users = len(df)
    churn_users = df["churn_label"].sum()

    return {
        "total_users": int(total_users),
        "high_risk_users": int(churn_users),
        "top_issue": "Payment Failures"
    }

# -----------------------------
# FEATURES INFO
# -----------------------------
@app.get("/features")
def features():
    return {
        "features": [
            "payment_failures",
            "cart_abandonment",
            "search_failure_rate",
            "affordability_issue"
        ]
    }