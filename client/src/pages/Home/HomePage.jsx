import React, { useState } from 'react';
import StoriesSection from './components/StoriesSection';
import WeatherHero from './components/WeatherHero';
import AlertsSection from './components/AlertsSection';
import AssistantFab from './components/AssistantFab';
import { Bell, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import NotificationsDropdown from './components/NotificationsDropdown';
import StoryViewer from './components/StoryViewer';
import WeatherDetailModal from './components/WeatherDetailModal';
import AlertDetailModal from './components/AlertDetailModal';

const HomePage = () => {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');
    const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
    
    // Modal States
    const [selectedStory, setSelectedStory] = useState(null);
    const [isWeatherModalOpen, setIsWeatherModalOpen] = useState(false);
    const [selectedAlert, setSelectedAlert] = useState(null);

    const handleSearch = (e) => {
        if (e.key === 'Enter' && searchQuery.trim()) {
            navigate(`/home/marketplace?search=${encodeURIComponent(searchQuery)}`);
        }
    };

    // Quick mock weather data for the modal to use (in real app, this would come from store/api)
    const weatherData = {
        temp: 28,
        condition: 'Cloudy',
        humidity: 65,
        wind: 12,
        location: 'Bhubaneswar, Odisha',
        precip: 40
    };

    return (
        <div className="bg-farmer-white min-h-screen pb-24 relative">
            <AssistantFab />
            
            {/* Contextual Modals */}
            <StoryViewer 
                story={selectedStory} 
                isOpen={!!selectedStory} 
                onClose={() => setSelectedStory(null)} 
            />
            <WeatherDetailModal 
                isOpen={isWeatherModalOpen} 
                onClose={() => setIsWeatherModalOpen(false)}
                data={weatherData}
            />
            <AlertDetailModal
                alert={selectedAlert}
                isOpen={!!selectedAlert}
                onClose={() => setSelectedAlert(null)}
            />
            {/* Header */}
            <div className="flex items-center justify-between px-4 pt-4 pb-2 sticky top-0 bg-farmer-white/80 backdrop-blur-md z-40">
                <div>
                    <h1 className="text-xl font-bold text-gray-800">Hello, <span className="text-farmer-green">Kisan</span> 👋</h1>
                    <p className="text-xs text-gray-500">Welcome to Farmer Align</p>
                </div>
                <div className="flex items-center gap-3 relative">
                    <button 
                        onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                        className="p-2 bg-white rounded-full shadow-sm border border-gray-100 relative active:scale-95 transition-transform"
                    >
                        <Bell size={20} className="text-gray-600" />
                        <span className="absolute top-1 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                    </button>
                    <NotificationsDropdown 
                        isOpen={isNotificationsOpen} 
                        onClose={() => setIsNotificationsOpen(false)} 
                    />
                </div>
            </div>

            {/* Search Bar - Optional addition for better UX */}
            <div className="px-4 mb-2">
                <div className="bg-white p-3 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-2">
                    <Search size={18} className="text-gray-400" />
                    <input 
                        type="text" 
                        placeholder="Search crops, pesticides..." 
                        className="bg-transparent text-sm w-full outline-none placeholder:text-gray-400 text-gray-700"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyDown={handleSearch}
                    />
                </div>
            </div>

            <StoriesSection onStoryClick={setSelectedStory} />
            <WeatherHero onWeatherClick={() => setIsWeatherModalOpen(true)} />
            <AlertsSection onAlertClick={setSelectedAlert} />
        </div>
    );
};

export default HomePage;
