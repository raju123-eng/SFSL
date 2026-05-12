import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ROUTES } from '@constants';

const stats = [
  { value: '50,000+', label: 'Meals Rescued' },
  { value: '200+',    label: 'NGO Partners' },
  { value: '5,000+',  label: 'Volunteers' },
  { value: '30+',     label: 'Cities Active' },
];

const features = [
  {
    icon: '🍱',
    title: 'Effortless Donation',
    desc: 'Post surplus food in under 2 minutes with photo, location, and expiry details.',
  },
  {
    icon: '🗺️',
    title: 'Live Map Matching',
    desc: 'NGOs see available donations on a real-time map and claim with one tap.',
  },
  {
    icon: '🚴',
    title: 'Volunteer Network',
    desc: 'Verified volunteers pick up and deliver food, ensuring nothing goes to waste.',
  },
  {
    icon: '📊',
    title: 'Impact Analytics',
    desc: 'Track meals saved, CO₂ reduced, and your personal impact in real time.',
  },
  {
    icon: '🔔',
    title: 'Real-time Alerts',
    desc: 'Instant notifications for donations claimed, pickups started, and deliveries done.',
  },
  {
    icon: '🔒',
    title: 'Secure & Verified',
    desc: 'All NGOs are verified by admins. Firebase security rules protect your data.',
  },
];

const roles = [
  { icon: '🏪', role: 'Donor',     desc: 'Restaurants, hotels, events — donate surplus food easily.', color: 'from-accent-500 to-orange-400' },
  { icon: '🏛️', role: 'NGO',      desc: 'Browse, claim, and coordinate food deliveries to those in need.', color: 'from-blue-500 to-cyan-400' },
  { icon: '🚴', role: 'Volunteer', desc: 'Pick up and deliver food on your schedule.', color: 'from-purple-500 to-pink-400' },
  { icon: '⚙️', role: 'Admin',    desc: 'Manage users, verify NGOs, and monitor the platform.', color: 'from-primary-500 to-green-400' },
];

const LandingPage = () => {
  return (
    <div className="bg-dark-950 text-white">
      {/* ── Hero ────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background blobs */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent-500/15 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-600/10 rounded-full blur-3xl" />
        </div>

        {/* Grid pattern overlay */}
        <div className="absolute inset-0 opacity-5"
          style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/20 border border-primary-500/30 text-primary-300 text-sm font-medium mb-8">
              <span className="w-2 h-2 rounded-full bg-primary-400 animate-pulse-slow" />
              Real-time food rescue platform
            </span>

            <h1 className="text-6xl md:text-8xl font-black leading-none mb-6">
              <span className="text-gradient">Save Food.</span>
              <br />
              <span className="text-white">Save Lives.</span>
            </h1>

            <p className="text-xl text-dark-300 max-w-2xl mx-auto mb-10 leading-relaxed">
              SFSL connects food donors, NGOs, and volunteers in real time to rescue surplus food 
              and deliver it to those who need it most.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to={ROUTES.REGISTER}
                className="inline-flex items-center gap-2 bg-primary-500 hover:bg-primary-600
                           text-white font-bold px-8 py-4 rounded-2xl text-lg
                           transition-all duration-300 hover:shadow-glow hover:-translate-y-1">
                Start Donating 🍱
              </Link>
              <Link to={ROUTES.LOGIN}
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20
                           border border-white/20 text-white font-bold px-8 py-4 rounded-2xl text-lg
                           transition-all duration-300 hover:-translate-y-1 backdrop-blur-sm">
                Sign In →
              </Link>
            </div>
          </motion.div>

          {/* Stats strip */}
          <motion.div
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            {stats.map(({ value, label }) => (
              <div key={label} className="glass rounded-2xl p-5 text-center">
                <div className="text-3xl font-black text-gradient">{value}</div>
                <div className="text-dark-300 text-sm mt-1">{label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── How It Works ─────────────────────────────────── */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">How SFSL Works</h2>
          <p className="text-dark-400 text-lg">Simple, fast, and impactful in 3 steps</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { step: '01', title: 'Post Surplus Food',   desc: 'Donors upload food details, photo, and pickup location. Takes under 2 minutes.', icon: '📸' },
            { step: '02', title: 'NGO Claims It',       desc: 'Nearby NGOs see it on the live map and claim the donation instantly.', icon: '✅' },
            { step: '03', title: 'Volunteer Delivers',  desc: 'A volunteer picks it up and delivers to the NGO. Everyone is notified in real time.', icon: '🚴' },
          ].map(({ step, title, desc, icon }, i) => (
            <motion.div
              key={step}
              className="relative glass rounded-3xl p-8 border border-white/10 hover:border-primary-500/30 transition-all duration-300 group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <div className="text-7xl font-black text-white/5 absolute top-4 right-6">{step}</div>
              <div className="text-4xl mb-4">{icon}</div>
              <h3 className="text-xl font-bold mb-3 group-hover:text-primary-300 transition-colors">{title}</h3>
              <p className="text-dark-400 leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Features ─────────────────────────────────────── */}
      <section className="py-24 bg-dark-900/50 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Everything You Need</h2>
            <p className="text-dark-400 text-lg">A complete food rescue ecosystem</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(({ icon, title, desc }, i) => (
              <motion.div
                key={title}
                className="bg-dark-800/50 rounded-2xl p-6 border border-white/8 hover:border-primary-500/40
                           transition-all duration-300 hover:-translate-y-1 group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="text-3xl mb-4">{icon}</div>
                <h3 className="text-lg font-bold mb-2 group-hover:text-primary-300 transition-colors">{title}</h3>
                <p className="text-dark-400 text-sm leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Roles ────────────────────────────────────────── */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Built for Everyone</h2>
          <p className="text-dark-400 text-lg">Join as a donor, NGO, volunteer, or admin</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {roles.map(({ icon, role, desc, color }, i) => (
            <motion.div
              key={role}
              className="rounded-2xl overflow-hidden border border-white/10 hover:border-white/30 transition-all duration-300 hover:-translate-y-2 group"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className={`h-24 bg-gradient-to-br ${color} flex items-center justify-center text-5xl`}>
                {icon}
              </div>
              <div className="p-5 bg-dark-800/80">
                <h3 className="font-bold text-lg mb-2">{role}</h3>
                <p className="text-dark-400 text-sm">{desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link to={ROUTES.REGISTER}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-primary-500 to-primary-600
                       text-white font-bold px-10 py-4 rounded-2xl text-lg
                       hover:shadow-glow hover:-translate-y-1 transition-all duration-300">
            Join SFSL Today →
          </Link>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────── */}
      <footer className="border-t border-white/10 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
              <span className="text-white font-bold text-sm">SF</span>
            </div>
            <span className="font-bold text-xl text-gradient">SFSL</span>
          </div>
          <p className="text-dark-500 text-sm">
            © {new Date().getFullYear()} SFSL — Save Food, Save Lives. Built with ❤️ to fight hunger.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
