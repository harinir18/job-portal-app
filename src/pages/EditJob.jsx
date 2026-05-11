import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-hot-toast';
import JobForm from '../components/jobs/JobForm';
import Sidebar from '../components/layout/Sidebar';

const EditJob = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    if (user) {
      fetchJob();
    }
  }, [id, user]);

  const fetchJob = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('jobs')
        .select('*')
        .eq('id', id)
        .eq('recruiter_id', user.id)
        .single();

      if (error) throw error;
      setJob(data);
    } catch (error) {
      console.error('Error:', error.message);
      toast.error('Failed to load job details');
      navigate('/recruiter-dashboard');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (formData) => {
    setUpdating(true);
    try {
      const { error } = await supabase
        .from('jobs')
        .update(formData)
        .eq('id', id)
        .eq('recruiter_id', user.id);

      if (error) throw error;
      toast.success('Job updated successfully!');
      navigate('/recruiter-dashboard');
    } catch (error) {
      toast.error(error.message);
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <main className="lg:pl-64 pt-20 pb-12 px-4 md:px-8 transition-all duration-300">
        <div className="mx-auto max-w-4xl">
          <button 
            onClick={() => navigate(-1)}
            className="mb-8 flex items-center space-x-2 text-muted-foreground hover:text-white transition-colors group"
          >
            <ChevronLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Dashboard</span>
          </button>

          <JobForm 
            initialData={job}
            onSubmit={handleUpdate}
            loading={updating}
            title="Edit Job Posting"
            buttonText="Save Changes"
          />
        </div>
      </main>
    </div>
  );
};

export default EditJob;
