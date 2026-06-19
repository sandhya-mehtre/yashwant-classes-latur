import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, MessageSquare } from 'lucide-react';
import ContactForm from '@/components/ContactForm';

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

const contactDetails = [
  {
    icon: MapPin,
    title: 'Our Address',
    lines: ['Near Collectorate, Udgir Road,', 'Latur – 413 512, Maharashtra, India'],
    color: 'text-primary-700 bg-primary-100',
  },
  {
    icon: Phone,
    title: 'Call Us',
    lines: ['+91 98765 43210', '+91 87654 32109'],
    color: 'text-secondary-600 bg-secondary-100',
    href: 'tel:+919876543210',
  },
  {
    icon: Mail,
    title: 'Email Us',
    lines: ['info@yashwantclasseslatur.com', 'admissions@yashwantclasseslatur.com'],
    color: 'text-green-700 bg-green-100',
    href: 'mailto:info@yashwantclasseslatur.com',
  },
  {
    icon: Clock,
    title: 'Office Hours',
    lines: ['Mon – Sat: 8:00 AM – 7:00 PM', 'Sunday: 10:00 AM – 2:00 PM'],
    color: 'text-purple-700 bg-purple-100',
  },
];

export default function Contact() {
  return (
    <>
      {/* Hero */}
      <section className="py-20 bg-gradient-to-br from-primary-950 to-primary-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="badge bg-accent-400/20 text-accent-400 mb-3">Contact</span>
            <h1 className="font-display font-black text-4xl md:text-5xl mb-4">
              Let's Talk About Your Future
            </h1>
            <p className="text-primary-200 text-lg max-w-xl mx-auto">
              Have questions about admissions, courses, or fees? Reach out — we're here to help
              you take the right step.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact info cards */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactDetails.map((detail, index) => (
              <motion.div
                key={detail.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card p-6 text-center"
              >
                <div className={`w-12 h-12 rounded-xl ${detail.color} flex items-center justify-center mx-auto mb-4`}>
                  <detail.icon size={20} />
                </div>
                <h3 className="font-display font-semibold text-gray-900 mb-2">{detail.title}</h3>
                {detail.href ? (
                  <a href={detail.href} className="text-sm text-gray-600 hover:text-primary-700 transition-colors">
                    {detail.lines.map((line) => (
                      <div key={line}>{line}</div>
                    ))}
                  </a>
                ) : (
                  <div className="text-sm text-gray-600">
                    {detail.lines.map((line) => (
                      <div key={line}>{line}</div>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Form + Map */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-14">
          {/* Form */}
          <motion.div {...fadeUp}>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center">
                <MessageSquare size={18} className="text-primary-700" />
              </div>
              <div>
                <h2 className="font-display font-bold text-2xl text-gray-900">Send an Enquiry</h2>
                <p className="text-sm text-gray-500">We'll respond within 24 hours</p>
              </div>
            </div>
            <div className="card p-8">
              <ContactForm />
            </div>
          </motion.div>

          {/* Map + directions */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display font-bold text-2xl text-gray-900 mb-6">Find Us Here</h2>
            {/* Google Maps iframe placeholder */}
            <div className="rounded-2xl overflow-hidden shadow-lg mb-6 aspect-[4/3] bg-gray-100">
              <iframe
                title="Yashwant Classes Latur location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d60737.58505948068!2d76.50878674069595!3d18.40359618534!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcf5b7dde3de405%3A0xad4ec369474a7ba0!2sLatur%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1718000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="card p-6 space-y-4">
              <h3 className="font-display font-semibold text-gray-900">How to Reach Us</h3>
              <div className="text-sm text-gray-600 space-y-2">
                <p>🚌 <strong>By Bus:</strong> Take any bus to Latur Central Bus Stand, then auto-rickshaw to Udgir Road (5 mins).</p>
                <p>🚂 <strong>By Train:</strong> Latur Railway Station → Auto / cab to Yashwant Classes (~10 mins).</p>
                <p>🚗 <strong>By Road:</strong> On NH 361. Landmark — Near District Collectorate Office.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
