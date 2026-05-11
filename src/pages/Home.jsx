import React, { useState, useEffect } from 'react';
import { Search, MapPin, Briefcase, Filter, ChevronDown, Sparkles, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';
import JobCard from '../components/jobs/JobCard';
import JobFilters from '../components/jobs/JobFilters';
import { toast } from 'react-hot-toast';

const Home = () => {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [savedJobIds, setSavedJobIds] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    location: '',
    job_type: [],
    experience_level: []
  });

  useEffect(() => {
    fetchJobs();
    if (user) {
      fetchSavedJobIds();
    }
  }, [user]);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('jobs')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setJobs(data || []);
    } catch (error) {
      console.error('Error:', error.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchSavedJobIds = async () => {
    try {
      const { data, error } = await supabase
        .from('saved_jobs')
        .select('job_id')
        .eq('user_id', user.id);

      if (error) throw error;
      setSavedJobIds(new Set(data.map(item => item.job_id)));
    } catch (error) {
      console.error('Error fetching saved jobs:', error.message);
    }
  };

  const toggleSaveJob = async (jobId) => {
    if (!user) {
      toast.error('Please sign in to save jobs');
      return;
    }

    const isSaved = savedJobIds.has(jobId);
    try {
      if (isSaved) {
        await supabase.from('saved_jobs').delete().eq('user_id', user.id).eq('job_id', jobId);
        setSavedJobIds(prev => {
          const next = new Set(prev);
          next.delete(jobId);
          return next;
        });
        toast.success('Job removed');
      } else {
        await supabase.from('saved_jobs').insert([{ user_id: user.id, job_id: jobId }]);
        setSavedJobIds(prev => new Set(prev).add(jobId));
        toast.success('Job saved');
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.job_title?.toLowerCase().includes(filters.search.toLowerCase()) || 
                         job.company_name?.toLowerCase().includes(filters.search.toLowerCase());
    const matchesLocation = job.location?.toLowerCase().includes(filters.location.toLowerCase());
    const matchesType = filters.job_type.length === 0 || filters.job_type.includes(job.job_type);
    const matchesExp = filters.experience_level.length === 0 || filters.experience_level.includes(job.experience_level);
    
    return matchesSearch && matchesLocation && matchesType && matchesExp;
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-24 pb-40">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 -left-4 w-96 h-96 bg-primary/20 rounded-full blur-[128px] animate-pulse"></div>
          <div className="absolute bottom-0 -right-4 w-96 h-96 bg-blue-600/10 rounded-full blur-[128px]"></div>
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center space-x-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-bold text-primary backdrop-blur-md mb-10 tracking-widest uppercase">
              <Sparkles className="h-4 w-4" />
              <span>Explore 2,500+ New Opportunities</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-black tracking-tight text-white mb-8 leading-[0.9]">
              Find Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-400 to-indigo-500">Dream Career</span>
            </h1>
            <p className="mx-auto max-w-2xl text-xl text-muted-foreground mb-16 leading-relaxed">
              Connect with top companies and startups. Our AI-powered platform matches your skills with the perfect role.
            </p>
          </motion.div>

          {/* Search Bar */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mx-auto max-w-5xl"
          >
            <div className="flex flex-col md:flex-row items-center gap-3 rounded-[32px] bg-white p-3 shadow-2xl shadow-primary/10 group focus-within:shadow-primary/20 transition-all">
              <div className="flex w-full items-center px-6 py-4 text-gray-900 border-b md:border-b-0 md:border-r border-gray-100">
                <Search className="h-6 w-6 text-primary mr-4" />
                <input 
                  type="text" 
                  placeholder="Job title, keywords, or company"
                  value={filters.search}
                  onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
                  className="w-full bg-transparent outline-none placeholder:text-gray-400 font-medium text-lg"
                />
              </div>
              <div className="flex w-full items-center px-6 py-4 text-gray-900">
                <MapPin className="h-6 w-6 text-primary mr-4" />
                <input 
                  type="text" 
                  placeholder="Location or Remote"
                  value={filters.location}
                  onChange={(e) => setFilters(prev => ({ ...prev, location: e.target.value }))}
                  className="w-full bg-transparent outline-none placeholder:text-gray-400 font-medium text-lg"
                />
              </div>
              <button className="w-full md:w-auto px-10 py-5 bg-primary text-white rounded-[24px] font-black text-lg hover:bg-primary/90 transition-all shadow-xl shadow-primary/30 active:scale-95">
                Search
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-32">
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-80 shrink-0">
            <JobFilters 
              filters={filters} 
              setFilters={setFilters} 
              onClear={() => setFilters({ search: '', location: '', job_type: [], experience_level: [] })} 
            />
          </aside>

          {/* Job Listings */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-10">
              <div>
                <h2 className="text-3xl font-black text-white italic">HOT JOBS</h2>
                <p className="text-muted-foreground text-sm font-bold mt-1 uppercase tracking-widest">{filteredJobs.length} Positions Available</p>
              </div>
              <div className="flex items-center space-x-3 text-sm font-bold text-white bg-white/5 px-4 py-2 rounded-xl border border-white/10 cursor-pointer hover:bg-white/10 transition-all">
                <span>Newest First</span>
                <ChevronDown className="h-4 w-4 text-primary" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <AnimatePresence mode='popLayout'>
                {loading ? (
                  Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} className="h-64 rounded-[32px] bg-card border border-white/5 animate-pulse shadow-inner"></div>
                  ))
                ) : filteredJobs.length > 0 ? (
                  filteredJobs.map((job, index) => (
                    <motion.div
                      key={job.id}
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                    >
                      <JobCard 
                        job={job} 
                        isSaved={savedJobIds.has(job.id)}
                        onToggleSave={toggleSaveJob}
                      />
                    </motion.div>
                  ))
                ) : (
                  <div className="col-span-full py-32 text-center rounded-[40px] border-2 border-dashed border-white/5 bg-white/[0.01]">
                    <div className="h-24 w-24 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-8">
                      <Briefcase className="h-12 w-12 text-muted-foreground" />
                    </div>
                    <h3 className="text-2xl font-black text-white mb-3">No matches found</h3>
                    <p className="text-muted-foreground max-w-md mx-auto font-medium">Try broadening your search or clearing some filters to see more opportunities.</p>
                  </div>
                )}
              </AnimatePresence>
            </div>
            
            {/* Pagination Placeholder */}
            {filteredJobs.length > 0 && (
              <div className="mt-16 flex justify-center">
                <button className="px-8 py-3 bg-white/5 border border-white/10 text-white rounded-xl font-bold hover:bg-white/10 transition-all uppercase text-xs tracking-widest">
                  Load More Jobs
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
