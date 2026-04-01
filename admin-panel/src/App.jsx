import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Employees from './pages/Employees';
import Projects from './pages/Projects';
import Attendance from './pages/Attendance';
import Leaves from './pages/Leaves';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="p-10 text-white font-medium">Authenticating...</div>;
  if (!user) return <Navigate to="/login" />;
  return (
    <div className="flex bg-slate-950 min-h-screen">
      <Sidebar />
      <main className="flex-1 p-10 overflow-y-auto">
        {children}
      </main>
    </div>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/employees" element={<ProtectedRoute><Employees /></ProtectedRoute>} />
          <Route path="/projects" element={<ProtectedRoute><Projects /></ProtectedRoute>} />
          <Route path="/attendance" element={<ProtectedRoute><Attendance /></ProtectedRoute>} />
          <Route path="/leaves" element={<ProtectedRoute><Leaves /></ProtectedRoute>} />
          
          {/* Placeholder routes for other pages */}
          <Route path="/payroll" element={<ProtectedRoute><div className="text-white p-10 font-black uppercase text-4xl">Payroll Module<br/><span className="text-sm font-medium text-slate-500">Scheduled for Operational Release v1.1</span></div></ProtectedRoute>} />
          <Route path="/meetings" element={<ProtectedRoute><div className="text-white p-10 font-black uppercase text-4xl">Meetings Module<br/><span className="text-sm font-medium text-slate-500">Scheduled for Operational Release v1.1</span></div></ProtectedRoute>} />
          <Route path="/performance" element={<ProtectedRoute><div className="text-white p-10 font-black uppercase text-4xl">Performance Module<br/><span className="text-sm font-medium text-slate-500">Scheduled for Operational Release v1.1</span></div></ProtectedRoute>} />
          
          <Route path="/" element={<Navigate to="/dashboard" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
