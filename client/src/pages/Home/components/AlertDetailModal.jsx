import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, MapPin, Share2 } from 'lucide-react';

const AlertDetailModal = ({ isOpen, onClose, alert }) => {
    if (!alert) return null;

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
                         <motion.div
                            initial={{ y: "100%" }}
                            animate={{ y: 0 }}
                            exit={{ y: "100%" }}
                            onClick={(e) => e.stopPropagation()}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            className="bg-white w-full max-w-lg rounded-t-3xl md:rounded-3xl overflow-hidden shadow-2xl relative max-h-[90vh] flex flex-col"
                        >
                            {/* Header */}
                            <div className={`p-6 ${alert.bg} border-b ${alert.border}`}>
                                 <button 
                                    onClick={onClose}
                                    className="absolute top-4 right-4 bg-white/50 hover:bg-white p-2 rounded-full transition-colors"
                                >
                                    <X size={20} className={alert.color} />
                                </button>
                                <div className="flex items-center gap-3 mb-4">
                                    <div className={`p-3 rounded-full bg-white ${alert.color} shadow-sm`}>
                                        <alert.icon size={24} />
                                    </div>
                                    <span className={`text-xs font-bold uppercase tracking-wider px-2 py-1 bg-white rounded-md ${alert.color}`}>
                                        {alert.type}
                                    </span>
                                </div>
                                <h2 className={`text-2xl font-bold ${alert.color} mb-2`}>{alert.title}</h2>
                                <p className="text-gray-600 font-medium">{alert.message}</p>
                            </div>

                            {/* Content */}
                            <div className="p-6 overflow-y-auto">
                                <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
                                    <div className="flex items-center gap-1">
                                        <Calendar size={16} />
                                        <span>Issued: 2h ago</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <MapPin size={16} />
                                        <span>District Wide</span>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <div>
                                        <h3 className="font-bold text-gray-800 mb-2">Impact</h3>
                                        <p className="text-gray-600 text-sm leading-relaxed">
                                            This condition may affect early-stage crops and seedlings. Proper drainage is advised for low-lying fields. 
                                            Farmers are requested to delay fertilizer application until the weather clears.
                                        </p>
                                    </div>
                                    
                                    <div>
                                        <h3 className="font-bold text-gray-800 mb-2">Recommended Actions</h3>
                                        <ul className="space-y-2">
                                            {[
                                                'Check drainage channels in fields.',
                                                'Store harvested crops in dry, elevated places.',
                                                'Protect livestock from direct exposure to rain.',
                                                'Monitor official channels for further updates.'
                                            ].map((action, i) => (
                                                <li key={i} className="flex items-start gap-2 text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                                                    <div className="min-w-[6px] h-[6px] rounded-full bg-farmer-green mt-1.5"></div>
                                                    {action}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>

                                <button className="w-full mt-8 bg-gray-900 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-gray-800 active:scale-95 transition-all">
                                    <Share2 size={20} />
                                    Share Alert
                                </button>
                            </div>

                        </motion.div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default AlertDetailModal;
