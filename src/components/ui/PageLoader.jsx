import React from 'react';
import { motion } from 'framer-motion';

const PageLoader = ({ text = 'Loading...' }) => (
  <div className="fixed inset-0 z-50 flex flex-col items-center justify-center
                  bg-dark-950/90 backdrop-blur-sm">
    <motion.div
      className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700
                 flex items-center justify-center shadow-glow"
      animate={{ rotate: [0, 10, -10, 10, 0], scale: [1, 1.05, 1] }}
      transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
    >
      <span className="text-white font-bold text-2xl">SF</span>
    </motion.div>
    <motion.div
      className="mt-4 flex gap-1"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.3 }}
    >
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="w-2 h-2 rounded-full bg-primary-400"
          animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ repeat: Infinity, duration: 1, delay: i * 0.2 }}
        />
      ))}
    </motion.div>
    <p className="mt-3 text-dark-400 text-sm">{text}</p>
  </div>
);

export default PageLoader;
