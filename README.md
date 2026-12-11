# Endpoint Uptime & Incident Logger

A full-stack MERN (MongoDB, Express.js, React.js, Node.js) web application built for the **Frigga Cloud Labs** Software Developer Intern technical assessment. It enables engineering and DevOps teams to log service endpoints, track operational status (`Operational`, `Degraded`, `Down`), classify incident severity (`Low`, `Medium`, `High`, `Critical`), filter active incidents, and update or resolve records in real time.

---

## 1. Project Overview & Problem Statement

In cloud and DevOps workflows, teams need a lightweight, centralized log to track service health, degraded endpoints, and active incidents without heavy tooling overhead. This application solves that problem by providing a validated REST API backed by MongoDB Atlas and a responsive React dashboard for end-to-end incident lifecycle management.

---

## 2. Features & Functionality

- **Log Service Incidents (`POST /api/incidents`):** Create incident records with Service Name, Endpoint URL, Status, Severity, and Notes.
- **Client & Server Validation:** Enforces required fields, `http://` / `https://` URL formatting, and strict status/severity enums on both the frontend and Mongoose schema layers.
- **Real-Time Status Filtering:** Filter incidents dynamically across `All`, `Operational`, `Degraded`, and `Down` states.
- **One-Click Status Updates (`PUT /api/incidents/:id`):** Transition any service directly between `Operational`, `Degraded`, and `Down`.
- **Incident Removal (`DELETE /api/incidents/:id`):** Delete resolved or test entries with immediate UI synchronization.
- **Resilient UX & Error Handling:** Displays loading states, locks form controls during network requests to prevent duplicate submissions, surfaces structured backend error messages, and provides a retry view if the API is unreachable.

---

## 3. Technologies Used

- **Frontend:** React.js (Vite), JavaScript (ES6+), CSS3
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas, Mongoose ODM
- **Middleware & Tooling:** `cors`, `dotenv`, Vite Dev Proxy (`/api` → `http://localhost:5000`)
- **AI Development Assistant:** Code0 VS Code Extension (`frigga.code0`) connected via OpenRouter

---

## 4. Application Architecture

```text
frigga-cloud-mern-assessment/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB Atlas connection helper
│   ├── middleware/
│   │   └── errorHandler.js       # Centralized Express error handler (400/404/500)
│   ├── models/
│   │   └── Incident.js           # Mongoose schema with URL & enum validation
│   ├── routes/
│   │   └── incidentRoutes.js     # RESTful CRUD endpoints (/api/incidents)
│   ├── .env.example              # Environment variable template
│   ├── package.json
│   └── server.js                 # Express app entry point
├── frontend/
│   ├── src/
│   │   ├── App.jsx               # Main dashboard, filters, form, and API integration
│   │   ├── App.css
│   │   └── main.jsx
│   ├── vite.config.js            # Vite config with /api proxy to port 5000
│   └── package.json
├── screenshots/                  # Application UI screenshots
├── .gitignore
└── README.md
Request Flow:

React UI (:5173) → Vite Dev Proxy (/api) → Express Router (:5000) → Mongoose Model Validation → MongoDB Atlas

5. Setup & Installation Instructions
Prerequisites
Node.js (v18+ recommended) and npm

A MongoDB Atlas cluster URI or local MongoDB instance

Installation
Clone the repository:

Bash
git clone [https://github.com/2300030292/frigga-cloud-mern-assessment.git](https://github.com/2300030292/frigga-cloud-mern-assessment.git)
cd frigga-cloud-mern-assessment
Install backend dependencies & configure environment variables:

Bash
cd backend
npm install
cp .env.example .env
Update backend/.env with your MongoDB connection string:

Code snippet
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/frigga_incidents?retryWrites=true&w=majority
Install frontend dependencies:

Bash
cd ../frontend
npm install
6. Instructions to Run the Application
Start the Backend Server (from backend/):

Bash
node server.js
Expected output: Server running on port 5000 and MongoDB connected.

Start the Frontend Development Server (in a separate terminal, from frontend/):

Bash
npm run dev
Open http://localhost:5173 in your browser.

7. Screenshots
Incident Creation Form & Active Dashboard
c:\Users\naren\OneDrive\Pictures\Screenshots\Screenshot 2026-12-11 200210.png
c:\Users\naren\OneDrive\Pictures\Screenshots\Screenshot 2026-12-11 200314.png
## 7. Screenshots

### Incident Creation Form & Active Dashboard

<img width="1383" height="676" alt="Incident Dashboard" src="https://github.com/user-attachments/assets/d172a178-d414-43d7-b4ae-09e72785157b" />

### Filtered Status View & Updates

<img width="1175" height="447" alt="Filtered Status View" src="https://github.com/user-attachments/assets/b4af5b21-699a-4792-9920-eaeafbc623ab" />
Filtered Status View & Updates

8. AI Development Experience (Code0)
I used the Code0 VS Code Extension (frigga.code0) connected via OpenRouter throughout development to scaffold modules, design database schemas, wire up React state management, and run automated code reviews.

Key Takeaways & Verification Practices:

Environment & Git Integration: When initializing Code0's feature-planning workflow, I resolved an initial missing-branch issue (code0/frontend-ui-plan) by establishing an initial commit on main, and configured backend/.env for MongoDB Atlas connectivity.

Manual Verification: Every AI-generated file was reviewed line-by-line and tested independently using PowerShell (Invoke-RestMethod) for API endpoints and browser-based CRUD walkthroughs.

Catching Schema/UI Mismatches: During review, I identified that the backend error middleware returned { success: false, error: message } while the initial UI looked for data.message. Updating the frontend to parse data.error ensured Mongoose validation errors surfaced clearly to the user.

9. Specific Development Tasks Completed with Code0
Database Connection & Mongoose Schema Validation (backend/config/db.js, backend/models/Incident.js)

How Code0 Helped: Generated the connectDB async wrapper and the Incident Mongoose schema with serviceName, endpointUrl, status (Operational, Degraded, Down), severity (Low, Medium, High, Critical), and timestamps.

Independent Verification: Verified URL validation rules (http/https check) and confirmed process.exit(1) triggers cleanly if MONGO_URI is unreachable.

Outcome: Reliable MongoDB Atlas persistence with strict schema-level data integrity.

REST API Routes & Centralized Error Middleware (backend/routes/incidentRoutes.js, backend/middleware/errorHandler.js)

How Code0 Helped: Scaffolded GET, POST, PUT, and DELETE routes forwarding exceptions via next(err), alongside a centralized error handler mapping Mongoose ValidationError and CastError to HTTP 400 responses.

Independent Verification: Removed an unused import in incidentRoutes.js, verified runValidators: true on PUT updates, and tested endpoints via Invoke-RestMethod.

Outcome: Clean, predictable JSON error responses without unhandled server crashes.

React Incident Dashboard & Vite Proxy Configuration (frontend/src/App.jsx, frontend/vite.config.js)

How Code0 Helped: Built the interactive dashboard with controlled form inputs, client-side validation, status filter tabs, status-update buttons, and delete handlers, plus configured Vite's /api proxy to http://localhost:5000.

Independent Verification: Ran npm run build to verify zero bundling issues and tested end-to-end persistence across browser reloads.

Outcome: Full CRUD workflow operating seamlessly between :5173 and :5000.

Automated Code Review & Edge-Case Hardening (frontend/src/App.jsx)

How Code0 Helped: Ran Code0's PR Reviewer agent against the UI and backend routes, flagging error-key mismatches, double-submit risks, and stale load-error banners.

Independent Verification: Verified that data.error renders properly on invalid URL submissions, wrapped form inputs in <fieldset disabled={loading}>, and tested network failure recovery with the Retry button.

Outcome: Production-grade UI resilience and accurate validation feedback.