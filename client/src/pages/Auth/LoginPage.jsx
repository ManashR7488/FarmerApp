import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useUserStore } from '../../store/useUserStore';
import { Mail, Lock, ArrowRight, Loader, Leaf } from 'lucide-react';

const LoginPage = () => {
  const navigate = useNavigate();
  const login = useUserStore((state) => state.login);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const success = login(email, password);
      if (success) {
        navigate('/home');
      } else {
        setError('Invalid credentials. Please try again.');
      }
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-farmer-white">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-farmer-green/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-farmer-yellow/10 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2" />

      <div className="relative z-10 w-full max-w-md px-6">
        <div className="bg-white/80 backdrop-blur-xl border border-white/50 rounded-3xl shadow-xl p-8">
            <div className="flex justify-center mb-6">
                 <div className="w-16 h-16 bg-farmer-green/10 rounded-2xl flex items-center justify-center rotate-3 transform hover:rotate-6 transition-transform">
                    <Leaf className="w-8 h-8 text-farmer-green fill-current" />
                 </div>
            </div>
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-gray-800">
              Welcome Back
            </h1>
            <p className="text-gray-500 mt-2">
              Sign in to manage your farm
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-farmer-green transition-colors" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address"
                  className="w-full bg-farmer-white border border-gray-100 rounded-2xl py-3.5 pl-12 pr-4 outline-none focus:border-farmer-green focus:ring-4 focus:ring-farmer-green/10 transition-all text-gray-800 placeholder:text-gray-400 font-medium"
                  required
                />
              </div>

              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-farmer-green transition-colors" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className="w-full bg-farmer-white border border-gray-100 rounded-2xl py-3.5 pl-12 pr-4 outline-none focus:border-farmer-green focus:ring-4 focus:ring-farmer-green/10 transition-all text-gray-800 placeholder:text-gray-400 font-medium"
                  required
                />
              </div>
            </div>

            {error && (
              <div className="bg-red-50 text-red-600 text-sm py-3 px-4 rounded-xl text-center font-medium">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-farmer-green hover:bg-green-700 text-white font-bold py-4 rounded-2xl shadow-lg shadow-farmer-green/20 hover:shadow-farmer-green/30 transform hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <Loader className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  Sign In
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-gray-500 font-medium">
              New to Farmer App?{' '}
              <Link
                to="/signup"
                className="text-farmer-green hover:text-green-700 font-bold transition-colors"
              >
                Create Account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
