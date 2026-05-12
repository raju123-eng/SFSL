import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const AuthLayout = () => (
  <div className="min-h-screen bg-dark-950 flex">
    {/* Left panel — branding */}
    <div className="hidden lg:flex flex-col w-[480px] shrink-0 relative overflow-hidden
                    bg-gradient-to-br from-primary-900 via-primary-800 to-dark-900 p-12">
      {/* Decorative blobs */}
      <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-primary-500/20 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-accent-500/10 blur-3xl" />

      <Link to="/" className="flex items-center gap-3 relative z-10">
        <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center">
          <span className="text-white font-bold text-lg">SF</span>
        </div>
        <span className="text-white font-bold text-2xl">SFSL</span>
      </Link>

      <div className="mt-auto relative z-10">
        <h2 className="text-4xl font-bold text-white leading-tight mb-4">
          Rescue Food.<br />
          <span className="text-primary-300">Save Lives.</span>
        </h2>
        <p className="text-primary-200 text-lg leading-relaxed">
          Connect surplus food with those who need it most. 
          Join thousands of donors, NGOs, and volunteers making a difference.
        </p>

        <div className="mt-8 grid grid-cols-3 gap-4">
          {[
            { value: '50K+', label: 'Meals Saved' },
            { value: '200+', label: 'NGO Partners' },
            { value: '5K+', label: 'Volunteers' },
          ].map(({ value, label }) => (
            <div key={label} className="bg-white/10 backdrop-blur rounded-xl p-4 text-center">
              <div className="text-2xl font-bold text-white">{value}</div>
              <div className="text-primary-300 text-xs mt-1">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* Right panel — form */}
    <div className="flex-1 flex flex-col items-center justify-center p-8 overflow-y-auto">
      <div className="w-full max-w-md">
        {/* Mobile logo */}
        <div className="flex items-center gap-2 mb-8 lg:hidden">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
            <span className="text-white font-bold text-sm">SF</span>
          </div>
          <span className="font-bold text-xl text-white">SFSL</span>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Outlet />
        </motion.div>
      </div>
    </div>
  </div>
);

export default AuthLayout;
