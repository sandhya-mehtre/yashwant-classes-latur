import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, Users, CheckCircle, ArrowRight } from 'lucide-react';
import type { Course } from '@/types/course';

interface CourseCardProps {
  course: Course;
  index?: number;
}

const colorMap: Record<Course['color'], { border: string; badge: string; icon: string }> = {
  blue:   { border: 'border-blue-200 hover:border-blue-400',   badge: 'bg-blue-100 text-blue-700',   icon: 'bg-blue-600' },
  orange: { border: 'border-orange-200 hover:border-orange-400', badge: 'bg-orange-100 text-orange-700', icon: 'bg-orange-500' },
  green:  { border: 'border-green-200 hover:border-green-400',  badge: 'bg-green-100 text-green-700',  icon: 'bg-green-600' },
  purple: { border: 'border-purple-200 hover:border-purple-400', badge: 'bg-purple-100 text-purple-700', icon: 'bg-purple-600' },
  red:    { border: 'border-red-200 hover:border-red-400',    badge: 'bg-red-100 text-red-700',    icon: 'bg-red-600' },
};

export default function CourseCard({ course, index = 0 }: CourseCardProps) {
  const colors = colorMap[course.color];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`card border-2 ${colors.border} transition-all duration-300 flex flex-col overflow-hidden group`}
    >
      {/* Header */}
      <div className="p-6 pb-4">
        <div className="flex items-start justify-between mb-4">
          <div className={`w-12 h-12 rounded-xl ${colors.icon} flex items-center justify-center text-2xl shadow-md`}>
            {course.icon}
          </div>
          {course.popular && (
            <span className="badge bg-secondary-100 text-secondary-700 text-[10px]">
              🔥 Popular
            </span>
          )}
        </div>
        <h3 className="font-display font-bold text-xl text-gray-900 mb-1">{course.title}</h3>
        <p className={`text-xs font-semibold uppercase tracking-wide ${colors.badge.split(' ')[1]} mb-3`}>
          {course.subtitle}
        </p>
        <p className="text-sm text-gray-600 leading-relaxed">{course.description}</p>
      </div>

      {/* Meta */}
      <div className="px-6 py-3 border-t border-gray-100 flex gap-4">
        <div className="flex items-center gap-1.5 text-xs text-gray-500">
          <Clock size={13} />
          {course.duration}
        </div>
        <div className="flex items-center gap-1.5 text-xs text-gray-500">
          <Users size={13} />
          {course.eligibility}
        </div>
      </div>

      {/* Features */}
      <div className="px-6 py-4 flex-1">
        <ul className="space-y-1.5">
          {course.features.slice(0, 4).map((f) => (
            <li key={f} className="flex items-start gap-2 text-sm text-gray-700">
              <CheckCircle size={14} className="text-green-500 mt-0.5 shrink-0" />
              {f}
            </li>
          ))}
        </ul>
      </div>

      {/* CTA */}
      <div className="px-6 pb-6">
        <Link
          to="/contact"
          className="btn-primary w-full justify-center text-sm group-hover:bg-primary-800"
        >
          Enquire Now <ArrowRight size={15} />
        </Link>
      </div>
    </motion.div>
  );
}
