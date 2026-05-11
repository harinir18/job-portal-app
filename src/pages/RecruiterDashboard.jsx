import React, { useEffect, useState } from 'react';
import { 
  Plus, Users, Briefcase, TrendingUp, 
  Edit2, Trash2, Eye, Building2, MapPin, 
  Search, Filter, Loader2, ArrowUpRight,
  Clock, CheckCircle2
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import Sidebar from '../components/layout/Sidebar';

const RecruiterDashboard = () => {
  const { user, profile } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    activeJobs: 0,
    totalApplicants: 0,
    shortlisted: 0,
    views: 1240 // Mock data for premium feel
  });

  useEffect(() => {
    if (user) {
      fetchRecruiterJobs();
    }
  }, [user]);

  const fetchRecruiterJobs = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('jobs')
        .select(`
          *,
          applications (id, status)
        `)
        .eq('recruiter_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setJobs(data || []);

      const totalApplicants = data.reduce((acc, job) => acc + job.applications.length, 0);
      const shortlisted = data.reduce((acc, job) => 
        acc + job.applications.filter(a => a.status === 'shortlisted' || a.status === 'accepted').length, 0
      );

      setStats({
        ...stats,
        activeJobs: data.length,
        totalApplicants,
        shortlisted
      });
    } catch (error) {
      console.error('Error:', error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteJob = async (jobId) => {
    if (!window.confirm('Are you sure you want to delete this job posting? This action cannot be undone.')) return;

    try {
      const { error } = await supabase
        .from('jobs')
        .delete()
        .eq('id', jobId);

      if (error) throw error;
      toast.success('Job deleted successfully');
      setJobs(jobs.filter(j => j.id !== jobId));
      setStats(prev => ({ ...prev, activeJobs: prev.activeJobs - 1 }));
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      
      <main className="lg:pl-64 pt-20 pb-12 px-4 md:px-8 transition-all duration-300">
        <div className="mx-auto max-w-7xl">
          <header className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Welcome back, {profile?.full_name?.split(' ')[0]}!</h1>
              <p className="text-muted-foreground">Here's what's happening with your job postings today.</p>
            </div>
            <Link to="/post-job" className="btn-primary flex items-center space-x-2 px-6 py-3 shadow-lg shadow-primary/20">
              <Plus className="h-5 w-5" />
              <span>Post New Job</span>
            </Link>
          </header>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              { label: 'Active Jobs', value: stats.activeJobs, icon: Briefcase, color: 'text-primary', trend: '+2 this month' },
              { label: 'Total Applicants', value: stats.totalApplicants, icon: Users, color: 'text-blue-400', trend: '+12% from last week' },
              { label: 'Shortlisted', value: stats.shortlisted, icon: CheckCircle2, color: 'text-green-400', trend: '4 in progress' },
              { label: 'Job Views', value: stats.views, icon: TrendingUp, color: 'text-purple-400', trend: '+240 today' },
            ].map((stat, i) => (
              <div key={i} className="rounded-3xl border border-white/5 bg-card p-6 hover:border-primary/20 transition-all group">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-2xl bg-white/5 ${stat.color} group-hover:scale-110 transition-transform`}>
                    <stat.icon className="h-6 w-6" />
                  </div>
                  <div className="flex items-center text-[10px] font-bold text-green-400 bg-green-400/10 px-2 py-1 rounded-lg">
                    <ArrowUpRight className="h-3 w-3 mr-1" />
                    {stat.trend.split(' ')[0]}
                  </div>
                </div>
                <p className="text-3xl font-bold text-white mb-1">{stat.value}</p>
                <p className="text-sm text-muted-foreground font-medium">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Jobs Table */}
          <div className="rounded-3xl border border-white/5 bg-card overflow-hidden shadow-2xl">
            <div className="p-8 border-b border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <h2 className="text-xl font-bold text-white">Your Job Postings</h2>
                <p className="text-sm text-muted-foreground mt-1">Manage and track your active opportunities.</p>
              </div>
              <div className="flex items-center space-x-3">
                <div className="relative flex-1 md:w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input 
                    type="text" 
                    placeholder="Search jobs..." 
                    className="bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-primary/50 transition-all text-white w-full"
                  />
                </div>
                <button className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-muted-foreground hover:text-white transition-all">
                  <Filter className="h-5 w-5" />
                </button>
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-xs font-semibold text-muted-foreground uppercase tracking-widest bg-white/[0.02]">
                    <th className="px-8 py-5">Position</th>
                    <th className="px-8 py-5">Status</th>
                    <th className="px-8 py-5">Applicants</th>
                    <th className="px-8 py-5">Posted Date</th>
                    <th className="px-8 py-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {loading ? (
                    Array.from({ length: 4 }).map((_, i) => (
                      <tr key={i} className="animate-pulse">
                        <td colSpan="5" className="px-8 py-8"><div className="h-4 bg-white/5 rounded w-full"></div></td>
                      </tr>
                    ))
                  ) : jobs.length > 0 ? (
                    jobs.map((job) => (
                      <tr key={job.id} className="group hover:bg-white/[0.01] transition-colors">
                        <td className="px-8 py-6">
                          <div className="flex items-center space-x-4">
                            <div className="h-12 w-12 rounded-2xl bg-secondary flex items-center justify-center border border-white/5 text-muted-foreground overflow-hidden">
                              {job.company_logo ? (
                                <img src={job.company_logo} alt={job.company_name} className="h-full w-full object-cover" />
                              ) : (
                                <Building2 className="h-6 w-6" />
                              )}
                            </div>
                            <div>
                              <p className="font-bold text-white group-hover:text-primary transition-colors">{job.job_title}</p>
                              <p className="text-xs text-muted-foreground mt-0.5 flex items-center">
                                <MapPin className="h-3 w-3 mr-1" /> {job.location}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-8 py-6">
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-green-400 bg-green-400/10 border border-green-400/20">
                            <div className="h-1.5 w-1.5 rounded-full bg-green-400 mr-2 animate-pulse"></div>
                            Active
                          </span>
                        </td>
                        <td className="px-8 py-6">
                          <div className="flex items-center space-x-2">
                            <div className="flex -space-x-2">
                              {[1, 2, 3].map(i => (
                                <div key={i} className="h-7 w-7 rounded-full bg-white/10 border-2 border-card flex items-center justify-center text-[10px] font-bold text-white">
                                  {i}
                                </div>
                              ))}
                            </div>
                            <span className="text-sm font-bold text-white">{job.applications.length}</span>
                          </div>
                        </td>
                        <td className="px-8 py-6">
                          <div className="flex items-center text-sm text-muted-foreground">
                            <Clock className="h-4 w-4 mr-2" />
                            {new Date(job.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                          </div>
                        </td>
                        <td className="px-8 py-6 text-right">
                          <div className="flex items-center justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Link 
                              to={`/job/${job.id}/applicants`}
                              className="p-2.5 rounded-xl bg-white/5 text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all"
                              title="View Applicants"
                            >
                              <Users className="h-4 w-4" />
                            </Link>
                            <Link 
                              to={`/job/${job.id}`}
                              className="p-2.5 rounded-xl bg-white/5 text-muted-foreground hover:text-white hover:bg-white/10 transition-all"
                              title="View Public Link"
                            >
                              <Eye className="h-4 w-4" />
                            </Link>
                            <Link 
                              to={`/edit-job/${job.id}`}
                              className="p-2.5 rounded-xl bg-white/5 text-muted-foreground hover:text-amber-400 hover:bg-amber-400/10 transition-all"
                              title="Edit Job"
                            >
                              <Edit2 className="h-4 w-4" />
                            </Link>
                            <button 
                              onClick={() => handleDeleteJob(job.id)}
                              className="p-2.5 rounded-xl bg-white/5 text-muted-foreground hover:text-red-400 hover:bg-red-400/10 transition-all"
                              title="Delete Job"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="px-8 py-24 text-center">
                        <div className="max-w-sm mx-auto">
                          <div className="h-20 w-20 bg-white/5 rounded-3xl flex items-center justify-center mx-auto mb-6">
                            <Briefcase className="h-10 w-10 text-muted-foreground" />
                          </div>
                          <h3 className="text-xl font-bold text-white mb-2">No job postings yet</h3>
                          <p className="text-muted-foreground mb-8">Start growing your team by posting your first job opportunity today.</p>
                          <Link to="/post-job" className="btn-primary inline-flex items-center px-8 py-3">
                            <Plus className="h-5 w-5 mr-2" /> Post Your First Job
                          </Link>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default RecruiterDashboard;
