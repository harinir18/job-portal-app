import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-hot-toast';
import JobForm from '../components/jobs/JobForm';
import Sidebar from '../components/layout/Sidebar';

const PostJob = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (formData) => {
    if (!user) return;
    
    setLoading(true);
    try {
      const { error } = await supabase
        .from('jobs')
        .insert([
          { 
            ...formData,
            recruiter_id: user.id
          }
        ]);

      if (error) throw error;
      toast.success('Job posted successfully!');
      navigate('/recruiter-dashboard');
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <main className="lg:pl-64 pt-20 pb-12 px-4 md:px-8">
        <div className="mx-auto max-w-4xl">
          <button 
            onClick={() => navigate(-1)}
            className="mb-8 flex items-center space-x-2 text-muted-foreground hover:text-white transition-colors group"
          >
            <ChevronLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Dashboard</span>
          </button>

          <JobForm 
            onSubmit={handleSubmit}
            loading={loading}
            title="Post a New Job"
            buttonText="Post Job Opening"
          />
        </div>
      </main>
    </div>
  );
};

export default PostJob;
