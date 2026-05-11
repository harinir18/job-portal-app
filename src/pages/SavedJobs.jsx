import React, { useEffect, useState } from 'react';
import { Bookmark, Briefcase, Loader2, ChevronRight, Search, Trash2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import JobCard from '../components/jobs/JobCard';

const SavedJobs = () => {
  const { user } = useAuth();
  const [savedJobs, setSavedJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchSavedJobs();
    }
  }, [user]);

  const fetchSavedJobs = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('saved_jobs')
        .select(`
          *,
          jobs (*)
        `)
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setSavedJobs(data || []);
    } catch (error) {
      console.error('Error:', error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (jobId) => {
    try {
      const { error } = await supabase
        .from('saved_jobs')
        .delete()
        .eq('user_id', user.id)
        .eq('job_id', jobId);

      if (error) throw error;
      toast.success('Job removed from saved list');
      setSavedJobs(savedJobs.filter(item => item.job_id !== jobId));
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="min-h-screen bg-background py-12 px-4 md:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-12">
          <div className="flex items-center space-x-4 mb-4">
            <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
              <Bookmark className="h-6 w-6 fill-current" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">Saved Jobs</h1>
              <p className="text-muted-foreground">Keep track of the opportunities you're interested in.</p>
            </div>
          </div>
        </header>

        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="h-10 w-10 animate-spin text-primary" />
          </div>
        ) : savedJobs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedJobs.map((item) => (
              <JobCard 
                key={item.id} 
                job={item.jobs} 
                isSaved={true} 
                onToggleSave={() => handleRemove(item.job_id)} 
              />
            ))}
          </div>
        ) : (
          <div className="py-24 text-center rounded-3xl border border-dashed border-white/10 bg-white/[0.01]">
            <div className="h-20 w-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
              <Bookmark className="h-10 w-10 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">No saved jobs</h3>
            <p className="text-muted-foreground mb-8 max-w-sm mx-auto">You haven't saved any job postings yet. Browse jobs and click the bookmark icon to save them.</p>
            <Link to="/" className="btn-primary inline-flex items-center px-8 py-3">
              <Search className="h-4 w-4 mr-2" />
              Browse Jobs
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default SavedJobs;
