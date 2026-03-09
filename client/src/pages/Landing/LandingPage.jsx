import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sprout, Users, ShoppingBag, CloudSun, ShieldCheck, TrendingUp } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-farmer-white relative overflow-x-hidden">
      {/* Navbar / Header */}
      <nav className="absolute top-0 w-full z-50 px-6 py-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-farmer-green rounded-xl flex items-center justify-center shadow-lg shadow-farmer-green/30">
              <Sprout className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-bold text-gray-800 tracking-tight">Farmer<span className="text-farmer-green">App</span></span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/login" className="px-6 py-2.5 rounded-xl font-semibold text-gray-600 hover:text-farmer-green hover:bg-green-50 transition-all hidden md:block">
              Valued Member? Log In
            </Link>
            <Link to="/signup" className="px-6 py-2.5 bg-farmer-green text-white rounded-xl font-bold shadow-lg shadow-farmer-green/20 hover:shadow-farmer-green/40 hover:-translate-y-0.5 transition-all flex items-center gap-2">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-6">
        {/* Background Decor */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-bl from-farmer-green/10 to-transparent rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-yellow-400/10 to-transparent rounded-full blur-[80px] translate-y-1/3 -translate-x-1/4 pointer-events-none" />

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 rounded-full text-farmer-green font-semibold text-sm animate-in fade-in slide-in-from-bottom-4 duration-700">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              Empowering 10,000+ Farmers
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 leading-[1.1] tracking-tight">
              Grow Smarter, <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-farmer-green to-emerald-600">Harvest Better.</span>
            </h1>
            
            <p className="text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              The all-in-one digital companion for modern farming. Access real-time weather, connect with experts, trade in the marketplace, and join a thriving community.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <Link to="/signup" className="px-8 py-4 bg-farmer-green text-white rounded-2xl font-bold text-lg shadow-xl shadow-farmer-green/30 hover:shadow-farmer-green/50 hover:-translate-y-1 transition-all flex items-center justify-center gap-2 group">
                Start Your Journey
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/login" className="px-8 py-4 bg-white text-gray-700 border-2 border-gray-100 rounded-2xl font-bold text-lg hover:border-farmer-green/30 hover:bg-green-50 transition-all flex items-center justify-center lg:hidden">
                Sign In
              </Link>
            </div>
            
            <div className="pt-8 flex items-center justify-center lg:justify-start gap-8 text-sm text-gray-500 font-medium">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-farmer-green" />
                <span>Verified Experts</span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-farmer-green" />
                <span>Market Insights</span>
              </div>
            </div>
          </div>

          <div className="relative items-center justify-center hidden lg:flex">
             {/* Abstract Dashboard Mockup */}
             <div className="relative w-full max-w-md aspect-[4/5] bg-gray-900 rounded-[3rem] p-4 shadow-2xl border-8 border-gray-900 transform rotate-[-6deg] hover:rotate-0 transition-transform duration-500">
                <div className="w-full h-full bg-farmer-white rounded-[2.5rem] overflow-hidden relative">
                    {/* Mock Content */}
                    <div className="bg-emerald-500 h-1/3 w-full absolute top-0 left-0" />
                    <div className="absolute top-8 left-6 right-6">
                        <div className="flex justify-between items-center text-white mb-6">
                            <div>
                                <div className="text-sm opacity-80">Good Morning</div>
                                <div className="text-2xl font-bold">Manash</div>
                            </div>
                            <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full" />
                        </div>
                        <div className="bg-white/20 backdrop-blur-md p-4 rounded-2xl border border-white/30 text-white mb-4">
                            <div className="flex items-center gap-3 mb-2">
                                <CloudSun className="w-8 h-8" />
                                <div>
                                    <div className="font-bold text-lg">24°C</div>
                                    <div className="text-xs opacity-90">Partly Cloudy</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Floating Card 1 */}
                <div className="absolute -right-12 top-40 bg-white p-4 rounded-2xl shadow-xl animate-bounce duration-[3000ms]">
                   <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                         <ShoppingBag size={20} />
                      </div>
                      <div>
                         <div className="text-xs text-gray-500">New Order</div>
                         <div className="font-bold text-gray-800">₹ 4,500 RCVD</div>
                      </div>
                   </div>
                </div>
                {/* Floating Card 2 */}
                <div className="absolute -left-8 bottom-32 bg-white p-4 rounded-2xl shadow-xl animate-bounce duration-[4000ms]">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600">
                            <Users size={20} />
                        </div>
                        <div>
                            <div className="text-xs text-gray-500">Community</div>
                            <div className="font-bold text-gray-800">5 New Replies</div>
                        </div>
                    </div>
                </div>
             </div>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="py-24 bg-white relative">
         <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
               <h2 className="text-3xl font-bold text-gray-900 mb-4">Everything you need to thrive</h2>
               <p className="text-gray-500">Powerful tools designed specifically for the agricultural community. Simple, intuitive, and built for growth.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
               {[
                  {
                     icon: <ShoppingBag className="w-6 h-6" />,
                     title: "Digital Marketplace",
                     desc: "Buy seeds, fertilizers, and equipment directly from verified sellers. Sell your produce to a wider audience.",
                     color: "bg-blue-50 text-blue-600"
                  },
                  {
                     icon: <Users className="w-6 h-6" />,
                     title: "Farmer Community",
                     desc: "Connect with fellow farmers, share experiences, ask questions, and grow together in a supportive network.",
                     color: "bg-green-50 text-green-600"
                  },
                  {
                     icon: <CloudSun className="w-6 h-6" />,
                     title: "Smart Insights",
                     desc: "Get real-time weather updates, crop health monitoring, and expert advice from AI agricultural consultants.",
                     color: "bg-yellow-50 text-yellow-600"
                  }
               ].map((feature, idx) => (
                  <div key={idx} className="p-8 rounded-3xl border border-gray-100 hover:border-gray-200 hover:shadow-xl transition-all group bg-farmer-white">
                     <div className={`w-14 h-14 ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                        {feature.icon}
                     </div>
                     <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                     <p className="text-gray-500 leading-relaxed">
                        {feature.desc}
                     </p>
                  </div>
               ))}
            </div>
         </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-6">
         <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
               <Sprout className="text-farmer-green w-6 h-6" />
               <span className="text-xl font-bold">FarmerApp</span>
            </div>
            <div className="text-gray-400 text-sm">
               © 2024 Farmer App. All rights reserved.
            </div>
         </div>
      </footer>
    </div>
  );
};

export default LandingPage;
