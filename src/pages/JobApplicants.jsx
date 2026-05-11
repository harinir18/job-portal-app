import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Users, Mail, FileText, CheckCircle2, 
  XCircle, ChevronLeft, Loader2, ExternalLink,
  MessageSquare, User
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-hot-toast';
import Sidebar from '../components/layout/Sidebar';

const JobApplicants = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [applicants, setApplicants] = useState([]);
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchJobAndApplicants();
    }
  }, [id, user]);

  const fetchJobAndApplicants = async () => {
    try {
      setLoading(true);
      
      // Fetch job details to verify ownership
      const { data: jobData, error: jobError } = await supabase
        .from('jobs')
        .select('*')
        .eq('id', id)
        .eq('recruiter_id', user.id)
        .single();

      if (jobError) throw jobError;
      setJob(jobData);

      // Fetch applications for this job
      const { data, error } = await supabase
        .from('applications')
        .select(`
          *,
          profiles:applicant_id (
            full_name,
            email,
            id
          )
        `)
        .eq('job_id', id)
        .order('applied_at', { ascending: false });

      if (error) throw error;
      setApplicants(data || []);
    } catch (error) {
      console.error('Error:', error.message);
      toast.error('Failed to load applicants');
      navigate('/recruiter-dashboard');
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (applicationId, status) => {
    try {
      const { error } = await supabase
        .from('applications')
        .update({ status })
        .eq('id', applicationId);

      if (error) throw error;
      
      toast.success(`Application ${status}`);
      setApplicants(applicants.map(app => 
        app.id === applicationId ? { ...app, status } : app
      ));
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <main className="lg:pl-64 pt-20 pb-12 px-4 md:px-8">
        <div className="mx-auto max-w-7xl">
          <button 
            onClick={() => navigate('/recruiter-dashboard')}
            className="mb-8 flex items-center space-x-2 text-muted-foreground hover:text-white transition-colors"
          >
            <ChevronLeft className="h-5 w-5" />
            <span>Back to Dashboard</span>
          </button>

          <header className="mb-10">
            <h1 className="text-3xl font-bold text-white mb-2">Applicants for <span className="text-primary">{job?.job_title}</span></h1>
            <p className="text-muted-foreground">Review and manage candidates who applied for this position.</p>
          </header>

          <div className="grid grid-cols-1 gap-6">
            {loading ? (
              Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="h-32 rounded-3xl bg-card border border-white/5 animate-pulse"></div>
              ))
            ) : applicants.length > 0 ? (
              applicants.map((app) => (
                <div key={app.id} className="group rounded-3xl border border-white/5 bg-card p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-primary/30 transition-all">
                  <div className="flex items-center space-x-4">
                    <div className="h-14 w-14 rounded-2xl bg-secondary flex items-center justify-center border border-white/5 text-muted-foreground">
                      <User className="h-8 w-8" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">{app.profiles.full_name}</h3>
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground mt-1">
                        <div className="flex items-center space-x-1">
                          <Mail className="h-4 w-4" />
                          <span>{app.profiles.email}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <FileText className="h-4 w-4" />
                          <span className="text-primary hover:underline cursor-pointer">View Resume</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <div className={`px-4 py-1.5 rounded-xl text-xs font-bold border flex items-center space-x-2 ${
                      app.status === 'accepted' ? 'text-green-400 bg-green-400/10 border-green-400/20' :
                      app.status === 'rejected' ? 'text-red-400 bg-red-400/10 border-red-400/20' :
                      'text-amber-400 bg-amber-400/10 border-amber-400/20'
                    }`}>
                      <div className={`h-2 w-2 rounded-full ${
                        app.status === 'accepted' ? 'bg-green-400' :
                        app.status === 'rejected' ? 'bg-red-400' : 'bg-amber-400'
                      }`}></div>
                      <span>{app.status.toUpperCase()}</span>
                    </div>

                    <div className="h-8 w-[1px] bg-white/5 hidden md:block mx-2"></div>

                    <button 
                      onClick={() => updateStatus(app.id, 'accepted')}
                      className="p-2.5 rounded-xl bg-green-500/10 text-green-500 border border-green-500/20 hover:bg-green-500 hover:text-white transition-all"
                      title="Shortlist/Accept"
                    >
                      <CheckCircle2 className="h-5 w-5" />
                    </button>
                    <button 
                      onClick={() => updateStatus(app.id, 'rejected')}
                      className="p-2.5 rounded-xl bg-red-500/10 text-red-500 border border-red-500/20 hover:bg-red-500 hover:text-white transition-all"
                      title="Reject"
                    >
                      <XCircle className="h-5 w-5" />
                    </button>
                    <button className="p-2.5 rounded-xl bg-white/5 text-muted-foreground border border-white/5 hover:text-white transition-all">
                      <MessageSquare className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-20 text-center rounded-3xl border border-dashed border-white/10">
                <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white">No applicants yet</h3>
                <p className="text-muted-foreground">Applications will appear here once candidates apply for this job.</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default JobApplicants;
