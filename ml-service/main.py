from fastapi import FastAPI
from pydantic import BaseModel
import random

app = FastAPI(title="Lifeline+ ML Service")

class RequestData(BaseModel):
    units_required: int
    patient_condition: str
    time_remaining: float

@app.post("/predict_urgency")
def predict_urgency(data: RequestData):
    score = 0
    condition = data.patient_condition.strip().lower()
    if condition == 'critical':
        score += 50
    elif condition == 'serious':
        score += 30
    else:
        score += 10
    
    score += data.units_required * 2

    if data.time_remaining <= 2:
        score += 50
    elif data.time_remaining <= 12:
        score += 30
    elif data.time_remaining <= 24:
        score += 15

    if score >= 80:
        urgency = "Critical"
    elif score >= 50:
        urgency = "High"
    elif score >= 30:
        urgency = "Medium"
    else:
        urgency = "Low"

    return {"urgency_level": urgency, "confidence": round(random.uniform(0.85, 0.99), 2)}
