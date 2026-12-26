# 🎓 Student Attendance Management System (SAMS)

A web-based Student Attendance Management System designed to digitize attendance tracking, simplify classroom management, generate attendance reports, and help students monitor their attendance records.

## 📌 About the Project

The Student Attendance Management System (SAMS) replaces traditional paper-based attendance tracking with a centralized digital platform.

It allows administrators to manage users, courses, classes, and student enrollments. Teachers can record and manage attendance, while students can view their attendance history and monitor their attendance percentage.

## 🎯 Objectives

- Digitize the student attendance process.
- Reduce manual work and attendance-recording errors.
- Provide real-time access to attendance records.
- Generate accurate attendance reports.
- Notify students when their attendance falls below the required percentage.
- Provide secure, role-based access.

## ✨ Key Features

### 👨‍💼 Administrator
- Manage user accounts.
- Create and manage courses and classes.
- Assign teachers to classes.
- Enroll students in classes.
- Configure the minimum attendance percentage.
- View and generate attendance reports.
- Monitor students with low attendance.

### 👨‍🏫 Teacher
- View assigned classes.
- Record student attendance.
- Mark students as Present, Absent, Late, or Excused.
- Correct attendance records within the allowed period.
- View attendance history.
- Generate class attendance reports.

### 🎓 Student
- Secure login.
- View personal attendance history.
- Monitor attendance percentage.
- Receive low-attendance notifications.
- Track attendance for individual courses.

## 🛠️ Technology Stack

**Frontend**
- React.js
- Vite
- JavaScript
- HTML5
- CSS3

**Backend**
- Node.js
- Express.js

**Database**
- Database integration planned.

**Development Tools**
- Git & GitHub
- Visual Studio Code
- Postman

## 📂 Project Structure

```text
SAMS/
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/
│       ├── pages/
│       │   ├── admin/
│       │   ├── teacher/
│       │   └── student/
│       ├── routes/
│       ├── services/
│       ├── data/
│       ├── App.jsx
│       └── main.jsx
│
├── backend/
│   └── src/
│
├── README.md
└── .gitignore
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git@github.com:Dag-developer/Student-Attendance-Management-System-SAMS-.git
```

### 2. Navigate to the project

```bash
cd SAMS
```

### 3. Install frontend dependencies

```bash
cd frontend
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Backend

Backend setup will be added when backend development and integration are ready.

## 🔐 User Roles

| Role | Access |
|---|---|
| Administrator | Full system management |
| Teacher | Class and attendance management |
| Student | Personal attendance records |

## 📊 Attendance Status

| Status | Description |
|---|---|
| Present | Student attended the class |
| Absent | Student did not attend |
| Late | Student arrived late |
| Excused | Student has an approved absence |

## 📋 Project Requirements

- User authentication and authorization.
- Course and class management.
- Student enrollment.
- Attendance recording and correction.
- Attendance percentage calculation.
- Attendance history.
- PDF and Excel report generation.
- Low-attendance notifications.

## 🚀 Future Improvements

- Email and SMS notifications.
- Advanced attendance analytics.
- Dashboard performance improvements.
- Automated attendance insights.
- Mobile-friendly experience.

## 👥 Contributors

- Noah Abebe
- Dagim Tasew
- Michael Shemelis
- Hanan Eyob

## 📄 Project Information

- **Project:** Student Attendance Management System (SAMS)
- **Course:** Software Requirements
- **Document Version:** 1.0
- **Project Type:** Web Application

## 📜 License

This project was developed for educational purposes.

---

⭐ If you find this project interesting, consider giving it a star!
