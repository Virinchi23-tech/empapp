import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Mail, Check, X, Calendar, User, Clock, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const LeavesPage = () => {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeaves();
  }, []);

  const fetchLeaves = async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/leaves/all');
      setLeaves(data);
    } catch (err) {
      console.error('Error fetching leaves:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (id, status) => {
    try {
        await axios.put('http://localhost:5000/api/leaves/status', { id, status });
        fetchLeaves();
    } catch (err) {
        alert('Error updating leave status');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-black text-white px-1">Leave Requests</h1>
          <p className="text-slate-400 mt-1">Review and manage employee time-off applications.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        <AnimatePresence>
          {leaves.map((leave) => (
            <motion.div 
              key={leave.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="card flex flex-col md:flex-row items-center gap-6 group hover:translate-x-1 duration-300 border-l-4 border-l-blue-500/30"
            >
              <div className="flex items-center gap-4 flex-1">
                <div className="w-14 h-14 rounded-full bg-slate-800 flex-shrink-0 flex items-center justify-center text-primary border border-slate-700/50">
                    <User size={24} />
                </div>
                <div>
                   <h3 className="text-lg font-black text-white leading-tight">{leave.employeeName}</h3>
                   <div className="flex items-center gap-2 text-sm text-slate-500 mt-1 uppercase font-black tracking-widest text-[10px]">
                        <Clock size={12} className="text-slate-600"/> Request Hub: #{leave.id.slice(0, 8)}
                   </div>
                </div>
              </div>

              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-3">
                   <div className="bg-slate-800 border border-slate-700/50 px-3 py-1.5 rounded-xl flex items-center gap-2 text-xs font-bold text-slate-300">
                        <Calendar size={14} className="text-blue-500"/> {leave.fromDate}
                   </div>
                   <span className="text-slate-600 font-black">→</span>
                   <div className="bg-slate-800 border border-slate-700/50 px-3 py-1.5 rounded-xl flex items-center gap-2 text-xs font-bold text-slate-300">
                        <Calendar size={14} className="text-blue-500"/> {leave.toDate}
                   </div>
                </div>
                <p className="text-sm text-slate-400 font-medium italic">"{leave.reason}"</p>
              </div>

              <div className="flex items-center gap-3 pr-2">
                {leave.status === 'Pending' ? (
                  <>
                    <button 
                        onClick={() => handleUpdateStatus(leave.id, 'Approved')}
                        className="p-3 bg-green-500/10 text-green-500 hover:bg-green-500 hover:text-white rounded-2xl transition-all shadow-xl shadow-green-500/10"
                        title="Approve Request"
                    >
                        <Check size={24} />
                    </button>
                    <button 
                        onClick={() => handleUpdateStatus(leave.id, 'Rejected')}
                        className="p-3 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white rounded-2xl transition-all shadow-xl shadow-red-500/10"
                        title="Reject Request"
                    >
                        <X size={24} />
                    </button>
                  </>
                ) : (
                  <div className={`px-6 py-2.5 rounded-2xl font-black uppercase tracking-widest text-xs border border-white/5 shadow-2xl ${leave.status === 'Approved' ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>
                    {leave.status}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {leaves.length === 0 && !loading && (
            <div className="p-20 text-center glass rounded-3xl border border-white/5">
                <AlertCircle size={48} className="mx-auto text-slate-700 mb-4" />
                <p className="text-slate-500 font-black uppercase tracking-[0.2em]">Archived: No Active Leave Applications</p>
            </div>
        )}
      </div>
    </div>
  );
};

export default LeavesPage;
