import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CloudRain, Wind, Droplets, Thermometer, Calendar, Clock } from 'lucide-react';

const WeatherDetailModal = ({ isOpen, onClose, data }) => {
    if (!data) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-end md:items-center justify-center p-0 md:p-4"
                    >
                        {/* Modal Content */}
                         <motion.div
                            initial={{ y: "100%" }}
                            animate={{ y: 0 }}
                            exit={{ y: "100%" }}
                            onClick={(e) => e.stopPropagation()}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            className="bg-white w-full max-w-lg rounded-t-3xl md:rounded-3xl overflow-hidden shadow-2xl relative"
                        >
                            {/* Header Image/Gradient */}
                            <div className="h-40 bg-gradient-to-br from-farmer-green to-emerald-600 relative p-6 text-white">
                                <button 
                                    onClick={onClose}
                                    className="absolute top-4 right-4 bg-white/20 hover:bg-white/30 p-2 rounded-full transition-colors"
                                >
                                    <X size={20} />
                                </button>
                                <div className="flex justify-between items-end h-full pb-2">
                                    <div>
                                        <h2 className="text-3xl font-bold flex items-center gap-2">
                                            {data.location}
                                        </h2>
                                        <p className="opacity-90 mt-1">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-5xl font-bold">{data.temp}°</div>
                                        <div className="font-medium">{data.condition}</div>
                                    </div>
                                </div>
                            </div>

                            {/* Detailed Stats */}
                            <div className="p-6">
                                <div className="grid grid-cols-2 gap-4 mb-6">
                                    <div className="bg-gray-50 p-4 rounded-xl flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                                            <Droplets size={20} />
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500">Humidity</p>
                                            <p className="font-semibold text-gray-800">{data.humidity}%</p>
                                        </div>
                                    </div>
                                    <div className="bg-gray-50 p-4 rounded-xl flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-600">
                                            <Wind size={20} />
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500">Wind Speed</p>
                                            <p className="font-semibold text-gray-800">{data.wind} km/h</p>
                                        </div>
                                    </div>
                                    <div className="bg-gray-50 p-4 rounded-xl flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center text-yellow-600">
                                            <Thermometer size={20} />
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500">Precipitation</p>
                                            <p className="font-semibold text-gray-800">{data.precip}%</p>
                                        </div>
                                    </div>
                                    <div className="bg-gray-50 p-4 rounded-xl flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600">
                                            <CloudRain size={20} />
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500">Pressure</p>
                                            <p className="font-semibold text-gray-800">1012 hPa</p>
                                        </div>
                                    </div>
                                </div>

                                <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                                    <Calendar size={18} className="text-farmer-green" /> 3-Day Forecast
                                </h3>
                                <div className="space-y-3">
                                    {['Tomorrow', 'Wednesday', 'Thursday'].map((day, i) => (
                                        <div key={day} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 border border-transparent hover:border-gray-100 transition-colors">
                                            <span className="font-medium text-gray-700 w-24">{day}</span>
                                            <div className="flex items-center gap-2 text-gray-500">
                                                <CloudRain size={18} />
                                                <span className="text-sm">Rainy</span>
                                            </div>
                                            <div className="flex gap-4 text-sm font-semibold">
                                                <span className="text-gray-800">{28 - i}°</span>
                                                <span className="text-gray-400">{22 - i}°</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default WeatherDetailModal;
