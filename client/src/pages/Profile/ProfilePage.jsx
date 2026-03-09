import React, { useState, useEffect } from 'react';
import { User, Settings, LogOut, ChevronRight, HelpCircle, FileText, Bell, Shield, X, Camera, Mail, Phone } from 'lucide-react';
import { useUserStore } from '../../store/useUserStore';
import { useNavigate } from 'react-router-dom';

const ProfilePage = () => {
    const { profile, stats, updateProfile, logout } = useUserStore();
    const navigate = useNavigate();
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        role: '',
        email: '',
        phone: ''
    });

    // Initialize form data when profile changes or modal opens
    useEffect(() => {
        if (profile) {
            setFormData({
                name: profile.name || '',
                role: profile.role || '',
                email: profile.email || '',
                phone: profile.phone || ''
            });
        }
    }, [profile]);

    const handleUpdateProfile = (e) => {
        e.preventDefault();
        updateProfile(formData);
        setIsEditModalOpen(false);
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const menuItems = [
        { icon: User, label: 'Edit Profile', action: () => setIsEditModalOpen(true) },
        { icon: Bell, label: 'Notifications' },
        { icon: FileText, label: 'My Orders' },
        { icon: Shield, label: 'Privacy & Security' },
        { icon: HelpCircle, label: 'Help & Support' },
        { icon: Settings, label: 'Settings' },
    ];

    return (
        <div className="bg-farmer-white min-h-screen pb-24 relative">
            <div className="bg-white pt-8 pb-6 px-4 mb-2">
                <div className="flex flex-col items-center">
                    <div className="w-24 h-24 rounded-full p-1 bg-gradient-to-tr from-farmer-green to-farmer-yellow mb-3 relative group">
                        <img 
                            src={profile?.avatar} 
                            alt="Profile" 
                            className="w-full h-full rounded-full object-cover border-4 border-white"
                        />
                        <button className="absolute bottom-0 right-0 p-1.5 bg-white rounded-full shadow-md text-gray-600 hover:text-farmer-green transition-colors">
                            <Camera size={14} />
                        </button>
                    </div>
                    <h2 className="text-xl font-bold text-gray-800">{profile?.name}</h2>
                    <p className="text-sm text-gray-500">{profile?.role}</p>
                    
                    <div className="grid grid-cols-3 gap-8 mt-6 w-full max-w-xs text-center">
                        <div>
                            <span className="block text-lg font-bold text-gray-800">{stats.orders}</span>
                            <span className="text-xs text-gray-500 uppercase tracking-wide">Orders</span>
                        </div>
                        <div>
                            <span className="block text-lg font-bold text-gray-800">{stats.consults}</span>
                            <span className="text-xs text-gray-500 uppercase tracking-wide">Consults</span>
                        </div>
                        <div>
                            <span className="block text-lg font-bold text-gray-800">{stats.posts}</span>
                            <span className="text-xs text-gray-500 uppercase tracking-wide">Posts</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="px-4">
                <div className="bg-white rounded-2xl p-2 shadow-sm border border-gray-100">
                    {menuItems.map((item, index) => (
                        <button 
                            key={index} 
                            onClick={item.action}
                            className="w-full flex items-center justify-between p-3.5 hover:bg-gray-50 rounded-xl transition-colors group"
                        >
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-gray-50 rounded-lg text-gray-600 group-hover:bg-green-50 group-hover:text-farmer-green transition-colors">
                                    <item.icon size={18} />
                                </div>
                                <span className="text-sm font-medium text-gray-700">{item.label}</span>
                            </div>
                            <ChevronRight size={16} className="text-gray-400" />
                        </button>
                    ))}
                    
                    <button 
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 p-3.5 mt-2 text-red-500 hover:bg-red-50 rounded-xl transition-colors"
                    >
                        <div className="p-2 bg-red-50 rounded-lg">
                            <LogOut size={18} />
                        </div>
                        <span className="text-sm font-medium">Log Out</span>
                    </button>
                </div>
            </div>

            {/* Edit Profile Modal */}
            {isEditModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                    <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
                        <div className="flex items-center justify-between p-4 border-b border-gray-100">
                            <h3 className="font-bold text-gray-800">Edit Profile</h3>
                            <button 
                                onClick={() => setIsEditModalOpen(false)}
                                className="p-1.5 hover:bg-gray-100 rounded-full text-gray-500 transition-colors"
                            >
                                <X size={20} />
                            </button>
                        </div>
                        
                        <form onSubmit={handleUpdateProfile} className="p-4 space-y-4">
                            <div>
                                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Full Name</label>
                                <div className="relative">
                                    <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                                    <input 
                                        type="text" 
                                        value={formData.name}
                                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                                        className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-farmer-green/20 focus:border-farmer-green transition-all"
                                        placeholder="Enter your name"
                                    />
                                </div>
                            </div>
                            
                            <div>
                                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Role / Title</label>
                                <div className="relative">
                                    <Shield size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                                    <input 
                                        type="text" 
                                        value={formData.role}
                                        onChange={(e) => setFormData({...formData, role: e.target.value})}
                                        className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-farmer-green/20 focus:border-farmer-green transition-all"
                                        placeholder="e.g. Premium Member"
                                    />
                                </div>
                            </div>

                             <div>
                                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Email Address</label>
                                <div className="relative">
                                    <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                                    <input 
                                        type="email" 
                                        value={formData.email}
                                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                                        className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-farmer-green/20 focus:border-farmer-green transition-all"
                                        placeholder="name@example.com"
                                    />
                                </div>
                            </div>

                             <div>
                                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Phone Number</label>
                                <div className="relative">
                                    <Phone size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                                    <input 
                                        type="tel" 
                                        value={formData.phone}
                                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                                        className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-farmer-green/20 focus:border-farmer-green transition-all"
                                        placeholder="+91 98765 43210"
                                    />
                                </div>
                            </div>

                            <button 
                                type="submit"
                                className="w-full py-3 bg-farmer-green hover:bg-green-600 text-white font-semibold rounded-xl shadow-lg shadow-green-500/20 active:scale-[0.98] transition-all"
                            >
                                Save Changes
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProfilePage;
