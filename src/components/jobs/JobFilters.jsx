import React from 'react';
import { Filter, X, Briefcase, MapPin, Award, Search } from 'lucide-react';

const JobFilters = ({ filters, setFilters, onClear }) => {
  const jobTypes = ['Full-time', 'Part-time', 'Contract', 'Remote', 'Internship'];
  const experienceLevels = ['Entry Level', 'Intermediate', 'Senior', 'Lead / Manager'];

  const toggleFilter = (category, value) => {
    setFilters(prev => {
      const current = prev[category] || [];
      const updated = current.includes(value)
        ? current.filter(v => v !== value)
        : [...current, value];
      return { ...prev, [category]: updated };
    });
  };

  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-white/5 bg-card p-6 shadow-xl">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-bold text-white flex items-center">
            <Filter className="h-4 w-4 mr-2 text-primary" />
            Filters
          </h3>
          <button 
            onClick={onClear}
            className="text-xs font-medium text-muted-foreground hover:text-primary transition-colors"
          >
            Clear All
          </button>
        </div>

        {/* Search Input for Mobile/Sidebar if needed */}
        <div className="mb-8 lg:hidden">
          <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-3 block">Search Title</label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search jobs..."
              value={filters.search || ''}
              onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-sm text-white focus:border-primary/50 transition-all"
            />
          </div>
        </div>

        {/* Job Type */}
        <div className="mb-8">
          <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-4 block">Job Type</label>
          <div className="space-y-3">
            {jobTypes.map((type) => (
              <label key={type} className="flex items-center group cursor-pointer">
                <div className="relative flex items-center">
                  <input 
                    type="checkbox" 
                    className="sr-only" 
                    checked={filters.job_type?.includes(type)}
                    onChange={() => toggleFilter('job_type', type)}
                  />
                  <div className={`h-5 w-5 rounded-lg border transition-all ${
                    filters.job_type?.includes(type) 
                      ? 'bg-primary border-primary' 
                      : 'bg-white/5 border-white/10 group-hover:border-primary/50'
                  }`}>
                    {filters.job_type?.includes(type) && (
                      <svg className="h-5 w-5 text-white p-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                </div>
                <span className={`ml-3 text-sm transition-colors ${
                  filters.job_type?.includes(type) ? 'text-white font-medium' : 'text-muted-foreground group-hover:text-white'
                }`}>
                  {type}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Experience Level */}
        <div>
          <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-4 block">Experience Level</label>
          <div className="space-y-3">
            {experienceLevels.map((level) => (
              <label key={level} className="flex items-center group cursor-pointer">
                <div className="relative flex items-center">
                  <input 
                    type="checkbox" 
                    className="sr-only" 
                    checked={filters.experience_level?.includes(level)}
                    onChange={() => toggleFilter('experience_level', level)}
                  />
                  <div className={`h-5 w-5 rounded-lg border transition-all ${
                    filters.experience_level?.includes(level) 
                      ? 'bg-primary border-primary' 
                      : 'bg-white/5 border-white/10 group-hover:border-primary/50'
                  }`}>
                    {filters.experience_level?.includes(level) && (
                      <svg className="h-5 w-5 text-white p-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                </div>
                <span className={`ml-3 text-sm transition-colors ${
                  filters.experience_level?.includes(level) ? 'text-white font-medium' : 'text-muted-foreground group-hover:text-white'
                }`}>
                  {level}
                </span>
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Promotion Card */}
      <div className="rounded-3xl bg-gradient-to-br from-primary/20 to-blue-600/10 border border-primary/20 p-6 shadow-lg shadow-primary/5">
        <div className="h-10 w-10 bg-primary rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-primary/20">
          <Award className="h-6 w-6 text-white" />
        </div>
        <h3 className="font-bold text-white mb-2">Get personalized jobs</h3>
        <p className="text-xs text-muted-foreground leading-relaxed mb-4">Complete your profile to receive matching job alerts.</p>
        <button className="w-full py-2.5 bg-white text-black rounded-xl text-xs font-bold hover:bg-gray-200 transition-all">
          Complete Profile
        </button>
      </div>
    </div>
  );
};

export default JobFilters;
