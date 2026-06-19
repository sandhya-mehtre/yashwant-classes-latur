import { motion } from 'framer-motion';
import { GalleryGrid } from '@/components/Gallery';

export default function Gallery() {
  return (
    <>
      {/* Hero */}
      <section className="py-20 bg-gradient-to-br from-primary-950 to-primary-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="badge bg-accent-400/20 text-accent-400 mb-3">Gallery</span>
            <h1 className="font-display font-black text-4xl md:text-5xl mb-4">
              Life at Yashwant Classes
            </h1>
            <p className="text-primary-200 text-lg max-w-2xl mx-auto">
              Glimpses of our classrooms, events, results, and the vibrant community that
              makes Yashwant Classes feel like home.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <GalleryGrid />
        </div>
      </section>
    </>
  );
}
