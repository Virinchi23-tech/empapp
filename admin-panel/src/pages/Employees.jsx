import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Users, Plus, Search, Filter, Edit, Trash2, Mail, Phone, Calendar 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const EmployeePage = () => {
  const [employees, setEmployees] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);

  // Form State
  const [formData, setFormData] = useState({
    name: '', email: '', password: 'password123', role: 'employee',
    employeeId: '', age: 25, gender: 'Male', phone: '',
    role_title: 'Software Engineer', salary: 50000, joiningDate: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/employees');
      setEmployees(data);
    } catch (err) {
      console.error('Error fetching employees:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
        await axios.post('http://localhost:5000/api/employees', formData);
        setShowModal(false);
        fetchEmployees();
    } catch (err) {
        alert(err.response?.data?.message || 'Error creating employee');
    }
  };

  const handleDelete = async (id) => {
    if (confirm('Are you sure you want to delete this employee?')) {
        await axios.delete(`http://localhost:5000/api/employees/${id}`);
        fetchEmployees();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-black text-white px-1">Employee Directory</h1>
          <p className="text-slate-400 mt-1">Manage corporate personnel records and roles.</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-primary hover:bg-blue-600 active:scale-95 text-white font-bold px-6 py-3 rounded-xl transition-all flex items-center gap-2 shadow-lg shadow-blue-500/20"
        >
          <Plus size={20} />
          <span>Add Workforce</span>
        </button>
      </div>

      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Search by name, ID or email..."
            className="w-full bg-slate-900 border border-slate-700/50 text-white pl-12 pr-4 py-3 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="glass px-4 py-3 rounded-xl text-slate-400 hover:text-white transition-colors">
          <Filter size={20} />
        </button>
      </div>

      <div className="card !p-0 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-800/50 text-slate-400 text-xs font-black uppercase tracking-widest border-b border-slate-700/50">
            <tr>
              <th className="px-6 py-4">Identity</th>
              <th className="px-6 py-4">Role</th>
              <th className="px-6 py-4">Contact</th>
              <th className="px-6 py-4">Joined</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700/30">
            {employees.filter(emp => emp.name.toLowerCase().includes(searchTerm.toLowerCase())).map((emp) => (
              <tr key={emp.id} className="hover:bg-slate-800/20 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-primary font-bold">
                        {emp.name.charAt(0)}
                    </div>
                    <div>
                        <p className="font-bold text-white leading-tight">{emp.name}</p>
                        <p className="text-xs text-slate-500 uppercase font-black mt-0.5">{emp.employeeId}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                   <p className="text-sm font-semibold text-slate-200">{emp.role_title}</p>
                   <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded-full font-black uppercase tracking-wider">{emp.role}</span>
                </td>
                <td className="px-6 py-4">
                    <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-2 text-xs text-slate-400"><Mail size={12}/> {emp.email}</div>
                        <div className="flex items-center gap-2 text-xs text-slate-400"><Phone size={12}/> {emp.phone || 'N/A'}</div>
                    </div>
                </td>
                <td className="px-6 py-4">
                    <p className="text-sm text-slate-300 font-medium">{emp.joiningDate || 'Jan 1, 2026'}</p>
                </td>
                <td className="px-6 py-4">
                  <div className="flex justify-end gap-2">
                    <button className="p-2 text-slate-500 hover:text-white transition-colors"><Edit size={18} /></button>
                    <button 
                        onClick={() => handleDelete(emp.id)}
                        className="p-2 text-slate-500 hover:text-red-400 transition-colors"
                    >
                        <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {employees.length === 0 && !loading && (
            <div className="p-20 text-center text-slate-500 font-medium font-black tracking-widest uppercase">
                No Employees Documented
            </div>
        )}
      </div>

      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <motion.div 
               initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
               className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" 
               onClick={() => setShowModal(false)}
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="w-full max-w-2xl glass p-8 rounded-3xl relative shadow-2xl overflow-y-auto max-h-[90vh]"
            >
              <h2 className="text-2xl font-black text-white mb-6">Register New Personnel</h2>
              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label className="text-xs font-black uppercase text-slate-400 ml-1">Full Name</label>
                    <input className="w-full bg-slate-900 border border-slate-700/50 text-white px-4 py-3 rounded-xl focus:ring-2 focus:ring-primary outline-none" required
                        onChange={e => setFormData({...formData, name: e.target.value})}
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-black uppercase text-slate-400 ml-1">Work Email</label>
                    <input type="email" className="w-full bg-slate-900 border border-slate-700/50 text-white px-4 py-3 rounded-xl focus:ring-2 focus:ring-primary outline-none" required
                        onChange={e => setFormData({...formData, email: e.target.value})}
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-black uppercase text-slate-400 ml-1">Security Label (Role)</label>
                    <select className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-700/50 text-white px-4 py-3 rounded-xl focus:ring-2 focus:ring-primary outline-none appearance-none"
                        onChange={e => setFormData({...formData, role: e.target.value})}
                    >
                        <option value="employee">Employee</option>
                        <option value="manager">Manager</option>
                        <option value="hr">HR Personnel</option>
                    </select>
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-black uppercase text-slate-400 ml-1">Employee ID</label>
                    <input className="w-full bg-slate-900 border border-slate-700/50 text-white px-4 py-3 rounded-xl focus:ring-2 focus:ring-primary outline-none" placeholder="EMP002" required
                        onChange={e => setFormData({...formData, employeeId: e.target.value})}
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-black uppercase text-slate-400 ml-1">Job Title</label>
                    <input className="w-full bg-slate-900 border border-slate-700/50 text-white px-4 py-3 rounded-xl focus:ring-2 focus:ring-primary outline-none" required
                        onChange={e => setFormData({...formData, role_title: e.target.value})}
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-black uppercase text-slate-400 ml-1">Annual Salary ($)</label>
                    <input type="number" className="w-full bg-slate-900 border border-slate-700/50 text-white px-4 py-3 rounded-xl focus:ring-2 focus:ring-primary outline-none" required
                        onChange={e => setFormData({...formData, salary: e.target.value})}
                    />
                </div>
                <div className="md:col-span-2 mt-6 flex gap-4">
                    <button type="submit" className="flex-1 btn-primary py-4 font-black uppercase tracking-widest text-sm shadow-blue-500/20 shadow-xl">Complete Registration</button>
                    <button type="button" onClick={() => setShowModal(false)} className="px-8 bg-slate-800 text-white rounded-xl font-bold hover:bg-slate-700 transition-colors">Cancel</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default EmployeePage;
