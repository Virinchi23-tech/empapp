import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  BarChart2, Users, Briefcase, Calendar, FileText, Settings, LogOut, Video, Award 
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const NavItem = ({ to, icon: Icon, label }) => (
  <NavLink 
    to={to} 
    className={({ isActive }) => cn(
      "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300",
      "hover:bg-primary hover:bg-opacity-10 hover:text-primary",
      isActive ? "bg-primary text-white shadow-lg shadow-blue-500/20" : "text-slate-400"
    )}
  >
    <Icon size={20} />
    <span className="font-semibold text-sm">{label}</span>
  </NavLink>
);

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="w-72 glass h-screen flex flex-col p-6 sticky top-0">
      <div className="flex items-center gap-3 mb-10 px-2">
        <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg">W</div>
        <h1 className="text-xl font-black tracking-tighter text-white">Work@CGS</h1>
      </div>

      <nav className="flex-1 space-y-2">
        <NavItem to="/dashboard" icon={BarChart2} label="Dashboard" />
        <NavItem to="/employees" icon={Users} label="Employees" />
        <NavItem to="/projects" icon={Briefcase} label="Projects" />
        <NavItem to="/attendance" icon={Calendar} label="Attendance" />
        <NavItem to="/leaves" icon={FileText} label="Leaves" />
        <NavItem to="/payroll" icon={FileText} label="Payroll" />
        <NavItem to="/meetings" icon={Video} label="Meetings" />
        <NavItem to="/performance" icon={Award} label="Performance" />
      </nav>

      <div className="mt-auto border-t border-slate-700/50 pt-6 space-y-4">
        <div className="flex items-center gap-3 px-2">
          <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-primary font-bold">
            {user?.name?.charAt(0)}
          </div>
          <div className="overflow-hidden">
            <p className="text-sm font-bold text-white truncate">{user?.name}</p>
            <p className="text-xs text-slate-400 capitalize">{user?.role}</p>
          </div>
        </div>
        <button 
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-500/10 rounded-xl w-full transition-all"
        >
          <LogOut size={20} />
          <span className="font-semibold text-sm">Sign Out</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
