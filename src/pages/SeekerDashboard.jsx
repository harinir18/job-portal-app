import React, { useEffect, useState } from 'react';
import { 
  Briefcase, Clock, CheckCircle2, XCircle, 
  ChevronRight, Calendar, MapPin, Building2,
  Bookmark, LayoutDashboard, UserCircle, Search,
  ArrowUpRight, Target, Send, Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';
import { formatDistanceToNow } from 'date-fns';
import { Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';

const SeekerDashboard = () => {
  const { user, profile } = useAuth();
  const [activeTab, setActiveTab] = useState('applications');
  const [applications, setApplications] = useState([]);
  const [savedJobs, setSavedJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    accepted: 0,
    rejected: 0
  });

  useEffect(() => {
    if (user) {
      fetchDashboardData();
    }
  }, [user]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      // Fetch Applications
      const { data: appData, error: appError } = await supabase
        .from('applications')
        .select(`
          *,
          jobs (*)
        `)
        .eq('applicant_id', user.id)
        .order('applied_at', { ascending: false });

      if (appError) throw appError;
      setApplications(appData || []);
      
      // Fetch Saved Jobs
      const { data: savedData, error: savedError } = await supabase
        .from('saved_jobs')
        .select(`
          *,
          jobs (*)
        `)
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (savedError) throw savedError;
      setSavedJobs(savedData || []);

      // Calculate stats
      const s = {
        total: appData.length,
        pending: appData.filter(a => a.status === 'pending').length,
        accepted: appData.filter(a => a.status === 'accepted' || a.status === 'shortlisted').length,
        rejected: appData.filter(a => a.status === 'rejected').length
      };
      setStats(s);
    } catch (error) {
      console.error('Error:', error.message);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'accepted': return 'text-green-400 bg-green-400/10 border-green-400/20';
      case 'rejected': return 'text-red-400 bg-red-400/10 border-red-400/20';
      case 'shortlisted': return 'text-blue-400 bg-blue-400/10 border-blue-400/20';
      default: return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-4 md:px-8 py-12">
        <header className="mb-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="flex items-center space-x-6">
              <div className="h-20 w-20 rounded-[24px] bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center text-white shadow-xl shadow-primary/20">
                <UserCircle className="h-12 w-12" />
              </div>
              <div>
                <h1 className="text-4xl font-black text-white mb-2 leading-none">Welcome, {profile?.full_name}!</h1>
                <p className="text-muted-foreground font-medium">You have <span className="text-primary font-bold">{stats.pending}</span> pending applications.</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Link to="/saved-jobs" className="flex items-center space-x-2 px-5 py-3 bg-white/5 border border-white/10 rounded-2xl text-white font-bold hover:bg-white/10 transition-all">
                <Bookmark className="h-5 w-5" />
                <span>Saved Jobs</span>
              </Link>
              <Link to="/" className="btn-primary flex items-center space-x-2 px-8 py-3 shadow-lg shadow-primary/20">
                <Search className="h-5 w-5" />
                <span>Explore Jobs</span>
              </Link>
            </div>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {[
            { label: 'Applications', value: stats.total, icon: Send, color: 'text-primary' },
            { label: 'Shortlisted', value: stats.accepted, icon: Target, color: 'text-green-400' },
            { label: 'Pending Review', value: stats.pending, icon: Clock, color: 'text-amber-400' },
            { label: 'Saved Items', value: savedJobs.length, icon: Bookmark, color: 'text-purple-400' },
          ].map((stat, i) => (
            <div key={i} className="rounded-[32px] border border-white/5 bg-card p-8 shadow-xl hover:border-primary/20 transition-all group">
              <div className={`p-4 rounded-2xl bg-white/5 ${stat.color} w-fit mb-6 group-hover:scale-110 transition-transform`}>
                <stat.icon className="h-7 w-7" />
              </div>
              <p className="text-4xl font-black text-white mb-2">{stat.value}</p>
              <p className="text-sm text-muted-foreground font-bold uppercase tracking-widest">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Main Content Tabs */}
        <div className="flex space-x-8 mb-8 border-b border-white/5">
          <button 
            onClick={() => setActiveTab('applications')}
            className={`pb-4 text-sm font-black uppercase tracking-widest transition-all relative ${
              activeTab === 'applications' ? 'text-primary' : 'text-muted-foreground hover:text-white'
            }`}
          >
            My Applications
            {activeTab === 'applications' && <motion.div layoutId="tab" className="absolute bottom-0 left-0 right-0 h-1 bg-primary rounded-full" />}
          </button>
          <button 
            onClick={() => setActiveTab('saved')}
            className={`pb-4 text-sm font-black uppercase tracking-widest transition-all relative ${
              activeTab === 'saved' ? 'text-primary' : 'text-muted-foreground hover:text-white'
            }`}
          >
            Saved for Later
            {activeTab === 'saved' && <motion.div layoutId="tab" className="absolute bottom-0 left-0 right-0 h-1 bg-primary rounded-full" />}
          </button>
        </div>

        <div className="min-h-[400px]">
          <AnimatePresence mode='wait'>
            {loading ? (
              <div className="flex justify-center py-20">
                <Loader2 className="h-10 w-10 animate-spin text-primary" />
              </div>
            ) : activeTab === 'applications' ? (
              <motion.div 
                key="apps"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="grid grid-cols-1 gap-6"
              >
                {applications.length > 0 ? (
                  applications.map((app) => (
                    <div key={app.id} className="group rounded-[32px] border border-white/5 bg-card p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-8 hover:border-primary/30 transition-all shadow-lg">
                      <div className="flex items-center space-x-6">
                        <div className="h-16 w-16 rounded-[20px] bg-secondary flex items-center justify-center border border-white/5 text-muted-foreground overflow-hidden">
                          {app.jobs.company_logo ? (
                            <img src={app.jobs.company_logo} alt={app.jobs.company_name} className="h-full w-full object-cover" />
                          ) : (
                            <Building2 className="h-8 w-8" />
                          )}
                        </div>
                        <div>
                          <p className="text-xl font-bold text-white group-hover:text-primary transition-colors">{app.jobs.job_title}</p>
                          <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-muted-foreground font-medium">
                            <span className="flex items-center"><Building2 className="h-4 w-4 mr-2" /> {app.jobs.company_name}</span>
                            <span className="flex items-center"><MapPin className="h-4 w-4 mr-2" /> {app.jobs.location}</span>
                            <span className="flex items-center"><Calendar className="h-4 w-4 mr-2" /> Applied {new Date(app.applied_at).toLocaleDateString()}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between lg:justify-end gap-6 border-t lg:border-t-0 pt-6 lg:pt-0 border-white/5">
                        <div className={`px-5 py-2 rounded-2xl text-xs font-black uppercase tracking-widest border ${getStatusColor(app.status)}`}>
                          {app.status}
                        </div>
                        <Link to={`/job/${app.jobs.id}`} className="p-3 rounded-2xl bg-white/5 text-muted-foreground hover:bg-primary hover:text-white transition-all">
                          <ArrowUpRight className="h-5 w-5" />
                        </Link>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="py-24 text-center rounded-[40px] border-2 border-dashed border-white/5 bg-white/[0.01]">
                    <h3 className="text-2xl font-black text-white mb-3">No applications yet</h3>
                    <p className="text-muted-foreground max-w-sm mx-auto mb-8 font-medium">Start your journey today by applying to roles that match your skills.</p>
                    <Link to="/" className="btn-primary px-10 py-3 shadow-lg shadow-primary/20 font-bold">Find Jobs</Link>
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div 
                key="saved"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {savedJobs.length > 0 ? (
                  savedJobs.map((item) => (
                    <div key={item.id} className="rounded-[32px] border border-white/5 bg-card p-8 flex flex-col h-full hover:border-primary/40 transition-all shadow-xl group">
                      <div className="flex items-start justify-between mb-8">
                        <div className="h-14 w-14 rounded-2xl bg-secondary flex items-center justify-center border border-white/5 overflow-hidden">
                          {item.jobs.company_logo ? (
                            <img src={item.jobs.company_logo} alt={item.jobs.company_name} className="h-full w-full object-cover" />
                          ) : (
                            <Building2 className="h-7 w-7 text-muted-foreground" />
                          )}
                        </div>
                        <button className="text-muted-foreground hover:text-red-400 transition-colors">
                          <Bookmark className="h-6 w-6 fill-primary text-primary" />
                        </button>
                      </div>
                      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors line-clamp-1">{item.jobs.job_title}</h3>
                      <p className="text-sm text-muted-foreground font-bold uppercase tracking-widest mb-6">{item.jobs.company_name}</p>
                      <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
                        <span className="text-xs font-black text-primary bg-primary/10 px-3 py-1 rounded-lg uppercase">{item.jobs.job_type}</span>
                        <Link to={`/job/${item.jobs.id}`} className="text-sm font-black text-white hover:text-primary transition-colors flex items-center group/btn">
                          View <ChevronRight className="h-4 w-4 ml-1 group-hover/btn:translate-x-1 transition-transform" />
                        </Link>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="col-span-full py-24 text-center rounded-[40px] border-2 border-dashed border-white/5 bg-white/[0.01]">
                    <h3 className="text-2xl font-black text-white mb-3">No saved jobs</h3>
                    <p className="text-muted-foreground max-w-sm mx-auto mb-8 font-medium">Save jobs that catch your eye and apply to them whenever you're ready.</p>
                    <Link to="/" className="btn-primary px-10 py-3 shadow-lg shadow-primary/20 font-bold">Browse Jobs</Link>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default SeekerDashboard;
