import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import Hero from '@/components/Hero';
import { AboutPreview } from '@/components/About';
import DirectorMessage from '@/components/DirectorMessage';
import Statistics from '@/components/Statistics';
import Testimonials from '@/components/Testimonials';
import CTASection from '@/components/CTASection';
import CourseCard from '@/components/CourseCard';
import { courses } from '@/data/courses';

const whyChooseUs = [
  { title: 'IIT & Medical Alumni Faculty', desc: 'Learn from doctors and IITians who\'ve been through the same exams.' },
  { title: 'Small Batch Sizes', desc: 'Intimate batches ensure every student gets individual attention.' },
  { title: 'All-India Test Series', desc: 'Benchmark your performance against students across the country.' },
  { title: 'Doubt Clearing Every Day', desc: 'Dedicated daily doubt sessions — no question left unanswered.' },
  { title: 'Digital Study Resources', desc: 'Online notes, video lectures, and practice paper access 24/7.' },
  { title: 'Parent Progress Reports', desc: 'Regular updates and meetings to keep parents informed and involved.' },
];

function WhyChooseUs() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section ref={ref} className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="badge bg-secondary-100 text-secondary-700 mb-3">Our Edge</span>
          <h2 className="section-heading">Why Choose Yashwant Classes?</h2>
          <p className="section-subheading">
            More than coaching — a complete ecosystem for academic excellence
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyChooseUs.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="card p-6 flex gap-4"
            >
              <CheckCircle2 size={22} className="text-primary-700 shrink-0 mt-0.5" />
              <div>
                <h3 className="font-display font-semibold text-gray-900 mb-1">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CoursesSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="badge bg-primary-100 text-primary-700 mb-3">Programmes</span>
          <h2 className="section-heading">Courses We Offer</h2>
          <p className="section-subheading">
            Comprehensive coaching for every stage — from foundation to final rank
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {courses.slice(0, 3).map((course, index) => (
            <CourseCard key={course.id} course={course} index={index} />
          ))}
        </div>

        <div className="text-center">
          <Link to="/courses" className="btn-outline">
            View All Courses <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <CoursesSection />
      <DirectorMessage />
      <Statistics />
      <WhyChooseUs />
      <Testimonials />
      <CTASection />
    </>
  );
}
