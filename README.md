# Digital Transformation — Certification Management Platform

A full-stack **Learning Management System (LMS)** and **certification management platform** for academic and professional certification programs. The system supports the complete student lifecycle—from registration and training through exam reservation, grade import, and certificate (Efada) issuance—across multiple user roles.

Built as the central platform for CAPU’s LMS and related web clients.

---

## Summary

**Digital Transformation** is an end-to-end platform for managing postgraduate and faculty certification programs. It connects a React frontend to a Node.js REST API and WebSocket backend, enabling universities and training institutions to run certification workflows in one place.

### What the platform does

- **Student onboarding** — Registration with national ID verification, product-based enrollment, and profile QR generation
- **Academic structure** — Universities, colleges, departments, courses, products, and packages
- **Training management** — Trainer assignment, session scheduling, virtual links (e.g. Teams), course materials, and QR-based attendance
- **Exam lifecycle** — Event booking, capacity management, physical exam support, Excel grade import, and re-examination
- **Certificates (Efada)** — PDF certificate generation after successful completion
- **Payments & services** — Course fees, packages, re-exam fees, and certificate requests
- **Real-time communication** — Internal chat (text and voice), online presence, and push notifications
- **Role-based administration** — Dashboards and tools for Students, Admins, Supervisors, Trainers, and Super Admins

### Certification tracks

| Type | Track |
|------|--------|
| 1 | Postgraduate Diploma |
| 2 | Postgraduate Master's |
| 3 | Postgraduate PhD |
| 4 | Faculty Member |

### User roles

| Role | Capabilities |
|------|--------------|
| **Student** | Register, reserve training/exams, attend sessions, view grades, request certificates, chat |
| **Trainer** | Manage sessions, materials, attendance, and assigned trainings |
| **Supervisor** | Oversee exams and exam subscribers |
| **Admin** | Manage users, events, packages, finance, certificates, and rejected registrations |
| **Super Admin** | Manage courses, products, services, team members, permissions, system data, and audit trail |

---

## Tech Stack

### Frontend

| Category | Technologies |
|----------|--------------|
| **Framework** | React 19, Vite 7 |
| **Routing** | React Router 7 |
| **Styling** | Tailwind CSS 4, CSS Modules |
| **State & Data** | TanStack React Query, React Context |
| **HTTP** | Axios |
| **UI & UX** | Headless UI, Framer Motion, Lucide React, React Icons, Font Awesome |
| **Forms & Input** | React Select, libphonenumber-js |
| **Charts** | Recharts |
| **Internationalization** | i18next, react-i18next |
| **Auth** | JWT (jwt-decode) |
| **Notifications** | React Hot Toast |
| **Tooling** | ESLint, PostCSS, Autoprefixer |

**Location:** `Frontend/Digital_Transformation-main/`

### Backend

| Category | Technologies |
|----------|--------------|
| **Runtime & Framework** | Node.js, Express 5 |
| **Primary Database** | PostgreSQL (Sequelize ORM) |
| **Logging Database** | MongoDB (Mongoose) |
| **Cache / Messaging** | Redis |
| **Authentication** | JWT, bcrypt |
| **Real-time** | WebSocket (`ws`) |
| **Push Notifications** | web-push |
| **File Handling** | Multer, fs-extra, archiver |
| **Documents & Reports** | ExcelJS, PDFKit, pdfmake, Puppeteer, docx, xlsx |
| **QR Codes** | qrcode |
| **Email** | Nodemailer |
| **Scheduling** | node-cron |
| **Security** | express-rate-limit, role & permission system |
| **Arabic / RTL Support** | arabic-date, arabic-reshaper, bidi-js |
| **Tooling** | Nodemon, dotenv |

**Location:** `Backend/GraduationProject-main/`

---

## Project Structure

```
Digital_Transformation/
├── Frontend/
│   └── Digital_Transformation-main/   # React + Vite SPA
│       ├── src/
│       │   ├── Auth/                  # Login, register, OTP, password reset
│       │   ├── Components/            # Shared UI (Chat, etc.)
│       │   ├── Context/               # Auth and app context
│       │   ├── Middleware/            # Route guards (role, login, OTP)
│       │   ├── Modules/               # Role-based feature modules
│       │   │   ├── Admin/
│       │   │   ├── Client/            # Student-facing pages
│       │   │   ├── SuperAdmin/
│       │   │   ├── Supervisor/
│       │   │   └── Trainer/
│       │   ├── Router/
│       │   └── Shared/                # Navbar, Sidebar, Footer
│       └── package.json
│
├── Backend/
│   └── GraduationProject-main/        # Node.js REST API + WebSocket
│       ├── app.js                     # Server entry point
│       ├── src/
│       │   ├── modules/               # Domain modules (Auth, Admin, Chat, etc.)
│       │   ├── models/                # Sequelize models
│       │   ├── connections/           # PostgreSQL & MongoDB
│       │   ├── middlewares/           # Auth, audit, error handling
│       │   ├── Services/              # WebSocket, push notifications
│       │   └── background/            # Scheduled jobs
│       ├── seeder/                    # Database seed scripts
│       └── package.json
│
└── README.md
```

---

## Getting Started

### Prerequisites

- Node.js (LTS)
- PostgreSQL
- MongoDB
- Redis (optional, for notifications)

### Backend

```bash
cd Backend/GraduationProject-main
npm install
# Configure .env (DB credentials, JWT secret, etc.)
npm start
```

- HTTP API: `http://localhost:3000`
- WebSocket: `ws://localhost:2000`

### Frontend

```bash
cd Frontend/Digital_Transformation-main
npm install
npm run dev
```

- Dev server: `http://localhost:5173`

---

## Architecture Overview

```
┌─────────────────────┐     HTTP /api      ┌─────────────────────┐
│   React Frontend    │ ◄────────────────► │  Express Backend    │
│   (Vite, port 5173) │     WebSocket      │  (port 3000 / 2000) │
└─────────────────────┘ ◄────────────────► └──────────┬──────────┘
                                                        │
                              ┌─────────────────────────┼─────────────────────────┐
                              │                         │                         │
                        PostgreSQL                  MongoDB                      Redis
                     (transactional data)            (audit logs)            (cache / push)
```

The frontend communicates with the backend through REST endpoints under `/api/**` and a WebSocket connection for real-time chat and presence.

---

## License

ISC (backend). Frontend is private.
