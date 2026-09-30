# InterviewAI – AI Interview Coach

A full-stack MERN application that takes your resume (PDF) and/or a short self-description, plus a target job description, and generates a **personalized interview preparation report**: a match score, technical and behavioral questions with ideal answers, skill gaps, and a 7-day preparation roadmap.

The AI layer uses the **Groq API** with strict JSON-schema structured output, so every report has a predictable shape.

---

## Features

- **Match score** (0–100) between the candidate and the job description
- **Technical questions** – each with the interviewer's intention and an ideal answer
- **Behavioral questions** – same format, in expandable cards
- **Skill-gap analysis** – missing skills tagged `high`, `medium`, or `low` severity
- **7-day preparation roadmap** – a focus area and task list for each day
- **PDF resume upload** – in-memory upload (max 3 MB) with text extraction via `pdf-parse`
- **Authentication** – register, login, logout, and session restore; passwords hashed with bcrypt, JWT-based sessions, and a token blacklist that invalidates a token on logout
- **Report history** – every report is saved per user; the home page lists recent plans
- **Responsive dark UI** – glassmorphism design, circular match-score ring, stacked layout on mobile and 3-column dashboard on desktop
- **Resilient AI calls** – automatic retries with backoff when the AI provider returns transient errors

## Tech Stack

| Layer    | Technologies                                                         |
| -------- | -------------------------------------------------------------------- |
| Frontend | React (Vite), React Router, Axios, Tailwind CSS, Context API         |
| Backend  | Node.js, Express.js, Multer, pdf-parse, cookie-parser, CORS          |
| Database | MongoDB, Mongoose                                                    |
| Auth     | JWT (cookie), bcryptjs, token blacklist                              |
| AI       | Groq API (`openai/gpt-oss-120b`) with strict JSON-schema output      |

## Project Structure

```
GenAi/
├── Backend/
│   ├── routes/         # auth.route.js, interview.route.js
│   ├── controllers/    # auth.controller.js, interview.controller.js
│   ├── middlewares/    # auth.middleware.js, file.middleware.js (Multer)
│   ├── models/         # user, interviewReport, blackListToken
│   ├── services/       # ai.service.js (Groq integration)
│   └── app.js          # Express app, CORS, route mounting
└── Frontend/
    └── src/
        ├── app.routes.jsx
        └── features/
            ├── auth/       # Login, Register, Protected route, AuthContext, useAuth
            └── interview/  # Home, Interview pages, InterviewContext, useInterview
```

## How It Works

1. The user registers or logs in; the server sets a JWT cookie and the frontend restores the session on load via `GET /api/auth/get-me`.
2. On the home page, the user pastes a job description and uploads a PDF resume and/or writes a short self-description.
3. The backend extracts the resume text with `pdf-parse` and sends the resume, self-description, and job description to Groq, requesting output that matches a strict JSON schema.
4. The validated report is saved to MongoDB, linked to the user.
5. The frontend opens the report: match score, technical and behavioral questions, skill gaps, and the 7-day roadmap.

## Getting Started

### Prerequisites

- Node.js 18+
- A MongoDB database (local or MongoDB Atlas)
- A [Groq API key](https://console.groq.com/)

### 1. Clone the repository

```bash
git clone https://github.com/umarrazaa2006/GenAi.git
cd GenAi
```

### 2. Backend

```bash
cd Backend
npm install
```

Create `Backend/.env`:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GROQ_API_KEY=your_groq_api_key
```

Start the server (it should listen on port **3000**, which the frontend expects):

```bash
npm run dev
```

### 3. Frontend

```bash
cd ../Frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

> **Note:** The backend CORS origin (`http://localhost:5173`) and the frontend API base URL (`http://localhost:3000`) are currently hardcoded for local development. Update them when deploying.

## API Reference

All `/api/interview` routes and `GET /api/auth/get-me` require an authenticated session (JWT cookie).

### Auth

| Method | Endpoint             | Description                                   |
| ------ | -------------------- | --------------------------------------------- |
| POST   | `/api/auth/register` | Create an account (`username`, `email`, `password`) |
| POST   | `/api/auth/login`    | Log in (`email`, `password`)                  |
| GET    | `/api/auth/logout`   | Log out and blacklist the current token       |
| GET    | `/api/auth/get-me`   | Get the currently logged-in user              |

### Interview reports

| Method | Endpoint                             | Description                                                                 |
| ------ | ------------------------------------ | --------------------------------------------------------------------------- |
| POST   | `/api/interview`                     | Generate a report (multipart: `resume` PDF, `selfDescription`, `jobDescription`) |
| GET    | `/api/interview`                     | List the user's reports (title, match score, date)                          |
| GET    | `/api/interview/report/:interviewId` | Get one full report                                                         |

### Report shape

```json
{
  "title": "Job title",
  "matchScore": 78,
  "technicalQuestion": [{ "question": "", "intention": "", "answer": "" }],
  "behavioralQuestion": [{ "question": "", "intention": "", "answer": "" }],
  "skillGap": [{ "skill": "", "severity": "low | medium | high" }],
  "preparationPlan": [{ "day": 1, "focus": "", "task": [""] }]
}
```

## Future Improvements

- Export reports as PDF
- Mock interview mode with answer feedback
- Support for multiple resumes per user

## Author

**Mohammad Umar Raza**
[GitHub](https://github.com/umarrazaa2006) · [LinkedIn](https://linkedin.com/in/mohammad-umar-raza-260601330) · [LeetCode](https://leetcode.com/u/mohammad_umar_/)
