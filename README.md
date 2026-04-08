# EZOHR-style HRMS (MongoDB Edition)

This zip contains a full-stack HRMS starter app with:

- React + Vite frontend
- Node.js + Express backend
- Mongoose + MongoDB Atlas
- Attendance, leaves, payroll, payslips, branches, departments

## Project structure

- `client/` — React frontend
- `server/` — Express backend

## Quick start

### 1) Backend

```bash
cd server
cp .env.example .env
npm install
npm run dev
```

### 2) Frontend

Open a second terminal:

```bash
cd client
cp .env.example .env
npm install
npm run dev
```

## Default URLs

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`

## First admin login

Create the first admin after the backend starts:

```powershell
Invoke-RestMethod -Uri "http://localhost:5000/api/auth/register" `
  -Method Post `
  -ContentType "application/json" `
  -Body '{
    "email":"admin@ezohr.local",
    "password":"123456",
    "role":"SUPER_ADMIN",
    "fullName":"Admin User",
    "employeeCode":"EMP001",
    "joiningDate":"2026-04-08",
    "designation":"Administrator",
    "department":"HR",
    "salary":30000
  }'
```

Then log in at `http://localhost:5173` with:

- Email: `admin@ezohr.local`
- Password: `123456`

## Notes

- The backend seeds default leave types automatically on first run.
- Make sure your MongoDB Atlas Network Access allows your current IP.
- If you pasted your Atlas password anywhere public, rotate it before using this project.

## Production notes

For a production app, tighten these areas first:

- restrict public registration
- add refresh tokens
- add validation
- add proper role and org isolation
- add file uploads and logo support
- add audit logs and password reset
