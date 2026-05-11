import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Briefcase, 
  Users, 
  Settings, 
  LogOut, 
  PlusCircle,
  TrendingUp,
  MessageSquare
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Sidebar = () => {
  const location = useLocation();
  const { signOut, profile } = useAuth();

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/recruiter-dashboard' },
    { icon: Briefcase, label: 'Manage Jobs', path: '/recruiter-dashboard' }, // Using same for now
    { icon: PlusCircle, label: 'Post a Job', path: '/post-job' },
    { icon: Users, label: 'Applicants', path: '#' },
    { icon: TrendingUp, label: 'Analytics', path: '#' },
    { icon: MessageSquare, label: 'Messages', path: '#' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <aside className="hidden lg:flex flex-col w-64 min-h-screen bg-card border-r border-white/5 fixed left-0 top-0 pt-20">
      <div className="flex-1 px-4 space-y-2 py-4">
        {menuItems.map((item, index) => (
          <Link
            key={index}
            to={item.path}
            className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all group ${
              isActive(item.path)
                ? 'bg-primary text-white shadow-lg shadow-primary/20'
                : 'text-muted-foreground hover:bg-white/5 hover:text-white'
            }`}
          >
            <item.icon className={`h-5 w-5 ${isActive(item.path) ? 'text-white' : 'group-hover:text-white'}`} />
            <span className="font-medium">{item.label}</span>
          </Link>
        ))}
      </div>

      <div className="p-4 border-t border-white/5">
        <div className="bg-white/5 rounded-2xl p-4 mb-4">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Logged in as</p>
          <p className="text-sm font-bold text-white truncate">{profile?.full_name || 'Recruiter'}</p>
          <p className="text-xs text-muted-foreground truncate">{profile?.email}</p>
        </div>
        <button
          onClick={signOut}
          className="flex items-center space-x-3 w-full px-4 py-3 text-muted-foreground hover:text-red-400 hover:bg-red-400/5 rounded-xl transition-all"
        >
          <LogOut className="h-5 w-5" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
