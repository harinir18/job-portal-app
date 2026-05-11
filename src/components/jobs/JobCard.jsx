import React from 'react';
import { MapPin, Briefcase, DollarSign, Clock, ChevronRight, Bookmark, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatDistanceToNow } from 'date-fns';

const JobCard = ({ job, isSaved, onToggleSave }) => {
  return (
    <div className="group relative overflow-hidden rounded-3xl border border-white/5 bg-card p-6 transition-all hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/5 hover:-translate-y-1 duration-300">
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center space-x-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary border border-white/5 overflow-hidden group-hover:scale-105 transition-transform">
            {job.company_logo ? (
              <img src={job.company_logo} alt={job.company_name} className="h-full w-full object-cover" />
            ) : (
              <Briefcase className="h-7 w-7 text-muted-foreground" />
            )}
          </div>
          <div>
            <Link to={`/job/${job.id}`}>
              <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors line-clamp-1">{job.job_title}</h3>
            </Link>
            <p className="text-sm text-muted-foreground font-medium mt-0.5">{job.company_name}</p>
          </div>
        </div>
        <button 
          onClick={(e) => {
            e.preventDefault();
            onToggleSave?.(job.id);
          }}
          className={`p-2.5 rounded-xl border transition-all ${
            isSaved 
              ? 'bg-primary border-primary text-white shadow-lg shadow-primary/20' 
              : 'bg-white/5 border-white/5 text-muted-foreground hover:text-white hover:bg-white/10'
          }`}
        >
          <Bookmark className={`h-5 w-5 ${isSaved ? 'fill-current' : ''}`} />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-y-4 gap-x-2 mb-6">
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <div className="p-1.5 rounded-lg bg-white/5">
            <MapPin className="h-3.5 w-3.5" />
          </div>
          <span className="truncate">{job.location}</span>
        </div>
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <div className="p-1.5 rounded-lg bg-white/5">
            <DollarSign className="h-3.5 w-3.5" />
          </div>
          <span className="truncate">{job.salary}</span>
        </div>
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <div className="p-1.5 rounded-lg bg-white/5">
            <Clock className="h-3.5 w-3.5" />
          </div>
          <span className="truncate">{formatDistanceToNow(new Date(job.created_at), { addSuffix: true })}</span>
        </div>
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <div className="p-1.5 rounded-lg bg-white/5">
            <Award className="h-3.5 w-3.5" />
          </div>
          <span className="truncate">{job.experience_level || 'Not specified'}</span>
        </div>
      </div>

      <div className="flex items-center justify-between pt-6 border-t border-white/5">
        <div className="flex flex-wrap gap-2">
          <span className="rounded-lg bg-primary/10 px-2.5 py-1 text-[10px] font-bold text-primary border border-primary/20">
            {job.job_type}
          </span>
          {job.skills_required?.slice(0, 2).map((skill, index) => (
            <span key={index} className="rounded-lg bg-white/5 px-2.5 py-1 text-[10px] font-medium text-muted-foreground border border-white/5">
              {skill}
            </span>
          ))}
        </div>
        <Link 
          to={`/job/${job.id}`}
          className="flex items-center space-x-1 text-sm font-bold text-primary hover:text-white transition-colors group/btn"
        >
          <span>View Details</span>
          <ChevronRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
};

export default JobCard;
