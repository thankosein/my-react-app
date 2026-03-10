import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, Home } from 'lucide-react';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="d-flex flex-column align-items-center justify-content-center vh-100 bg-light text-center">
      <AlertCircle size={48} className="text-danger mb-3" />
      <h1 className="display-6 fw-bold text-dark">404</h1>
      <p className="text-secondary mb-4">The page you are looking for does not exist or has been moved.</p>
      <button 
        className="btn btn-primary d-flex align-items-center gap-2" 
        onClick={() => navigate('/')}
      >
        <Home size={16} /> Return to Dashboard
      </button>
    </div>
  );
}