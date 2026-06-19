import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-md"
      >
        <div className="font-display font-black text-[120px] leading-none text-primary-100 select-none">
          404
        </div>
        <h1 className="font-display font-bold text-2xl text-gray-900 mb-3 -mt-4">
          Page Not Found
        </h1>
        <p className="text-gray-600 mb-8">
          The page you're looking for doesn't exist or has been moved. Let's get you back on track.
        </p>
        <Link to="/" className="btn-primary gap-2">
          <ArrowLeft size={17} />
          Back to Home
        </Link>
      </motion.div>
    </div>
  );
}
