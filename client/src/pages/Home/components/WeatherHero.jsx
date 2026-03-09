import React, { useState, useEffect } from 'react';
import { CloudRain, MapPin, Droplets, Wind, Thermometer } from 'lucide-react';
import { motion } from 'framer-motion';

const WeatherHero = ({ onWeatherClick }) => {
  // Mock data for now as requested
  const weatherData = {
    temp: 28,
    condition: 'Cloudy',
    humidity: 65,
    wind: 12,
    location: 'Bhubaneswar, Odisha',
    precip: 40
  };

  return (
    <div className="px-4 py-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        onClick={onWeatherClick}
        className="bg-gradient-to-br from-farmer-green to-emerald-600 rounded-3xl p-6 text-white shadow-lg relative overflow-hidden cursor-pointer hover:shadow-xl transition-shadow active:scale-[0.98]"
      >
        {/* Decorative circles */}
        <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
        <div className="absolute bottom-0 left-0 -ml-8 -mb-8 w-32 h-32 bg-yellow-400/20 rounded-full blur-2xl"></div>

        <div className="flex justify-between items-start mb-8 relative z-10">
          <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm">
            <MapPin size={16} />
            <span>{weatherData.location}</span>
          </div>
          <span className="text-sm font-medium bg-white/20 px-3 py-1 rounded-full">{new Date().toLocaleDateString('en-US', { weekday: 'long', day: 'numeric' })}</span>
        </div>

        <div className="flex items-center justify-between relative z-10">
          <div>
            <div className="flex items-start">
              <span className="text-6xl font-bold tracking-tighter">{weatherData.temp}</span>
              <span className="text-2xl mt-2 font-light">°C</span>
            </div>
            <p className="text-lg opacity-90 font-medium mt-1">{weatherData.condition}</p>
          </div>
          <CloudRain size={80} className="text-white/80" />
        </div>

        <div className="grid grid-cols-3 gap-4 mt-8 relative z-10">
          <div className="bg-black/10 rounded-2xl p-3 flex flex-col items-center justify-center gap-1 backdrop-blur-md">
            <Droplets size={20} className="text-blue-200" />
            <span className="text-sm font-bold">{weatherData.humidity}%</span>
            <span className="text-[10px] opacity-70">Humidity</span>
          </div>
          <div className="bg-black/10 rounded-2xl p-3 flex flex-col items-center justify-center gap-1 backdrop-blur-md">
             <Wind size={20} className="text-gray-200" />
            <span className="text-sm font-bold">{weatherData.wind} km/h</span>
            <span className="text-[10px] opacity-70">Wind</span>
          </div>
          <div className="bg-black/10 rounded-2xl p-3 flex flex-col items-center justify-center gap-1 backdrop-blur-md">
             <Thermometer size={20} className="text-yellow-200" />
            <span className="text-sm font-bold">{weatherData.precip}%</span>
            <span className="text-[10px] opacity-70">Precip</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default WeatherHero;
