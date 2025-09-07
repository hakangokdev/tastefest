'use client';

import { useState } from 'react';
import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{[key: string]: string}>({});
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    name: ''
  });

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};

    // Email validation
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    // Name validation for registration
    if (!isLogin && !formData.name) {
      newErrors.name = 'Name is required';
    }

    // Confirm password validation for registration
    if (!isLogin) {
      if (!formData.confirmPassword) {
        newErrors.confirmPassword = 'Please confirm your password';
      } else if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [id]: value
    }));
    
    // Clear error when user starts typing
    if (errors[id]) {
      setErrors(prev => ({
        ...prev,
        [id]: ''
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      if (isLogin) {
        console.log('Login:', { email: formData.email, password: formData.password });
        alert('Welcome back! Login successful.');
      } else {
        console.log('Register:', formData);
        alert('Registration successful! Welcome to TasteFest.');
      }
      
      // Reset form
      setFormData({
        email: '',
        password: '',
        confirmPassword: '',
        name: ''
      });
    } catch (error) {
      alert('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const toggleAuthMode = () => {
    setIsLogin(!isLogin);
    setErrors({});
    setFormData({
      email: '',
      password: '',
      confirmPassword: '',
      name: ''
    });
  };

  return (
    <div className="bg-[#111714] min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-10 pt-20 pb-6 min-h-[calc(100vh-80px)]">
        <div className="w-full max-w-sm mx-auto">
          {/* Auth Toggle Tabs */}
          <div className="flex mb-6 bg-[#29382f] rounded-full p-1">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-2.5 px-4 rounded-full text-sm font-semibold transition-all duration-300 ${
                isLogin 
                  ? 'bg-[#36e27b] text-[#111714] shadow-lg' 
                  : 'text-[#9eb7a8] hover:text-white'
              }`}
            >
              Login
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-2.5 px-4 rounded-full text-sm font-semibold transition-all duration-300 ${
                !isLogin 
                  ? 'bg-[#36e27b] text-[#111714] shadow-lg' 
                  : 'text-[#9eb7a8] hover:text-white'
              }`}
            >
              Register
            </button>
          </div>

          <div className="bg-[#18201b] rounded-2xl p-6 shadow-2xl shadow-black/20 border border-[#29382f]/50 backdrop-blur-sm">
            <div className="text-center mb-6 fade-in">
              <h2 className="text-white text-2xl sm:text-3xl font-bold tracking-tight">
                {isLogin ? 'Welcome Back' : 'Join TasteFest'}
              </h2>
              <p className="text-[#9eb7a8] mt-2 text-sm sm:text-base">
                {isLogin 
                  ? 'Enter your credentials to access your account.' 
                  : 'Create an account to get exclusive access to events.'
                }
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {!isLogin && (
                <div className="slide-in-left">
                  <label className="sr-only" htmlFor="name">Name</label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#9eb7a8]">
                      person
                    </span>
                    <input 
                      className={`glow-on-hover form-input w-full rounded-full border-2 bg-[#29382f] h-12 pl-12 pr-4 text-white text-sm placeholder:text-[#9eb7a8] transition-all duration-300 focus:border-[#36e27b] focus:ring-0 ${
                        errors.name ? 'border-red-500' : 'border-transparent'
                      }`}
                      id="name" 
                      placeholder="Full Name" 
                      type="text"
                      value={formData.name}
                      onChange={handleInputChange}
                    />
                    {errors.name && (
                      <div className="flex items-center gap-1 mt-2 text-red-400 text-sm">
                        <span className="material-symbols-outlined text-sm">error</span>
                        {errors.name}
                      </div>
                    )}
                  </div>
                </div>
              )}

              <div className="fade-in">
                <label className="sr-only" htmlFor="email">Email</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#9eb7a8]">
                    mail
                  </span>
                  <input 
                    className={`glow-on-hover form-input w-full rounded-full border-2 bg-[#29382f] h-12 pl-12 pr-4 text-white text-sm placeholder:text-[#9eb7a8] transition-all duration-300 focus:border-[#36e27b] focus:ring-0 ${
                      errors.email ? 'border-red-500' : 'border-transparent'
                    }`}
                    id="email" 
                    placeholder="Email" 
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                  {errors.email && (
                    <div className="flex items-center gap-1 mt-2 text-red-400 text-sm">
                      <span className="material-symbols-outlined text-sm">error</span>
                      {errors.email}
                    </div>
                  )}
                </div>
              </div>

              <div className="fade-in-delay">
                <label className="sr-only" htmlFor="password">Password</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#9eb7a8]">
                    lock
                  </span>
                  <input 
                    className={`glow-on-hover form-input w-full rounded-full border-2 bg-[#29382f] h-12 pl-12 pr-4 text-white text-sm placeholder:text-[#9eb7a8] transition-all duration-300 focus:border-[#36e27b] focus:ring-0 ${
                      errors.password ? 'border-red-500' : 'border-transparent'
                    }`}
                    id="password" 
                    placeholder="Password" 
                    type="password"
                    value={formData.password}
                    onChange={handleInputChange}
                  />
                  {errors.password && (
                    <div className="flex items-center gap-1 mt-2 text-red-400 text-sm">
                      <span className="material-symbols-outlined text-sm">error</span>
                      {errors.password}
                    </div>
                  )}
                </div>
              </div>

              {!isLogin && (
                <div className="slide-in-right">
                  <label className="sr-only" htmlFor="confirmPassword">Confirm Password</label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#9eb7a8]">
                      lock
                    </span>
                    <input 
                      className={`glow-on-hover form-input w-full rounded-full border-2 bg-[#29382f] h-12 pl-12 pr-4 text-white text-sm placeholder:text-[#9eb7a8] transition-all duration-300 focus:border-[#36e27b] focus:ring-0 ${
                        errors.confirmPassword ? 'border-red-500' : 'border-transparent'
                      }`}
                      id="confirmPassword" 
                      placeholder="Confirm Password" 
                      type="password"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                    />
                    {errors.confirmPassword && (
                      <div className="flex items-center gap-1 mt-2 text-red-400 text-sm">
                        <span className="material-symbols-outlined text-sm">error</span>
                        {errors.confirmPassword}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {isLogin && (
                <div className="flex items-center justify-between text-xs">
                  <label className="flex items-center gap-2 text-[#9eb7a8]">
                    <input type="checkbox" className="w-3 h-3 rounded border-[#9eb7a8] bg-transparent" />
                    Remember me
                  </label>
                  <Link className="font-medium text-[#9eb7a8] hover:text-[#36e27b] transition-colors underline" href="/forgot-password">
                    Forgot password?
                  </Link>
                </div>
              )}

              <div>
                <button 
                  className={`pulse-glow flex w-full cursor-pointer items-center justify-center rounded-full h-12 px-5 bg-[#36e27b] text-[#111714] text-sm font-bold tracking-wide transition-all duration-300 hover:scale-105 ${
                    isLoading ? 'opacity-80 cursor-not-allowed' : 'hover:bg-opacity-90'
                  }`}
                  type="submit"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 border-2 border-[#111714] border-t-transparent rounded-full animate-spin"></div>
                      Processing...
                    </div>
                  ) : (
                    isLogin ? 'Login' : 'Create Account'
                  )}
                </button>
              </div>

              <div className="text-center">
                <p className="text-xs text-[#9eb7a8] mb-3">
                  {isLogin ? "Don't have an account? " : "Already have an account? "}
                  <button 
                    type="button"
                    onClick={toggleAuthMode}
                    className="font-medium text-[#36e27b] hover:text-opacity-80 transition-opacity underline"
                  >
                    {isLogin ? 'Create one here' : 'Sign in instead'}
                  </button>
                </p>

                {isLogin && (
                  <div className="flex items-center gap-4 mb-3">
                    <div className="flex-1 h-px bg-[#29382f]"></div>
                    <span className="text-[#9eb7a8] text-xs">OR</span>
                    <div className="flex-1 h-px bg-[#29382f]"></div>
                  </div>
                )}
              </div>

              {isLogin && (
                <div className="space-y-2">
                  <button 
                    type="button"
                    className="flex w-full items-center justify-center gap-3 h-10 px-4 bg-white/10 hover:bg-white/20 text-white rounded-xl font-medium text-sm transition-colors duration-300"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24">
                      <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                    Continue with Google
                  </button>
                  
                  <button 
                    type="button"
                    className="flex w-full items-center justify-center gap-3 h-10 px-4 bg-white/10 hover:bg-white/20 text-white rounded-xl font-medium text-sm transition-colors duration-300"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                    Continue with Facebook
                  </button>
                </div>
              )}
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
