import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Quote } from 'lucide-react';

export default function DirectorMessage() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section ref={ref} className="py-20 bg-primary-950 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary-800/30 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-secondary-500/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="badge bg-accent-400/20 text-accent-400 mb-3">Leadership</span>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-white">
            Message from the Director
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10 items-center">
          {/* Director photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-2 flex flex-col items-center text-center"
          >
            <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-accent-400 shadow-2xl mb-4">
              <img
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80"
                alt="Director Yashwant Sir"
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="font-display font-bold text-xl text-white">Yashwant Patil Sir</h3>
            <p className="text-accent-400 font-medium text-sm mt-1">
              Founder & Director
            </p>
            <p className="text-primary-400 text-xs mt-0.5">
              M.Sc., B.Ed. | 20+ Years in Education
            </p>
          </motion.div>

          {/* Message */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <Quote size={40} className="text-accent-400/30 mb-4" />
            <blockquote className="space-y-4 text-primary-200 text-lg leading-relaxed">
              <p>
                "When I started Yashwant Classes in 2009, my vision was simple — to give students
                from Latur and the Marathwada region the same quality of coaching available in
                Pune and Mumbai, right here in their hometown."
              </p>
              <p>
                "Over 15 years, I have seen thousands of students walk through our doors with
                dreams and walk out with ranks. Each one of them has been our greatest achievement.
                We don't just teach subjects — we build character, discipline, and the confidence
                to face any exam in life."
              </p>
              <p>
                "To every student who joins us: I personally commit to your success. This is not
                just a coaching centre — this is your second home."
              </p>
            </blockquote>
            <div className="mt-6 flex items-center gap-4">
              <div className="h-px flex-1 bg-primary-700" />
              <span className="text-accent-400 font-display font-semibold text-sm">
                — Yashwant Patil Sir
              </span>
              <div className="h-px flex-1 bg-primary-700" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
