import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';

// Layout
import Navbar from './components/layout/Navbar';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import JobDetails from './pages/JobDetails';
import SeekerDashboard from './pages/SeekerDashboard';
import SavedJobs from './pages/SavedJobs';
import RecruiterDashboard from './pages/RecruiterDashboard';
import PostJob from './pages/PostJob';
import EditJob from './pages/EditJob';
import JobApplicants from './pages/JobApplicants';

// Protected Route Component
const ProtectedRoute = ({ children, allowedRole }) => {
  const { user, profile, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (allowedRole && profile?.role !== allowedRole) {
    return <Navigate to="/" />;
  }

  return children;
};

const AppContent = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/job/:id" element={<JobDetails />} />
          
          <Route 
            path="/seeker-dashboard" 
            element={
              <ProtectedRoute allowedRole="seeker">
                <SeekerDashboard />
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/saved-jobs" 
            element={
              <ProtectedRoute allowedRole="seeker">
                <SavedJobs />
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/recruiter-dashboard" 
            element={
              <ProtectedRoute allowedRole="recruiter">
                <RecruiterDashboard />
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/post-job" 
            element={
              <ProtectedRoute allowedRole="recruiter">
                <PostJob />
              </ProtectedRoute>
            } 
          />

          <Route 
            path="/edit-job/:id" 
            element={
              <ProtectedRoute allowedRole="recruiter">
                <EditJob />
              </ProtectedRoute>
            } 
          />

          <Route 
            path="/job/:id/applicants" 
            element={
              <ProtectedRoute allowedRole="recruiter">
                <JobApplicants />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </main>
      <Toaster 
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#111114',
            color: '#fff',
            border: '1px solid rgba(255,255,255,0.05)',
            borderRadius: '12px',
          },
        }}
      />
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

export default App;
