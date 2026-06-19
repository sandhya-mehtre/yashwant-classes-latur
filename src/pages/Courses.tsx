import { motion } from 'framer-motion';
import CourseCard from '@/components/CourseCard';
import CTASection from '@/components/CTASection';
import { courses } from '@/data/courses';

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

const process = [
  { step: '01', title: 'Visit or Call', desc: 'Come to our centre or call us to learn about programmes and batch schedules.' },
  { step: '02', title: 'Counselling', desc: 'Meet our academic counsellors who will guide you to the right course based on your goals.' },
  { step: '03', title: 'Diagnostic Test', desc: 'Take a free diagnostic test so we understand your current level and tailor your learning plan.' },
  { step: '04', title: 'Enrol & Begin', desc: 'Complete admission formalities and join your batch. Your journey to the top begins here!' },
];

export default function Courses() {
  return (
    <>
      {/* Hero */}
      <section className="py-20 bg-gradient-to-br from-primary-950 to-primary-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div {...fadeUp}>
            <span className="badge bg-accent-400/20 text-accent-400 mb-3">Programmes</span>
            <h1 className="font-display font-black text-4xl md:text-5xl mb-4">
              Courses Designed for Top Ranks
            </h1>
            <p className="text-primary-200 text-lg max-w-2xl mx-auto">
              Whether you're aiming for AIIMS, IIT, or top engineering colleges, we have a
              structured programme tailored for your goal and timeline.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-14">
            <h2 className="section-heading">All Programmes</h2>
            <p className="section-subheading">
              Choose the programme that matches your ambition
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course, index) => (
              <CourseCard key={course.id} course={course} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Admission Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-14">
            <span className="badge bg-primary-100 text-primary-700 mb-3">Process</span>
            <h2 className="section-heading">How to Join Yashwant Classes</h2>
            <p className="section-subheading">
              Simple 4-step process to get you started
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((p, index) => (
              <motion.div
                key={p.step}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card p-6 text-center"
              >
                <div className="w-12 h-12 rounded-full bg-primary-700 text-white font-display font-black text-lg flex items-center justify-center mx-auto mb-4">
                  {p.step}
                </div>
                <h3 className="font-display font-bold text-gray-900 mb-2">{p.title}</h3>
                <p className="text-sm text-gray-600">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Fee Note */}
      <section className="py-10 bg-accent-400/10 border-y border-accent-400/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-700 text-sm">
            💡 <strong>Scholarship Available:</strong> Merit-based fee concessions for students
            with 85%+ in their last exam. Contact us to know more.
          </p>
        </div>
      </section>

      <CTASection />
    </>
  );
}
