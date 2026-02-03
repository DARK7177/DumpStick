# QR Based Attendance System (Backend)

This is a Node.js + Express + Prisma + PostgreSQL backend for an attendance system where teachers mark attendance by scanning a student's unique QR code during an active class session.

Flow:
Teacher starts session → scans student QR → attendance gets recorded automatically.

----------------------------------------

TECH STACK

- Node.js (v20.19+)
- Express.js
- Prisma 7
- PostgreSQL
- @prisma/adapter-pg

----------------------------------------

FEATURES

- Teacher, Student, Course and Session management
- Unique QR token for each student
- Attendance only during active session
- One attendance per student per session (DB enforced)
- Proper relational database design using Prisma

----------------------------------------

PROJECT STRUCTURE

server
 ├─ prisma/schema.prisma
 ├─ src
 │   ├─ config/db.js
 │   ├─ controllers
 │   ├─ routes
 │   ├─ app.js
 │   └─ index.js
 ├─ prisma.config.ts
 └─ package.json

----------------------------------------

SETUP

1) Clone repo

git clone <repo-url>
cd server

2) Install dependencies

npm install

3) Create .env file

DATABASE_URL="postgresql://username:password@localhost:5432/attendance_db"

4) Generate prisma client and migrate

npx prisma generate
npx prisma migrate dev --name init

5) Start server

node src/index.js

Server runs at http://localhost:5000

----------------------------------------

MAIN ATTENDANCE API

POST /api/attendance/scan

Body:
{
  "qrToken": "student-qr-token",
  "teacher_id": "teacher-uuid",
  "status": "present"
}

System automatically:
- Finds student from QR
- Finds active session
- Marks attendance

----------------------------------------

IMPORTANT API ROUTES

POST   /api/teachers
GET    /api/teachers

POST   /api/students
GET    /api/students

POST   /api/courses
GET    /api/courses

POST   /api/sessions

POST   /api/attendance/scan
GET    /api/attendance/session/:id
GET    /api/attendance/student/:id

----------------------------------------

GITIGNORE

node_modules
.env
.vscode

----------------------------------------

FUTURE IMPROVEMENTS

- Face recognition
- JWT authentication
- Frontend dashboard
- Attendance analytics

----------------------------------------

Built as a semester project to demonstrate real-world database modeling using Prisma.

