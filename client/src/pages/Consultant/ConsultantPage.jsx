import React, { useEffect } from 'react';
import { Star, MapPin, Phone, MessageCircle, Search, Filter } from 'lucide-react';
import useConsultantStore from '../../stores/useConsultantStore';

const ConsultantPage = () => {
    const { 
        filter, 
        searchQuery, 
        setFilter, 
        setSearchQuery, 
        getFilteredExperts,
        bookConsultation
    } = useConsultantStore();

    const filteredExperts = getFilteredExperts();

    const specialties = ['All', 'Crop Pathologist', 'Soil Expert', 'Organic Farming', 'Horticulture', 'Veterinary'];

    const handleBook = (id) => {
        bookConsultation(id);
        alert('Consultation request sent!'); // Replace with better UI feedback later
    };

    return (
        <div className="bg-farmer-white min-h-screen pb-24 font-outfit">
            <div className="sticky top-0 bg-farmer-green text-white z-40 px-4 py-6 rounded-b-[2rem] shadow-lg mb-4">
                <h1 className="text-2xl font-bold mb-1">Hire an Expert</h1>
                <p className="text-green-100 text-sm mb-4">Get professional advice for your crops instantly.</p>
                
                {/* Search Bar */}
                <div className="relative mb-4">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input 
                        type="text" 
                        placeholder="Search experts..." 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder-green-100 rounded-xl py-2.5 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-white/30"
                    />
                </div>

                {/* Filter Chips */}
                <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide -mx-4 px-4">
                    {specialties.map((specialty) => (
                        <button
                            key={specialty}
                            onClick={() => setFilter(specialty)}
                            className={`whitespace-nowrap px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                                filter === specialty 
                                ? 'bg-white text-farmer-green shadow-sm' 
                                : 'bg-white/10 text-white hover:bg-white/20'
                            }`}
                        >
                            {specialty}
                        </button>
                    ))}
                </div>
            </div>

            <div className="px-4 space-y-4">
                {filteredExperts.length > 0 ? (
                    filteredExperts.map((expert) => (
                        <div key={expert.id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-start gap-4 hover:shadow-md transition-shadow">
                            <div className="relative">
                                <img src={expert.image} alt={expert.name} className="w-16 h-16 rounded-xl object-cover" />
                                <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${expert.status === 'Available' ? 'bg-green-500' : 'bg-gray-400'}`}></div>
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start">
                                    <h3 className="font-bold text-gray-800">{expert.name}</h3>
                                    <div className="flex items-center gap-1 text-xs font-bold text-yellow-500">
                                        <Star size={12} className="fill-current" />
                                        {expert.rating}
                                    </div>
                                </div>
                                <p className="text-xs text-farmer-green font-medium mb-1">{expert.specialty}</p>
                                <div className="flex items-center gap-1 text-[10px] text-gray-500 mb-3">
                                    <MapPin size={10} />
                                    {expert.location} • {expert.experience} Exp.
                                </div>
                                <div className="flex gap-2">
                                    <button className="flex-1 bg-gray-50 hover:bg-gray-100 active:bg-gray-200 py-2 rounded-xl text-xs font-semibold text-gray-700 flex items-center justify-center gap-1.5 transition-colors">
                                        <MessageCircle size={14} /> Chat
                                    </button>
                                    <button 
                                        onClick={() => handleBook(expert.id)}
                                        className="flex-1 bg-farmer-green text-white hover:bg-green-700 active:bg-green-800 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors shadow-sm shadow-green-200"
                                    >
                                        Hire Now
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-10 text-gray-400">
                        <p>No experts found matching your criteria.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ConsultantPage;
