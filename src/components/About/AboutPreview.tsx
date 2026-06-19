import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, Award, Users, BookOpen } from 'lucide-react';

const pillars = [
  {
    icon: Award,
    title: 'Proven Results',
    description: 'Consistent top ranks in NEET, JEE, and MHT-CET year after year since 2009.',
    color: 'text-primary-700 bg-primary-50',
  },
  {
    icon: Users,
    title: 'Expert Faculty',
    description: 'IITians, doctors, and subject specialists dedicated to every student\'s growth.',
    color: 'text-secondary-600 bg-secondary-50',
  },
  {
    icon: BookOpen,
    title: 'Structured Learning',
    description: 'Systematic syllabus coverage with mock tests, doubt sessions, and analytics.',
    color: 'text-green-700 bg-green-50',
  },
];

export default function AboutPreview() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Image / visual */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&q=80"
                alt="Yashwant Classes Latur classroom"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-900/60 to-transparent" />
              <div className="absolute bottom-5 left-5 text-white">
                <div className="font-display font-bold text-xl">Since 2009</div>
                <div className="text-primary-200 text-sm">Latur's most trusted institute</div>
              </div>
            </div>
            {/* Floating badge */}
            <div className="absolute -top-4 -right-4 bg-secondary-500 text-white rounded-2xl p-4 shadow-xl">
              <div className="font-display font-black text-3xl">15+</div>
              <div className="text-xs font-medium">Years</div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <span className="badge bg-primary-100 text-primary-700 mb-3">About Us</span>
            <h2 className="section-heading mb-4">
              Latur's Premier Coaching Institute for Medical & Engineering
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Founded in 2009, Yashwant Classes has grown to become the most trusted name in
              competitive exam coaching in the Marathwada region. Our holistic approach combines
              conceptual depth, rigorous practice, and personalised mentoring to deliver
              exceptional results every year.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              We believe every student has the potential to succeed — our job is to unlock it
              through world-class teaching, the right environment, and unwavering support.
            </p>

            <div className="space-y-4 mb-8">
              {pillars.map((p) => (
                <div key={p.title} className="flex gap-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${p.color}`}>
                    <p.icon size={18} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-0.5">{p.title}</h3>
                    <p className="text-sm text-gray-600">{p.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <Link to="/about" className="btn-primary">
              Know More About Us <ArrowRight size={17} />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
