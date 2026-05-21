import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { X, Mail, Lock, User, Phone, Shield } from 'lucide-react';

export default function AuthModal({ isOpen, onClose }) {
  const { login, register } = useAuth();
  const [isLoginView, setIsLoginView] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    password_confirmation: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (isLoginView) {
      const res = await login(formData.email, formData.password);
      if (res.success) {
        onClose();
      } else {
        setError(res.message);
      }
    } else {
      if (formData.password !== formData.password_confirmation) {
        setError("Passwords do not match");
        setLoading(false);
        return;
      }
      const res = await register(
        formData.name,
        formData.email,
        formData.password,
        formData.password_confirmation,
        formData.phone
      );
      if (res.success) {
        onClose();
      } else {
        setError(res.message);
      }
    }
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md transition-all duration-300 animate-fade-in">
      <div className="relative w-full max-w-md bg-[#1A1A1A] border border-primary/20 rounded-sm shadow-[0_24px_50px_-12px_rgba(0,0,0,0.5)] overflow-hidden transform transition-all duration-300 scale-100">
        
        {/* Header Ribbon / Logo */}
        <div className="bg-[#0D0D0D] border-b border-white/10 px-8 py-5 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span 
              className="text-lg font-bold tracking-widest uppercase text-white"
              style={{ fontFamily: "'Playfair Display', serif", letterSpacing: '0.15em' }}
            >
              Darna Stay
            </span>
          </div>
          
          {/* Close button */}
          <button 
            onClick={onClose} 
            className="p-1.5 text-white/50 hover:text-white transition"
            title="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-8">
          
          {/* Welcome Text */}
          <div className="mb-6 text-center">
            <h2 className="text-2xl font-bold text-white tracking-wide" style={{ fontFamily: "'Playfair Display', serif" }}>
              {isLoginView ? 'Welcome Back' : 'Create an Account'}
            </h2>
            <p className="text-xs text-primary/80 font-medium mt-2 uppercase tracking-widest">
              {isLoginView ? 'Access your luxury stays' : 'Join our exclusive club'}
            </p>
          </div>

          {/* Error Alert */}
          {error && (
            <div className="p-3.5 mb-5 bg-red-50 text-red-500 rounded-2xl text-xs font-semibold border border-red-100 dark:bg-red-900/10 dark:text-red-400 dark:border-red-900/20 animate-pulse">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Unified Stacked Inputs Group */}
            <div className="border border-white/10 rounded-sm overflow-hidden divide-y divide-white/10 focus-within:ring-1 focus-within:ring-primary transition-shadow">
              
              {!isLoginView && (
                <>
                  {/* Name Input */}
                  <div className="p-3 bg-white/5 flex items-center space-x-3 focus-within:bg-white/10 transition duration-150">
                    <User className="w-4 h-4 text-primary flex-shrink-0" />
                    <div className="flex-grow">
                      <label className="block text-[9px] font-bold uppercase text-primary/70 tracking-wider">Full Name</label>
                      <input
                        type="text"
                        name="name"
                        required
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full bg-transparent border-none text-xs text-white placeholder-gray-500 focus:outline-none mt-0.5"
                      />
                    </div>
                  </div>

                  {/* Phone Input */}
                  <div className="p-3 bg-white/5 flex items-center space-x-3 focus-within:bg-white/10 transition duration-150">
                    <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                    <div className="flex-grow">
                      <label className="block text-[9px] font-bold uppercase text-primary/70 tracking-wider">Phone Number</label>
                      <input
                        type="text"
                        name="phone"
                        placeholder="+1 (555) 000-0000"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full bg-transparent border-none text-xs text-white placeholder-gray-500 focus:outline-none mt-0.5"
                      />
                    </div>
                  </div>
                </>
              )}

              {/* Email Input */}
              <div className="p-3 bg-white/5 flex items-center space-x-3 focus-within:bg-white/10 transition duration-150">
                <Mail className="w-4 h-4 text-primary flex-shrink-0" />
                <div className="flex-grow">
                  <label className="block text-[9px] font-bold uppercase text-primary/70 tracking-wider">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-transparent border-none text-xs text-white placeholder-gray-500 focus:outline-none mt-0.5"
                  />
                </div>
              </div>

              {/* Password Input */}
              <div className="p-3 bg-white/5 flex items-center space-x-3 focus-within:bg-white/10 transition duration-150">
                <Lock className="w-4 h-4 text-primary flex-shrink-0" />
                <div className="flex-grow">
                  <label className="block text-[9px] font-bold uppercase text-primary/70 tracking-wider">Password</label>
                  <input
                    type="password"
                    name="password"
                    required
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full bg-transparent border-none text-xs text-white placeholder-gray-500 focus:outline-none mt-0.5"
                  />
                </div>
              </div>

              {!isLoginView && (
                /* Confirm Password Input */
                <div className="p-3 bg-white/5 flex items-center space-x-3 focus-within:bg-white/10 transition duration-150">
                  <Lock className="w-4 h-4 text-primary flex-shrink-0" />
                  <div className="flex-grow">
                    <label className="block text-[9px] font-bold uppercase text-primary/70 tracking-wider">Confirm Password</label>
                    <input
                      type="password"
                      name="password_confirmation"
                      required
                      placeholder="••••••••"
                      value={formData.password_confirmation}
                      onChange={handleChange}
                      className="w-full bg-transparent border-none text-xs text-white placeholder-gray-500 focus:outline-none mt-0.5"
                    />
                  </div>
                </div>
              )}

            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-primary hover:bg-primary-dark text-[#0D0D0D] font-bold shadow-lg shadow-primary/10 transform active:scale-95 transition duration-150 text-sm tracking-widest uppercase disabled:opacity-50 disabled:cursor-not-allowed mt-2"
            >
              {loading ? 'Processing...' : (isLoginView ? 'Log In' : 'Create Account')}
            </button>
          </form>

          {/* Social login divider */}
          <div className="relative my-6 text-center">
            <div className="absolute inset-0 flex items-center" aria-hidden="true">
              <div className="w-full border-t border-white/10"></div>
            </div>
            <span className="relative z-10 px-3 bg-[#1A1A1A] text-[10px] font-bold text-white/40 uppercase tracking-widest">or continue with</span>
          </div>

          {/* Mock Social OAuth Buttons */}
          <div className="grid grid-cols-3 gap-3">
            
            {/* Google Mock */}
            <button 
              onClick={() => alert('Social authentication is currently in development mode.')}
              className="flex items-center justify-center py-3 border border-white/10 rounded-sm hover:bg-white/5 transition"
              title="Google"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
              </svg>
            </button>

            {/* Apple Mock */}
            <button 
              onClick={() => alert('Social authentication is currently in development mode.')}
              className="flex items-center justify-center py-3 border border-white/10 rounded-sm hover:bg-white/5 transition"
              title="Apple"
            >
              <svg className="w-5 h-5 fill-current text-white" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-.96.04-2.13.64-2.82 1.45-.6.69-1.12 1.83-.98 2.94.1.08.2.12.31.12.87 0 1.94-.55 2.5-1.45" />
              </svg>
            </button>

            {/* Facebook Mock */}
            <button 
              onClick={() => alert('Social authentication is currently in development mode.')}
              className="flex items-center justify-center py-3 border border-white/10 rounded-sm hover:bg-white/5 transition"
              title="Facebook"
            >
              <svg className="w-5 h-5" fill="#1877F2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </button>

          </div>

          {/* Toggle Login/Sign Up View */}
          <div className="mt-8 text-center text-xs font-bold text-gray-500 dark:text-gray-400">
            {isLoginView ? "Don't have an account? " : "Already have an account? "}
            <button
              onClick={() => {
                setIsLoginView(!isLoginView);
                setError('');
              }}
              className="font-black text-primary hover:underline uppercase tracking-wider text-[10px] ml-1"
            >
              {isLoginView ? 'Sign up' : 'Log in'}
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
