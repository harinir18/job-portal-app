import React, { useState, useEffect } from 'react';
import { 
  Briefcase, MapPin, DollarSign, Building2, 
  FileText, Plus, X, Loader2, ArrowRight,
  ChevronLeft, Award, Globe, Link2
} from 'lucide-react';
import { toast } from 'react-hot-toast';

const JobForm = ({ initialData, onSubmit, loading, title, buttonText }) => {
  const [formData, setFormData] = useState({
    job_title: '',
    company_name: '',
    company_logo: '',
    location: '',
    salary: '',
    job_type: 'Full-time',
    experience_level: 'Entry Level',
    description: '',
    skills_required: []
  });
  const [currentSkill, setCurrentSkill] = useState('');

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

  const handleAddSkill = (e) => {
    e.preventDefault();
    if (currentSkill.trim() && !formData.skills_required.includes(currentSkill.trim())) {
      setFormData({
        ...formData,
        skills_required: [...formData.skills_required, currentSkill.trim()]
      });
      setCurrentSkill('');
    }
  };

  const removeSkill = (skillToRemove) => {
    setFormData({
      ...formData,
      skills_required: formData.skills_required.filter(skill => skill !== skillToRemove)
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.skills_required.length === 0) {
      toast.error('Please add at least one skill');
      return;
    }
    onSubmit(formData);
  };

  return (
    <div className="rounded-3xl border border-white/5 bg-card p-8 shadow-2xl">
      <h2 className="text-2xl font-bold text-white mb-8">{title}</h2>
      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">Job Title</label>
            <div className="relative">
              <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <input
                type="text"
                required
                value={formData.job_title}
                onChange={(e) => setFormData({ ...formData, job_title: e.target.value })}
                className="input-field pl-11"
                placeholder="e.g. Senior Frontend Engineer"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">Company Name</label>
            <div className="relative">
              <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <input
                type="text"
                required
                value={formData.company_name}
                onChange={(e) => setFormData({ ...formData, company_name: e.target.value })}
                className="input-field pl-11"
                placeholder="e.g. Google"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">Company Logo URL</label>
            <div className="relative">
              <Link2 className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <input
                type="url"
                value={formData.company_logo}
                onChange={(e) => setFormData({ ...formData, company_logo: e.target.value })}
                className="input-field pl-11"
                placeholder="https://example.com/logo.png"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">Location</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <input
                type="text"
                required
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="input-field pl-11"
                placeholder="e.g. Remote / New York, NY"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">Salary Range</label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <input
                type="text"
                required
                value={formData.salary}
                onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
                className="input-field pl-11"
                placeholder="e.g. $120k - $150k"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">Experience Level</label>
            <div className="relative">
              <Award className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <select
                value={formData.experience_level}
                onChange={(e) => setFormData({ ...formData, experience_level: e.target.value })}
                className="input-field pl-11 appearance-none cursor-pointer"
              >
                <option value="Entry Level">Entry Level</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Senior">Senior</option>
                <option value="Lead / Manager">Lead / Manager</option>
              </select>
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-muted-foreground mb-2">Job Type</label>
          <div className="flex flex-wrap gap-3">
            {['Full-time', 'Part-time', 'Contract', 'Remote', 'Internship'].map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setFormData({ ...formData, job_type: type })}
                className={`px-4 py-2 rounded-xl border text-sm font-medium transition-all ${
                  formData.job_type === type
                    ? 'bg-primary border-primary text-white shadow-lg shadow-primary/20'
                    : 'bg-white/5 border-white/5 text-muted-foreground hover:bg-white/10'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-muted-foreground mb-2">Job Description</label>
          <div className="relative">
            <FileText className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
            <textarea
              required
              rows={8}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="input-field pl-11 py-3 min-h-[200px] leading-relaxed"
              placeholder="Describe the role, responsibilities, and requirements..."
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-muted-foreground mb-2">Required Skills</label>
          <div className="flex gap-2 mb-4">
            <input
              type="text"
              value={currentSkill}
              onChange={(e) => setCurrentSkill(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAddSkill(e)}
              className="input-field"
              placeholder="Add a skill (e.g. React, Node.js)"
            />
            <button
              type="button"
              onClick={handleAddSkill}
              className="px-6 bg-primary text-white rounded-xl hover:bg-primary/90 transition-all font-medium"
            >
              Add
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {formData.skills_required.map((skill, index) => (
              <span key={index} className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-sm font-medium group hover:border-primary/50 transition-all">
                <span>{skill}</span>
                <button type="button" onClick={() => removeSkill(skill)} className="text-muted-foreground hover:text-red-400">
                  <X className="h-4 w-4" />
                </button>
              </span>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full btn-primary h-14 flex items-center justify-center space-x-3 text-lg font-bold"
        >
          {loading ? (
            <Loader2 className="h-6 w-6 animate-spin" />
          ) : (
            <>
              <span>{buttonText}</span>
              <ArrowRight className="h-6 w-6" />
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default JobForm;
