import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { 
  Users, Briefcase, Calendar, DollarSign, TrendingUp, TrendingDown 
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area 
} from 'recharts';
import { motion } from 'framer-motion';

const StatCard = ({ title, value, icon: Icon, color }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className={`p-6 rounded-2xl glass flex items-center justify-between shadow-xl`}
  >
    <div>
      <p className="text-secondary text-sm font-medium">{title}</p>
      <h3 className="text-3xl font-bold mt-1">{value}</h3>
    </div>
    <div className={`p-4 rounded-xl ${color} bg-opacity-20`}>
      <Icon className={`w-8 h-8 ${color.replace('bg-', 'text-')}`} />
    </div>
  </motion.div>
);

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [performanceData] = useState([
    { name: 'Mon', score: 7 },
    { name: 'Tue', score: 8.5 },
    { name: 'Wed', score: 9 },
    { name: 'Thu', score: 8 },
    { name: 'Fri', score: 9.5 },
  ]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/stats');
        setStats(data);
      } catch (err) {
        console.error('Error fetching stats:', err);
      }
    };
    fetchStats();
  }, []);

  if (!stats) return <div className="text-center p-10 font-medium">Loading Dashboard...</div>;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-top-4 duration-1000">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-white">Work@CGS Dashboard</h1>
          <p className="text-slate-400 mt-1">Full operational overview for administrators.</p>
        </div>
        <div className="text-right">
          <p className="text-sm font-bold text-primary">LIVE UPDATES</p>
          <div className="flex items-center gap-2 mt-1">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            <span className="text-sm text-slate-300">Connected to LibSQL Cluster</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Employees" value={stats.totalEmployees} icon={Users} color="bg-primary" />
        <StatCard title="Active Projects" value={stats.activeProjects} icon={Briefcase} color="bg-success" />
        <StatCard title="Present Today" value={stats.presentCount} icon={Calendar} color="bg-warning" />
        <StatCard title="Payroll Total" value={`$${stats.monthlyPayroll}`} icon={DollarSign} color="bg-danger" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="card h-96">
          <h2 className="text-xl font-bold mb-6">Performance Trend</h2>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={performanceData}>
              <defs>
                <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px', color: '#fff' }}
                itemStyle={{ color: '#3b82f6' }}
              />
              <Area type="monotone" dataKey="score" stroke="#3b82f6" fillOpacity={1} fill="url(#colorScore)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card h-96">
          <h2 className="text-xl font-bold mb-6">Today's Attendance (Ratio)</h2>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={[
              { name: 'Present', val: stats.presentCount },
              { name: 'Leave', val: stats.onLeaveCount },
              { name: 'Absent', val: stats.absentCount },
            ]}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px' }}
              />
              <Bar dataKey="val" fill="#3b82f6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
