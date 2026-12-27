# SCMS — Smart College Management System

A web-based platform for academic, attendance, examination and fee management with role-based access for admins, faculty and students.

## Features

- Role-based dashboards (admin / faculty / student) with JWT authentication
- Departments, courses, subjects, faculty and student management
- Attendance marking and attendance reports/charts
- Exams, exam results and timetables
- Fee structures, student fees and payment tracking
- Announcements and a public college information site
- Student self-service portal (my attendance, fees, results, timetable, PDF report)
- Chatbot widget, email notifications and file uploads

## Tech stack

- **Frontend:** React 19, Vite, React Router, Axios
- **Backend:** Node.js, Express 5, Mongoose, JWT, bcryptjs, express-validator, Multer, Nodemailer, PDFKit, Winston
- **Database:** MongoDB

## Getting started

### Backend

```bash
cd backend
npm install
cp .env.example .env   # fill in your own values
npm run seed           # optional demo data (set SEED_PASSWORD in .env first)
npm run dev
```

### Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

The API is served under `/api/v1` (default frontend API base: `http://localhost:5001/api/v1`, so run the backend with `PORT=5001` or adjust `VITE_API_BASE_URL`).

See [PROJECT_REPORT.md](PROJECT_REPORT.md) for the full project report.
