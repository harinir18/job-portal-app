import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  MapPin, Briefcase, DollarSign, Clock, Calendar, 
  ChevronLeft, Share2, Bookmark, Send, Loader2,
  CheckCircle2, Building2, Globe, Users, Award, 
  Sparkles, CheckCircle
} from 'lucide-react';
import { motion } from 'framer-motion';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';
import { formatDistanceToNow } from 'date-fns';
import { toast } from 'react-hot-toast';

const JobDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, profile } = useAuth();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [hasApplied, setHasApplied] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    fetchJobDetails();
    if (user) {
      checkIfApplied();
      checkIfSaved();
    }
  }, [id, user]);

  const fetchJobDetails = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('jobs')
        .select('*')
        .eq('id', id)
        .single();

      if (error) throw error;
      setJob(data);
    } catch (error) {
      console.error('Error:', error.message);
      toast.error('Job not found');
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  const checkIfApplied = async () => {
    try {
      const { data } = await supabase
        .from('applications')
        .select('id')
        .eq('job_id', id)
        .eq('applicant_id', user.id)
        .maybeSingle();

      if (data) setHasApplied(true);
    } catch (error) {
      console.error('Error checking application:', error.message);
    }
  };

  const checkIfSaved = async () => {
    try {
      const { data } = await supabase
        .from('saved_jobs')
        .select('id')
        .eq('job_id', id)
        .eq('user_id', user.id)
        .maybeSingle();

      if (data) setIsSaved(true);
    } catch (error) {
      console.error('Error checking saved status:', error.message);
    }
  };

  const handleApply = async () => {
    if (!user) {
      toast.error('Please sign in to apply');
      navigate('/login');
      return;
    }

    if (profile?.role !== 'seeker') {
      toast.error('Only job seekers can apply for jobs');
      return;
    }

    setApplying(true);
    try {
      const { error } = await supabase
        .from('applications')
        .insert([{ job_id: id, applicant_id: user.id }]);

      if (error) throw error;
      toast.success('Application submitted successfully!');
      setHasApplied(true);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setApplying(false);
    }
  };

  const handleToggleSave = async () => {
    if (!user) {
      toast.error('Please sign in to save jobs');
      navigate('/login');
      return;
    }

    try {
      if (isSaved) {
        await supabase.from('saved_jobs').delete().eq('user_id', user.id).eq('job_id', id);
        setIsSaved(false);
        toast.success('Job removed from saved list');
      } else {
        await supabase.from('saved_jobs').insert([{ user_id: user.id, job_id: id }]);
        setIsSaved(true);
        toast.success('Job saved successfully!');
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  if (!job) return null;

  return (
    <div className="min-h-screen bg-background pb-32">
      {/* Dynamic Header Banner */}
      <div className="h-64 w-full bg-gradient-to-br from-primary/30 via-blue-900/20 to-background border-b border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 w-40 h-40 bg-primary rounded-full blur-[100px]"></div>
          <div className="absolute bottom-10 right-10 w-40 h-40 bg-blue-600 rounded-full blur-[100px]"></div>
        </div>
      </div>
      
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="-mt-24 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 bg-card border border-white/5 rounded-[40px] p-8 md:p-12 shadow-2xl">
            <div className="flex flex-col md:flex-row md:items-center gap-8">
              <div className="h-32 w-32 rounded-[32px] bg-secondary border-4 border-background p-2 shadow-2xl shrink-0 overflow-hidden">
                {job.company_logo ? (
                  <img src={job.company_logo} alt={job.company_name} className="h-full w-full object-cover rounded-[24px]" />
                ) : (
                  <div className="h-full w-full flex items-center justify-center bg-white/5 rounded-[24px]">
                    <Building2 className="h-14 w-14 text-muted-foreground" />
                  </div>
                )}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="px-4 py-1 rounded-full bg-primary/10 text-primary text-xs font-black uppercase tracking-widest border border-primary/20">
                    {job.job_type}
                  </span>
                  <span className="px-4 py-1 rounded-full bg-white/5 text-muted-foreground text-xs font-black uppercase tracking-widest border border-white/10">
                    {job.experience_level}
                  </span>
                </div>
                <h1 className="text-4xl md:text-5xl font-black text-white mb-4 leading-none">{job.job_title}</h1>
                <div className="flex flex-wrap items-center gap-6 text-muted-foreground font-bold">
                  <div className="flex items-center space-x-2">
                    <Building2 className="h-5 w-5 text-primary" />
                    <span className="text-white">{job.company_name}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-5 w-5 text-primary" />
                    <span>{job.location}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="h-5 w-5 text-primary" />
                    <span>Posted {formatDistanceToNow(new Date(job.created_at), { addSuffix: true })}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <button 
                onClick={handleToggleSave}
                className={`p-4 rounded-2xl border transition-all ${
                  isSaved 
                    ? 'bg-primary border-primary text-white shadow-xl shadow-primary/20' 
                    : 'bg-white/5 border-white/10 text-muted-foreground hover:text-white hover:bg-white/10'
                }`}
              >
                <Bookmark className={`h-6 w-6 ${isSaved ? 'fill-current' : ''}`} />
              </button>
              {hasApplied ? (
                <div className="flex-1 md:flex-none py-4 px-10 bg-green-500/10 text-green-500 border border-green-500/20 rounded-2xl font-black uppercase tracking-widest flex items-center justify-center space-x-3">
                  <CheckCircle className="h-6 w-6" />
                  <span>Applied</span>
                </div>
              ) : (
                <button 
                  onClick={handleApply}
                  disabled={applying}
                  className="flex-1 md:flex-none btn-primary py-4 px-10 rounded-2xl font-black uppercase tracking-widest text-lg shadow-xl shadow-primary/30 flex items-center justify-center space-x-3"
                >
                  {applying ? <Loader2 className="h-6 w-6 animate-spin" /> : <Send className="h-6 w-6" />}
                  <span>Apply Now</span>
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            <section className="rounded-[40px] border border-white/5 bg-card p-10 md:p-12 shadow-xl">
              <h2 className="text-2xl font-black text-white mb-8 flex items-center uppercase tracking-widest italic">
                <Sparkles className="h-6 w-6 mr-3 text-primary" />
                Job Description
              </h2>
              <div className="prose prose-invert max-w-none text-muted-foreground leading-loose whitespace-pre-wrap font-medium text-lg">
                {job.description}
              </div>
            </section>

            <section className="rounded-[40px] border border-white/5 bg-card p-10 md:p-12 shadow-xl">
              <h2 className="text-2xl font-black text-white mb-8 flex items-center uppercase tracking-widest italic">
                <Award className="h-6 w-6 mr-3 text-primary" />
                Required Expertise
              </h2>
              <div className="flex flex-wrap gap-4">
                {job.skills_required?.map((skill, index) => (
                  <div key={index} className="px-6 py-3 rounded-2xl bg-white/5 border border-white/10 text-white font-bold hover:border-primary/50 transition-all cursor-default">
                    {skill}
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar Info */}
          <div className="space-y-8">
            <section className="rounded-[40px] border border-white/5 bg-card p-10 shadow-xl">
              <h3 className="text-xl font-black text-white mb-8 uppercase tracking-widest italic">Overview</h3>
              <div className="space-y-8">
                {[
                  { label: 'Offered Salary', value: job.salary, icon: DollarSign },
                  { label: 'Job Location', value: job.location, icon: MapPin },
                  { label: 'Experience', value: job.experience_level, icon: Award },
                  { label: 'Work Type', value: job.job_type, icon: Briefcase },
                ].map((item, i) => (
                  <div key={i} className="flex items-start space-x-5">
                    <div className="p-3 rounded-2xl bg-primary/10 text-primary shadow-inner">
                      <item.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] font-black mb-1">{item.label}</p>
                      <p className="text-lg text-white font-bold">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-[40px] border border-white/5 bg-card p-10 shadow-xl overflow-hidden relative group">
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <Building2 className="h-20 w-20" />
              </div>
              <h3 className="text-xl font-black text-white mb-8 uppercase tracking-widest italic">The Company</h3>
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="h-12 w-12 rounded-xl bg-secondary flex items-center justify-center border border-white/5 font-black text-primary">
                    {job.company_name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-lg text-white font-bold">{job.company_name}</p>
                    <Link to="#" className="text-sm text-primary hover:underline font-bold">Visit Website</Link>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground font-medium leading-relaxed">
                  Join a fast-growing team dedicated to innovation and excellence in their field.
                </p>
                <div className="flex items-center space-x-3 pt-4">
                  <div className="flex -space-x-2">
                    {[1,2,3].map(i => <div key={i} className="h-8 w-8 rounded-full bg-white/10 border-2 border-card"></div>)}
                  </div>
                  <span className="text-xs text-muted-foreground font-bold italic">500+ Hires this year</span>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;
