import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useUserStore } from '../../store/useUserStore';
import { User, Mail, Phone, Lock, MapPin, Sprout, Ruler, Calendar, ArrowRight, Loader, Leaf, ArrowLeft, CheckCircle } from 'lucide-react';

const SignupPage = () => {
  const navigate = useNavigate();
  const signup = useUserStore((state) => state.signup);
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    landArea: '',
    cropType: 'Other',
    seasonalCrop: 'Other',
    address: ''
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const cropOptions = ['Rice', 'Wheat', 'Corn', 'Cotton', 'Sugarcane', 'Vegetables', 'Fruits', 'Other'];
  const seasonalOptions = ['Kharif', 'Rabi', 'Zaid', 'All Year', 'Other'];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleNext = (e) => {
    e.preventDefault();
    if (currentStep === 1) {
        if (!formData.name || !formData.email || !formData.phone || !formData.password) {
            setError('Please fill in all personal details.');
            return;
        }
        setError('');
        setCurrentStep(2);
    } else {
        handleSubmit(e);
    }
  };

  const handleBack = () => {
      setError('');
      setCurrentStep(1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const success = signup(formData);
      if (success) {
        navigate('/home');
      } else {
        setError('Failed to create account. Please try again.');
      }
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-farmer-white py-10">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-farmer-green/10 rounded-full blur-[100px] -translate-y-[20%] translate-x-[20%]" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-farmer-yellow/10 rounded-full blur-[100px] translate-y-[20%] -translate-x-[20%]" />

      <div className="relative z-10 w-full max-w-3xl px-6">
        <div className="bg-white/90 backdrop-blur-xl border border-white/50 rounded-3xl shadow-xl overflow-hidden transition-all duration-500">
          
          <div className="p-8 pb-0 text-center">
             <div className="mx-auto w-14 h-14 bg-farmer-green/10 rounded-2xl flex items-center justify-center rotate-3 mb-4">
                <Leaf className="w-7 h-7 text-farmer-green fill-current" />
             </div>
            <h1 className="text-2xl font-bold text-gray-800">
              Create Farmer Account
            </h1>
            <p className="text-gray-500 mt-2">
              Step {currentStep} of 2: {currentStep === 1 ? 'Personal Details' : 'Farm Details'}
            </p>
            
            {/* Progress Bar */}
            <div className="flex items-center justify-center gap-2 mt-6 max-w-xs mx-auto">
                <div className={`h-1.5 rounded-full flex-1 transition-all duration-500 ${currentStep >= 1 ? 'bg-farmer-green' : 'bg-gray-200'}`} />
                <div className={`h-1.5 rounded-full flex-1 transition-all duration-500 ${currentStep >= 2 ? 'bg-farmer-green' : 'bg-gray-200'}`} />
            </div>
          </div>

          <form onSubmit={handleNext} className="p-8 pt-6 space-y-8">
            
            {currentStep === 1 && (
                <div className="space-y-5 animate-in fade-in slide-in-from-right-8 duration-500">
                    <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider border-b border-gray-100 pb-2">Personal Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div className="relative group">
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-farmer-green transition-colors" />
                            <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Full Name" required
                                className="w-full bg-farmer-white border border-gray-100 rounded-2xl py-3.5 pl-12 pr-4 outline-none focus:border-farmer-green focus:ring-4 focus:ring-farmer-green/5 transition-all text-gray-800 placeholder:text-gray-400 font-medium" />
                        </div>
                        <div className="relative group">
                            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-farmer-green transition-colors" />
                            <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone Number" required
                                className="w-full bg-farmer-white border border-gray-100 rounded-2xl py-3.5 pl-12 pr-4 outline-none focus:border-farmer-green focus:ring-4 focus:ring-farmer-green/5 transition-all text-gray-800 placeholder:text-gray-400 font-medium" />
                        </div>
                        <div className="relative group">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-farmer-green transition-colors" />
                            <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email Address" required
                                className="w-full bg-farmer-white border border-gray-100 rounded-2xl py-3.5 pl-12 pr-4 outline-none focus:border-farmer-green focus:ring-4 focus:ring-farmer-green/5 transition-all text-gray-800 placeholder:text-gray-400 font-medium" />
                        </div>
                        <div className="relative group">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-farmer-green transition-colors" />
                            <input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="Set Password" required
                                className="w-full bg-farmer-white border border-gray-100 rounded-2xl py-3.5 pl-12 pr-4 outline-none focus:border-farmer-green focus:ring-4 focus:ring-farmer-green/5 transition-all text-gray-800 placeholder:text-gray-400 font-medium" />
                        </div>
                    </div>
                </div>
            )}

            {currentStep === 2 && (
                <div className="space-y-5 animate-in fade-in slide-in-from-right-8 duration-500">
                    <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider border-b border-gray-100 pb-2">Farm Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div className="relative group">
                            <Ruler className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-farmer-green transition-colors" />
                            <input type="text" name="landArea" value={formData.landArea} onChange={handleChange} placeholder="Land Area (e.g., 5 Acres)" required
                                className="w-full bg-farmer-white border border-gray-100 rounded-2xl py-3.5 pl-12 pr-4 outline-none focus:border-farmer-green focus:ring-4 focus:ring-farmer-green/5 transition-all text-gray-800 placeholder:text-gray-400 font-medium" />
                        </div>
                        <div className="relative group">
                            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-farmer-green transition-colors" />
                            <input type="text" name="address" value={formData.address} onChange={handleChange} placeholder="Farm Location" required
                                className="w-full bg-farmer-white border border-gray-100 rounded-2xl py-3.5 pl-12 pr-4 outline-none focus:border-farmer-green focus:ring-4 focus:ring-farmer-green/5 transition-all text-gray-800 placeholder:text-gray-400 font-medium" />
                        </div>
                        <div className="relative group">
                            <Sprout className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-farmer-green transition-colors z-10" />
                            <select name="cropType" value={formData.cropType} onChange={handleChange}
                                className="w-full bg-farmer-white border border-gray-100 rounded-2xl py-3.5 pl-12 pr-4 outline-none focus:border-farmer-green focus:ring-4 focus:ring-farmer-green/5 transition-all text-gray-800 appearance-none cursor-pointer font-medium">
                                <option disabled>Select Primary Crop</option>
                                {cropOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                            </select>
                            <ArrowRight className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 rotate-90 pointer-events-none" />
                        </div>
                        <div className="relative group">
                            <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-farmer-green transition-colors z-10" />
                            <select name="seasonalCrop" value={formData.seasonalCrop} onChange={handleChange}
                                className="w-full bg-farmer-white border border-gray-100 rounded-2xl py-3.5 pl-12 pr-4 outline-none focus:border-farmer-green focus:ring-4 focus:ring-farmer-green/5 transition-all text-gray-800 appearance-none cursor-pointer font-medium">
                                <option disabled>Select Seasonal Type</option>
                                {seasonalOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                            </select>
                            <ArrowRight className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 rotate-90 pointer-events-none" />
                        </div>
                    </div>
                </div>
            )}

            {error && (
              <div className="bg-red-50 text-red-600 text-sm py-3 px-4 rounded-xl text-center font-medium animate-in fade-in slide-in-from-top-2">
                {error}
              </div>
            )}

            <div className="flex gap-4">
                {currentStep > 1 && (
                    <button
                        type="button"
                        onClick={handleBack}
                        disabled={isLoading}
                        className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-4 rounded-2xl transition-all flex items-center justify-center gap-2"
                    >
                        <ArrowLeft className="w-5 h-5" />
                        Back
                    </button>
                )}
                <button
                type="submit"
                disabled={isLoading}
                className="flex-1 bg-farmer-green hover:bg-green-700 text-white font-bold py-4 rounded-2xl shadow-lg shadow-farmer-green/20 hover:shadow-farmer-green/30 transform hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
                >
                {isLoading ? (
                    <Loader className="w-5 h-5 animate-spin" />
                ) : (
                    <>
                    {currentStep === 2 ? 'Create Account' : 'Next Step'}
                    {currentStep === 2 ? <CheckCircle className="w-5 h-5" /> : <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
                    </>
                )}
                </button>
            </div>
          </form>

          <div className="bg-gray-50/50 p-6 text-center border-t border-gray-100">
            <p className="text-gray-500 font-medium">
              Already have an account?{' '}
              <Link
                to="/login"
                className="text-farmer-green hover:text-green-700 font-bold transition-colors"
                tabIndex={-1}
              >
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
