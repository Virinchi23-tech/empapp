# 🚀 Work@CGS - Enterprise Employee Dashboard

Welcome to the **Work@CGS** production-ready ecosystem. This digital workplace includes three major components synchronized via a real-time LibSQL (Turso) backend.

---

## 🏛️ Project Architecture

### 1. [Backend](./backend) - Node.js Express API
- **Technology**: Node.js, Express, LibSQL (Turso), Socket.io, JWT
- **Logic**: Controller → Service → Route pattern
- **Features**: RBAC Authentication, Attendance Log, Payroll Generation (PDF), Real-time Performance Tracking.

### 2. [Admin Panel](./admin-panel) - Vite React CMS
- **Technology**: React, Tailwind CSS, Recharts, Framer Motion
- **Role**: Dedicated UI for Admins, HR, and Managers.
- **Features**: Workforce Management (CRUD), Project Assignment, Real-time Analytics Dashboard.

### 3. [Mobile App](./mobile-app) - Expo React Native
- **Technology**: React Native, Expo, React Navigation, Lucide Icons
- **Role**: Employee self-service and productivity tool.
- **Features**: Quick Check-in/Out, Leave Requests, Meeting Joining, Personal Payslips.

---

## 🏁 Quick Start

### Prerequisites
- Node.js (v18+)
- LibSQL (Turso CLI Optional)
- Expo Go App on Mobile

### Step-by-Step Launch
1. **Initialize Backend**:
   ```bash
   cd backend && npm install && npm run dev
   ```
2. **Initialize Admin**:
   ```bash
   cd admin-panel && npm install && npm run dev
   ```
3. **Initialize Mobile**:
   ```bash
   cd mobile-app && npm install && npx expo start
   ```

---

## 🔐 Credentials (Admin)
- **Email**: `admin@cgs.com`
- **Password**: `admin123`

---

## 🛠️ Build & Deployment
- **Web**: `npm run build` in `admin-panel`
- **Mobile APK**: `eas build -p android --profile preview` in `mobile-app` (Requires EAS CLI)
