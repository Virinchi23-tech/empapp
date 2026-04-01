import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Calendar, User, Clock, CheckCircle2 } from 'lucide-react';

const AttendancePage = () => {
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/attendance');
        setAttendance(data);
      } catch (err) {
        console.error('Error fetching attendance:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAttendance();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-black text-white px-1">Global Attendance Logs</h1>
          <p className="text-slate-400 mt-1">Real-time check-in and check-out tracking.</p>
        </div>
      </div>

      <div className="card !p-0 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-800/50 text-slate-400 text-xs font-black uppercase tracking-widest border-b border-slate-700/50">
            <tr>
              <th className="px-6 py-4">Employee</th>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4 text-center">Check-In</th>
              <th className="px-6 py-4 text-center">Check-Out</th>
              <th className="px-6 py-4 text-center">Total Hours</th>
              <th className="px-6 py-4 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700/30">
            {attendance.map((log) => (
              <tr key={log.id} className="hover:bg-slate-800/20 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-primary font-bold">
                        <User size={18} />
                    </div>
                    <div>
                        <p className="font-bold text-white leading-tight">{log.employeeName || 'Unknown Employee'}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2 text-sm text-slate-300 font-medium tracking-tight">
                    <Calendar size={14} className="text-slate-500" /> {log.date}
                  </div>
                </td>
                <td className="px-6 py-4 text-center">
                    <div className="inline-flex items-center gap-2 bg-green-500/10 text-green-400 px-3 py-1 rounded-full text-xs font-black border border-green-500/10">
                        <Clock size={12}/> {log.checkIn}
                    </div>
                </td>
                <td className="px-6 py-4 text-center">
                    <div className="inline-flex items-center gap-2 bg-blue-500/10 text-blue-400 px-3 py-1 rounded-full text-xs font-black border border-blue-500/10">
                        <Clock size={12}/> {log.checkOut || 'Active'}
                    </div>
                </td>
                <td className="px-6 py-4 text-center">
                    <p className="text-sm font-bold text-slate-200">{log.totalHours || '0.00'} HRS</p>
                </td>
                <td className="px-6 py-4 text-right">
                    <div className="inline-flex items-center gap-2 text-primary text-xs font-black uppercase tracking-widest px-4 py-1.5 rounded-xl border border-blue-500/20 bg-blue-500/5">
                        <CheckCircle2 size={14}/> {log.status}
                    </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {attendance.length === 0 && !loading && (
            <div className="p-20 text-center text-slate-500 font-medium font-black tracking-widest uppercase">
                Zero Check-in Activity
            </div>
        )}
      </div>
    </div>
  );
};

export default AttendancePage;
