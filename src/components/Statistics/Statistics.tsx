import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { statistics } from '@/data/statistics';

export default function Statistics() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section ref={ref} className="py-16 bg-gradient-to-r from-primary-700 to-primary-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="font-display font-bold text-3xl text-white">
            Numbers That Speak for Themselves
          </h2>
          <p className="text-primary-300 mt-2">
            A legacy built on consistent results and student success
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {statistics.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center p-5 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20"
            >
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="font-display font-black text-3xl text-white">{stat.value}</div>
              <div className="text-primary-200 text-sm font-medium mt-1">{stat.label}</div>
              {stat.sublabel && (
                <div className="text-primary-400 text-xs mt-0.5">{stat.sublabel}</div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
