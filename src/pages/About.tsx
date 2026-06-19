import { motion } from 'framer-motion';
import { Target, Eye, Award } from 'lucide-react';
import DirectorMessage from '@/components/DirectorMessage';
import CTASection from '@/components/CTASection';

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

const achievements = [
  { year: '2023', highlight: '47 students selected in NEET with rank under 5000' },
  { year: '2023', highlight: '28 JEE Mains qualifiers including 3 IIT selections' },
  { year: '2022', highlight: 'Institute of the Year award — Marathwada Education Summit' },
  { year: '2022', highlight: '95.4% overall result rate — highest in Latur district' },
  { year: '2021', highlight: '500th NEET selection milestone celebrated' },
  { year: '2020', highlight: 'Launched digital learning platform & online test series' },
  { year: '2019', highlight: 'Expanded to second campus with 1000+ student capacity' },
  { year: '2009', highlight: 'Founded by Yashwant Patil Sir with a vision for Marathwada' },
];

const whyUs = [
  'Dedicated faculty for every subject',
  'Daily doubt-clearing sessions',
  'All-India mock test series',
  'Parent-teacher regular meetings',
  'Digital notes & video lectures',
  'One-on-one mentoring sessions',
  'Scholarship & college guidance',
  'Hostel facilities available nearby',
];

export default function About() {
  return (
    <>
      {/* Hero */}
      <section className="py-20 bg-gradient-to-br from-primary-950 to-primary-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div {...fadeUp}>
            <span className="badge bg-accent-400/20 text-accent-400 mb-3">About Us</span>
            <h1 className="font-display font-black text-4xl md:text-5xl mb-4">
              15+ Years of Shaping Futures in Latur
            </h1>
            <p className="text-primary-200 text-lg leading-relaxed max-w-2xl mx-auto">
              From a single classroom in 2009 to Latur's most trusted coaching institute —
              our journey has always been about one thing: your success.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Institute Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-14 items-center">
          <motion.div {...fadeUp}>
            <span className="badge bg-primary-100 text-primary-700 mb-3">Our Story</span>
            <h2 className="section-heading mb-5">Building Champions Since 2009</h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Yashwant Classes was founded with a singular mission: to make world-class coaching
                accessible to students in the Marathwada region. For too long, talented students
                from Latur had to travel to Pune or Mumbai to get quality NEET and JEE preparation.
                We changed that.
              </p>
              <p>
                Today, with over 5000 alumni spread across India's top medical and engineering
                colleges, Yashwant Classes stands as proof that geography is no barrier to
                excellence. Our faculty — many of whom are IITians and doctors themselves — bring
                genuine expertise and passion to every classroom.
              </p>
              <p>
                We offer a holistic environment that goes beyond textbooks: mentoring, career
                counselling, digital resources, and a community of driven peers. When students
                walk through our doors, they join a family committed to their growth.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl overflow-hidden shadow-2xl aspect-[4/3]"
          >
            <img
              src="https://images.unsplash.com/photo-1577896851231-70ef18881754?w=800&q=80"
              alt="Yashwant Classes campus"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-8">
          <motion.div
            {...fadeUp}
            className="card p-8 border-t-4 border-primary-700"
          >
            <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center mb-5">
              <Eye size={22} className="text-primary-700" />
            </div>
            <h3 className="font-display font-bold text-2xl text-gray-900 mb-3">Our Vision</h3>
            <p className="text-gray-600 leading-relaxed">
              To be the most respected coaching institution in Maharashtra — one that produces
              not just rank-holders, but confident, disciplined, and compassionate professionals
              who make a difference in society.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="card p-8 border-t-4 border-secondary-500"
          >
            <div className="w-12 h-12 rounded-xl bg-secondary-100 flex items-center justify-center mb-5">
              <Target size={22} className="text-secondary-600" />
            </div>
            <h3 className="font-display font-bold text-2xl text-gray-900 mb-3">Our Mission</h3>
            <p className="text-gray-600 leading-relaxed">
              To deliver superior academic coaching through expert faculty, rigorous practice,
              and personalised mentoring — making quality education accessible to every deserving
              student in the Marathwada region, regardless of background.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Director Message */}
      <DirectorMessage />

      {/* Achievements Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-14">
            <span className="badge bg-accent-400/20 text-accent-500 mb-3">Milestones</span>
            <h2 className="section-heading">Our Key Achievements</h2>
          </motion.div>

          <div className="relative pl-8 border-l-2 border-primary-200 space-y-8">
            {achievements.map((a, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.07 }}
                className="relative"
              >
                <div className="absolute -left-[41px] w-5 h-5 rounded-full bg-primary-700 border-2 border-white shadow" />
                <div className="flex items-start gap-3">
                  <span className="badge bg-primary-100 text-primary-700 shrink-0">{a.year}</span>
                  <p className="text-gray-700 leading-relaxed pt-0.5">{a.highlight}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-primary-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-14">
            <span className="badge bg-accent-400/20 text-accent-400 mb-3">Why Us</span>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-white">
              What Makes Us Different
            </h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {whyUs.map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.07 }}
                className="flex items-start gap-3 bg-primary-900/50 border border-primary-800 rounded-xl p-4"
              >
                <Award size={18} className="text-accent-400 shrink-0 mt-0.5" />
                <span className="text-primary-200 text-sm">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
