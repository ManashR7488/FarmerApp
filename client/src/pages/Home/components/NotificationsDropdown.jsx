import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Check, Clock } from 'lucide-react';

const notifications = [
    {
        id: 1,
        title: 'New Market Prices',
        message: 'Tomato prices have updated in your local market.',
        time: '2m ago',
        read: false,
    },
    {
        id: 2,
        title: 'Weather Alert',
        message: 'Heavy rain expected tomorrow. Take necessary precautions.',
        time: '1h ago',
        read: false,
    },
    {
        id: 3,
        title: 'Community Reply',
        message: 'Rajesh commented on your post about fertilizers.',
        time: '3h ago',
        read: true,
    }
];

const NotificationsDropdown = ({ isOpen, onClose }) => {
    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <div 
                        className="fixed inset-0 z-40" 
                        onClick={onClose}
                    ></div>
                    <motion.div
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        className="absolute right-0 top-12 w-80 bg-white rounded-2xl shadow-xl border border-gray-100 z-50 overflow-hidden"
                    >
                        <div className="p-3 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                            <h3 className="font-semibold text-gray-800 text-sm">Notifications</h3>
                            <button className="text-xs text-farmer-green font-medium hover:underline">Mark all read</button>
                        </div>
                        <div className="max-h-[300px] overflow-y-auto">
                            {notifications.length > 0 ? (
                                notifications.map((notif) => (
                                    <div 
                                        key={notif.id} 
                                        className={`p-3 border-b border-gray-50 hover:bg-gray-50 transition-colors cursor-pointer ${notif.read ? 'opacity-60' : 'bg-green-50/30'}`}
                                    >
                                        <div className="flex justify-between items-start mb-1">
                                            <h4 className="text-sm font-medium text-gray-800">{notif.title}</h4>
                                            <span className="text-[10px] text-gray-400 flex items-center gap-1">
                                                <Clock size={10} /> {notif.time}
                                            </span>
                                        </div>
                                        <p className="text-xs text-gray-600 line-clamp-2">{notif.message}</p>
                                    </div>
                                ))
                            ) : (
                                <div className="p-8 text-center text-gray-500 text-sm">
                                    <Bell size={24} className="mx-auto mb-2 opacity-20" />
                                    No new notifications
                                </div>
                            )}
                        </div>
                        <div className="p-2 border-t border-gray-100 text-center">
                            <button className="text-xs text-gray-500 font-medium hover:text-farmer-green">View All</button>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default NotificationsDropdown;
