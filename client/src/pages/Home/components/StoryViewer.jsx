import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, Share2, MessageCircle } from 'lucide-react';

const StoryViewer = ({ story, isOpen, onClose }) => {
    if (!story) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[60] bg-black flex items-center justify-center p-0 md:p-4"
                >
                    <button 
                        onClick={onClose}
                        className="absolute top-4 right-4 text-white/80 hover:text-white z-20 p-2 rounded-full bg-black/20 backdrop-blur-sm"
                    >
                        <X size={24} />
                    </button>

                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        className="relative w-full max-w-md h-full md:h-[80vh] bg-black md:rounded-3xl overflow-hidden aspect-[9/16]"
                    >
                         {/* Progress Bar (Static for now) */}
                         <div className="absolute top-2 left-2 right-2 flex gap-1 z-20">
                            <div className="h-1 bg-white/30 flex-1 rounded-full overflow-hidden">
                                <motion.div 
                                    className="h-full bg-white" 
                                    initial={{ width: "0%" }}
                                    animate={{ width: "100%" }}
                                    transition={{ duration: 5, ease: "linear" }}
                                    onAnimationComplete={onClose}
                                />
                            </div>
                         </div>

                         {/* Header */}
                         <div className="absolute top-6 left-4 z-20 flex items-center gap-2">
                             <img src={story.image} alt={story.name} className="w-8 h-8 rounded-full border border-white/50" />
                             <span className="text-white font-medium text-sm text-shadow">{story.name}</span>
                         </div>

                        <img 
                            src={story.image} 
                            alt={story.name} 
                            className="w-full h-full object-cover"
                        />
                        
                        {/* Overlay Gradient */}
                        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60 pointer-events-none"></div>

                        {/* Interactive Footer */}
                        <div className="absolute bottom-0 left-0 right-0 p-4 z-20">
                             <div className="flex items-center gap-4 mb-4">
                                 <button className="text-white hover:scale-110 transition-transform"><Heart size={28} /></button>
                                 <button className="text-white hover:scale-110 transition-transform"><MessageCircle size={28} /></button>
                                 <button className="text-white hover:scale-110 transition-transform ml-auto"><Share2 size={26} /></button>
                             </div>
                            <div className="relative">
                                <input 
                                    type="text" 
                                    placeholder="Send a message..." 
                                    className="w-full bg-transparent border border-white/50 rounded-full py-3 px-4 text-white placeholder:text-white/70 focus:outline-none focus:border-white focus:bg-white/10 backdrop-blur-sm"
                                />
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default StoryViewer;
