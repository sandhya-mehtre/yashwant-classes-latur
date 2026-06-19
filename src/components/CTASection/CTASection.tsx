import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, Phone } from 'lucide-react';

export default function CTASection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-primary-800 to-primary-950 rounded-3xl p-10 md:p-14 text-center relative overflow-hidden"
        >
          {/* Decorative circles */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-secondary-500/10 rounded-full translate-y-1/2 -translate-x-1/2 pointer-events-none" />

          <div className="relative">
            <span className="badge bg-accent-400/20 text-accent-400 mb-4 inline-block">
              🎓 2024–25 Admissions Open
            </span>
            <h2 className="font-display font-black text-3xl md:text-4xl text-white mb-4">
              Ready to Start Your Journey to{' '}
              <span className="text-accent-400">NEET / JEE / CET</span> Success?
            </h2>
            <p className="text-primary-300 text-lg mb-8 max-w-2xl mx-auto">
              Join Latur's most trusted coaching institute. Limited seats available for the
              2024–25 batch. Apply today and take the first step towards your dream college.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/contact" className="btn-secondary gap-2">
                Apply Now <ArrowRight size={17} />
              </Link>
              <a href="tel:+919876543210" className="btn-outline border-white/40 text-white hover:bg-white/10 hover:text-white gap-2">
                <Phone size={16} />
                Call Us Today
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
