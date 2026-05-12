import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const PublicLayout = () => (
  <div className="min-h-screen bg-dark-950 text-white">
    {/* Navbar */}
    <nav className="fixed top-0 inset-x-0 z-50 bg-dark-950/80 backdrop-blur-lg border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
            <span className="text-white font-bold text-sm">SF</span>
          </div>
          <span className="font-bold text-xl">
            <span className="text-gradient">SFSL</span>
          </span>
        </Link>
        <div className="flex items-center gap-4">
          <Link to="/login"
            className="text-dark-300 hover:text-white transition-colors text-sm font-medium">
            Sign In
          </Link>
          <Link to="/register"
            className="bg-primary-500 hover:bg-primary-600 text-white px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 hover:shadow-glow">
            Get Started
          </Link>
        </div>
      </div>
    </nav>
    <main className="pt-16">
      <Outlet />
    </main>
  </div>
);

export default PublicLayout;
