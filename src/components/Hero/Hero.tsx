import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const highlights = [
  '15+ Years of Excellence',
  '5000+ Students Trained',
  '95% Success Rate',
];

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-primary-700/20 blur-3xl" />
        <div className="absolute bottom-0 -left-20 w-[400px] h-[400px] rounded-full bg-secondary-500/10 blur-3xl" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid lg:grid-cols-2 gap-14 items-center">
        {/* Text */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="badge bg-accent-400/20 text-accent-400 mb-4">
              🎓 Admissions Open 2024–25
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.1] mb-6"
          >
            Your Gateway to{' '}
            <span className="text-accent-400">NEET</span>,{' '}
            <span className="text-secondary-400">JEE</span> &{' '}
            <span className="text-green-400">CET</span> Success
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-primary-200 text-lg leading-relaxed mb-8 max-w-lg"
          >
            Yashwant Classes Latur — where passionate teaching meets rigorous preparation.
            Join thousands of students who turned their dreams into top-rank results.
          </motion.p>

          <motion.ul
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-4 mb-10"
          >
            {highlights.map((h) => (
              <li key={h} className="flex items-center gap-2 text-primary-200 text-sm">
                <CheckCircle2 size={16} className="text-accent-400 shrink-0" />
                {h}
              </li>
            ))}
          </motion.ul>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap gap-3"
          >
            <Link to="/contact" className="btn-secondary gap-2">
              Apply for Admission <ArrowRight size={17} />
            </Link>
            <Link to="/courses" className="btn-outline border-white/30 text-white hover:bg-white/10 hover:text-white">
              View Courses
            </Link>
          </motion.div>
        </div>

        {/* Stats card grid */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="hidden lg:grid grid-cols-2 gap-4"
        >
          {[
            { emoji: '🩺', value: '500+', label: 'NEET Selections', bg: 'bg-blue-500/20 border-blue-400/30' },
            { emoji: '⚙️', value: '300+', label: 'JEE Selections', bg: 'bg-orange-500/20 border-orange-400/30' },
            { emoji: '📈', value: '95%', label: 'Result Rate', bg: 'bg-green-500/20 border-green-400/30' },
            { emoji: '👨‍🎓', value: '5000+', label: 'Students', bg: 'bg-purple-500/20 border-purple-400/30' },
          ].map((stat) => (
            <div
              key={stat.label}
              className={`${stat.bg} border rounded-2xl p-6 backdrop-blur-sm`}
            >
              <div className="text-3xl mb-2">{stat.emoji}</div>
              <div className="font-display font-black text-3xl text-white">{stat.value}</div>
              <div className="text-primary-300 text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 60L1440 60L1440 0C1440 0 1080 60 720 60C360 60 0 0 0 0L0 60Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
