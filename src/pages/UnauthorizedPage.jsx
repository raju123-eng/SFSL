import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ROUTES } from '@constants';

const UnauthorizedPage = () => (
  <div className="min-h-screen bg-dark-950 flex items-center justify-center p-6">
    <motion.div
      className="text-center max-w-md"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
    >
      <div className="text-8xl mb-6">🚫</div>
      <h1 className="text-4xl font-black text-white mb-4">Access Denied</h1>
      <p className="text-dark-400 mb-8 leading-relaxed">
        You don't have permission to view this page. 
        This area is restricted to specific roles.
      </p>
      <Link to={ROUTES.HOME}
        className="inline-flex items-center gap-2 bg-primary-500 hover:bg-primary-600
                   text-white font-bold px-8 py-3 rounded-xl transition-colors">
        ← Return Home
      </Link>
    </motion.div>
  </div>
);

export default UnauthorizedPage;
