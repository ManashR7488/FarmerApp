import React, { useState } from 'react';
import { Bot, Sparkles, X, Mic } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AssistantFab = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center p-6"
          >
            <motion.button
              onClick={() => setIsOpen(false)}
              className="absolute top-6 right-6 text-white p-2 rounded-full bg-white/10"
              whileTap={{ scale: 0.9 }}
            >
              <X size={24} />
            </motion.button>

            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="w-full max-w-sm flex flex-col items-center gap-12"
            >
              <div className="flex gap-4">
                {[0, 1, 2, 3].map((i) => (
                  <motion.div
                    key={i}
                    className="w-6 h-6 rounded-full bg-farmer-yellow"
                    animate={{
                      y: [0, -20, 0],
                      scale: [1, 1.2, 1],
                      opacity: [0.7, 1, 0.7]
                    }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      delay: i * 0.15,
                      ease: "easeInOut"
                    }}
                  />
                ))}
              </div>

              <div className="text-center space-y-2">
                <h2 className="text-2xl font-bold text-white">Listening...</h2>
                <p className="text-white/70 text-sm">Select your language to speak</p>
              </div>

              <div className="flex gap-4 w-full">
                <button className="flex-1 bg-white hover:bg-gray-50 text-gray-800 py-4 rounded-2xl font-bold shadow-lg transition-transform active:scale-95 flex flex-col items-center gap-2">
                    <span className="text-2xl">ଓଡ଼ିଆ</span>
                    <span className="text-xs text-gray-500 uppercase tracking-widest">Odia</span>
                </button>
                <button className="flex-1 bg-farmer-green hover:bg-green-700 text-white py-4 rounded-2xl font-bold shadow-lg shadow-green-900/20 transition-transform active:scale-95 flex flex-col items-center gap-2">
                    <span className="text-2xl">English</span>
                    <span className="text-xs text-green-200 uppercase tracking-widest">English</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setIsOpen(true)}
        initial={{ scale: 0, rotate: 180 }}
        animate={{ scale: 1, rotate: 0 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-30 right-6 z-40 group"
      >
        <div className="absolute inset-0 bg-farmer-yellow rounded-full blur-md opacity-40 group-hover:opacity-60 transition-opacity animate-pulse"></div>
        <div className="relative bg-gradient-to-br from-farmer-green to-emerald-600 text-white p-4 rounded-full shadow-xl flex items-center justify-center border-2 border-white/20">
          <Bot size={28} />
          <div className="absolute -top-1 -right-1 bg-white p-1 rounded-full text-farmer-yellow shadow-sm">
              <Sparkles size={12} fill="currentColor" />
          </div>
        </div>
      </motion.button>
    </>
  );
};

export default AssistantFab;
