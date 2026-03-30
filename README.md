# Lifeline+ | Smart Blood Donation & Emergency Matching System

Lifeline+ is a full-stack, AI-powered web application built to connect blood donors with critical patients in real-time. It uses precise geolocation routing (Haversine Formula) and a Machine Learning service to assess the medical urgency of requests, completely eliminating wait times during emergencies.

## Tech Stack
- **Frontend**: React + Vite + Tailwind CSS (Responsive, Modern, Glassmorphic UI)
- **Backend**: Node.js + Express (JWT Auth, REST APIs)
- **Database**: MongoDB (Mongoose)
- **ML Service**: Python + FastAPI (Urgency Prediction Model)

---

## 🚀 Setup Instructions

### 1. Prerequisites
- Node.js (v18+)
- Python 3.9+
- MongoDB instance (Local or Atlas)

### 2. Backend Setup (Node.js/Express)
Open a terminal and run:
cd backend
npm install

**Configure Environment Variables**:
Create a `.env` file in the `backend` directory (optional: uses defaults otherwise):
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/lifelineplus
JWT_SECRET=supersecretjwtkey123
ML_SERVICE_URL=http://127.0.0.1:8000/predict_urgency

**Start the Server**:
npm run dev

### 3. ML Service Setup (FastAPI)
Open a new terminal and run:
cd ml-service
pip install -r requirements.txt
uvicorn main:app --reload --port 8000

*The ML service will be perfectly integrated with the express backend on port 8000.*

### 4. Frontend Setup (React/Vite)
Open a third terminal and run:
cd frontend
npm install
npm run dev

Open `http://localhost:5173` in your browser.

---

## 🧪 Sample Testing Flow

**1. Create a Donor:**
- Go to `http://localhost:5173/register`
- Register as "Donor" with Blood Group "O+". 
- **Important**: Click "Enable Location" before hitting Register.

**2. Create a Requestor:**
- Sign out and register a new account as "Requestor".
- Go to the Requestor Dashboard and request 2 units of "O+" blood for a "Critical" patient with 2 hours remaining.
- Click "Turn On Location" before hitting Submit Request.

**3. See the Magic:**
- The request goes to the Python ML Service layer via API, which classifies the request as "Critical" based on condition/time.
- It calculates distance using the Haversine formula and returns the Donor name and distance in km dynamically!
- If you log back into the "Donor" account, you will see the active request securely on your Dashboard with an Urgency Badge.

---

## 📡 API Endpoints Documentation

### Auth Service (`/api/auth`)
- **POST `/register`**: Registers a Donor or Requestor.
  Req: `{ username, password, role, bloodGroup, location: {lat, lng} }`
- **POST `/login`**: Authenticates user and returns JWT.

### Request Service (`/api/requests`)
- **POST `/`**: (Requestors) Submits blood request, evaluates ML urgency, returns matched donors within 50km.
  Req: `{ patientName, bloodGroup, unitsRequired, patientCondition, timeRemainingHours, location: {lat, lng} }`
- **GET `/nearby`**: (Donors) Retrieves nearby open requests specific to donor's blood type, sorted by Urgency Priority and Distance.

### ML Service (`FastAPI`)
- **POST `/predict_urgency`**: Evaluates priority score.
  Req: `{ units_required: int, patient_condition: str, time_remaining: float }`
  Res: `{ urgency_level: "Low|Medium|High|Critical", confidence: float }`
