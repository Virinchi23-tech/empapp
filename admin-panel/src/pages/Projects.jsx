import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Briefcase, Calendar, Plus, Edit, Trash2, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ProjectsPage = () => {
    const [projects, setProjects] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({ name: '', description: '', status: 'Pending', deadline: '' });

    useEffect(() => { fetchProjects(); }, []);

    const fetchProjects = async () => {
        try {
            const { data } = await axios.get('http://localhost:5000/api/projects');
            setProjects(data);
        } catch (err) { console.error(err); }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/projects', formData);
            setShowModal(false);
            fetchProjects();
        } catch (err) { alert('Error creating project'); }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-black text-white px-1">Project Portfolio</h1>
                    <p className="text-slate-400 mt-1">Lifecycle management for corporate initiatives.</p>
                </div>
                <button 
                  onClick={() => setShowModal(true)}
                  className="bg-primary hover:bg-blue-600 active:scale-95 text-white font-black px-6 py-3 rounded-xl transition-all flex items-center gap-2 shadow-lg shadow-blue-500/20"
                >
                  <Plus size={20} /> Initiate Project
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((proj) => (
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                        key={proj.id} className="card flex flex-col justify-between group hover:border-primary/20 transition-all duration-500"
                    >
                        <div className="space-y-4">
                            <div className="flex justify-between items-start">
                                <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border border-white/5 ${proj.status === 'Completed' ? 'bg-green-500/10 text-green-400' : 'bg-blue-500/10 text-blue-400'}`}>
                                    {proj.status}
                                </span>
                                <div className="flex gap-2">
                                    <button className="text-slate-600 hover:text-white transition-colors"><Edit size={16}/></button>
                                    <button className="text-slate-600 hover:text-red-400 transition-colors"><Trash2 size={16}/></button>
                                </div>
                            </div>
                            <div>
                                <h3 className="text-xl font-black text-white leading-tight mt-2">{proj.name}</h3>
                                <p className="text-sm text-slate-400 mt-2 font-medium">{proj.description}</p>
                            </div>
                        </div>

                        <div className="mt-8 pt-6 border-t border-slate-700/50 flex justify-between items-center">
                            <div className="flex items-center gap-2 text-xs font-black text-slate-500 uppercase tracking-widest">
                                <Clock size={14}/> {proj.deadline}
                            </div>
                            <div className="flex -space-x-2">
                                {[1,2,3].map(i => <div key={i} className="w-8 h-8 rounded-full bg-slate-800 border-2 border-slate-900 flex items-center justify-center text-[10px] font-black text-primary uppercase tracking-tighter">P{i}</div>)}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {projects.length === 0 && (
                <div className="p-20 text-center glass rounded-3xl border border-white/5">
                    <Briefcase size={48} className="mx-auto text-slate-700 mb-4" />
                    <p className="text-slate-500 font-black uppercase tracking-[0.2em]">Archived: No Active Projects Found</p>
                </div>
            )}

            <AnimatePresence>
                {showModal && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={() => setShowModal(false)} />
                        <motion.div initial={{ scale: 0.9, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 20 }} className="w-full max-w-lg glass p-8 rounded-3xl relative shadow-2xl">
                            <h2 className="text-2xl font-black text-white mb-6">Initiate Enterprise Project</h2>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase text-slate-400 ml-1">Project Identifier</label>
                                    <input className="w-full bg-slate-900 border border-slate-700/50 text-white px-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-primary" required
                                        onChange={e => setFormData({...formData, name: e.target.value})}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase text-slate-400 ml-1">Operational Summary</label>
                                    <textarea className="w-full bg-slate-900 border border-slate-700/50 text-white px-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-primary h-24" required
                                        onChange={e => setFormData({...formData, description: e.target.value})}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase text-slate-400 ml-1">Deadline Horizon</label>
                                    <input type="date" className="w-full bg-slate-900 border border-slate-700/50 text-white px-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-primary" required
                                        onChange={e => setFormData({...formData, deadline: e.target.value})}
                                    />
                                </div>
                                <div className="pt-4 flex gap-4">
                                    <button type="submit" className="flex-1 btn-primary py-4 font-black uppercase tracking-widest text-xs">Authorize Initiative</button>
                                    <button type="button" onClick={() => setShowModal(false)} className="px-8 bg-slate-800 text-white rounded-xl font-bold hover:bg-slate-700">Cancel</button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default ProjectsPage;
