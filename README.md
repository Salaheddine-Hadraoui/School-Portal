# ⚛️ ISTA NTIC Portal - Frontend

<div align="center">

**Modern React Application for Academic Management**

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white)](https://reactrouter.com)

[Features](#-features) • [Installation](#-quick-start) • [Configuration](#%EF%B8%8F-configuration) • [Scripts](#-available-scripts)

</div>

---

## 📋 About

The frontend of **ISTA NTIC Portal** is a modern, responsive React application that provides an intuitive interface for students, teachers, and administrators to manage academic activities. Built with cutting-edge technologies, it delivers a seamless user experience across all devices.

---

## ✨ Features

### 🎨 **Modern UI/UX**
- Responsive design that works on desktop, tablet, and mobile
- Intuitive navigation with React Router DOM

### 👥 **Role-Based Interfaces**
- **Student Dashboard** - Course materials, schedules, and events
- **Teacher Portal** - Class management and resource uploads
- **Admin Panel** - Complete system management and analytics

### 🔐 **Authentication & Security**
- Secure login and registration
- Protected routes based on user roles
- JWT token management

### 📱 **Key Functionalities**
- Real-time data fetching
- Dynamic course and schedule displays
- Event calendar
- File download capabilities

---

## 🛠 Tech Stack

| Technology | Purpose |
|------------|---------|
| **React 18+** | UI framework with hooks |
| **Vite** | Lightning-fast build tool |
| **React Router DOM** | Client-side routing |
| **Fetch** | HTTP client for API calls |
| **CSS3/SCSS** | Styling and animations |

---


### Prerequisites

Ensure you have the following installed:

```bash
Node.js >= 16.x
npm >= 8.x (or yarn/pnpm)
```

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/Salaheddine-Hadraoui/ISTA-NTIC-Poratl.git
cd ISTA-NTIC-Poratl/frontend
```

**2. Install dependencies**

```bash
npm install
```

**3. Configure environment variables**

Create a `.env` file in the root of the frontend directory:

```env
VITE_API_URL=http://localhost:8000/api
VITE_APP_NAME=ISTA NTIC Portal
```

**4. Start development server**

```bash
npm run dev
```

> 🎉 Application will be running at `http://localhost:5173`

---

## ⚙️ Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API endpoint | `http://localhost:8000/api` |
| `VITE_APP_NAME` | Application name | `ISTA NTIC Portal` |

⭐ If you find this helpful, please star the repository!

</div>
