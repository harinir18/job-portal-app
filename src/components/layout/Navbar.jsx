import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Briefcase, LogOut, User, Menu, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
  const { user, profile, signOut } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = React.useState(false);

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/5 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary shadow-lg shadow-primary/20">
                <Briefcase className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">Hire<span className="text-primary">Vision</span></span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <Link to="/" className="text-muted-foreground hover:text-white px-3 py-2 text-sm font-medium transition-colors">Find Jobs</Link>
              {user && (
                <>
                  <Link 
                    to={profile?.role === 'recruiter' ? '/recruiter-dashboard' : '/seeker-dashboard'} 
                    className="text-muted-foreground hover:text-white px-3 py-2 text-sm font-medium transition-colors"
                  >
                    Dashboard
                  </Link>
                  {profile?.role === 'seeker' && (
                    <Link to="/saved-jobs" className="text-muted-foreground hover:text-white px-3 py-2 text-sm font-medium transition-colors">Saved Jobs</Link>
                  )}
                  {profile?.role === 'recruiter' && (
                    <Link to="/post-job" className="text-muted-foreground hover:text-white px-3 py-2 text-sm font-medium transition-colors">Post a Job</Link>
                  )}
                </>
              )}
            </div>
          </div>

          <div className="hidden md:block">
            <div className="flex items-center space-x-4">
              {user ? (
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2 text-sm font-medium text-white">
                    <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center border border-white/10">
                      <User className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <span>{profile?.full_name || user.email}</span>
                  </div>
                  <button
                    onClick={handleSignOut}
                    className="flex items-center space-x-1 text-muted-foreground hover:text-red-400 transition-colors text-sm font-medium"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Logout</span>
                  </button>
                </div>
              ) : (
                <div className="flex items-center space-x-4">
                  <Link to="/login" className="text-muted-foreground hover:text-white text-sm font-medium transition-colors">Sign In</Link>
                  <Link to="/register" className="btn-primary">Get Started</Link>
                </div>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center rounded-md p-2 text-muted-foreground hover:bg-secondary hover:text-white transition-colors"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-white/5 bg-background px-2 pt-2 pb-3 space-y-1 sm:px-3">
          <Link to="/" className="block text-muted-foreground hover:text-white px-3 py-2 text-base font-medium">Find Jobs</Link>
          {user ? (
            <>
              <Link 
                to={profile?.role === 'recruiter' ? '/recruiter-dashboard' : '/seeker-dashboard'} 
                className="block text-muted-foreground hover:text-white px-3 py-2 text-base font-medium"
              >
                Dashboard
              </Link>
              <button
                onClick={handleSignOut}
                className="flex w-full items-center space-x-2 text-muted-foreground hover:text-red-400 px-3 py-2 text-base font-medium"
              >
                <LogOut className="h-5 w-5" />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <div className="space-y-2 px-3 py-2">
              <Link to="/login" className="block text-center text-muted-foreground hover:text-white py-2 font-medium">Sign In</Link>
              <Link to="/register" className="block text-center btn-primary">Get Started</Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
