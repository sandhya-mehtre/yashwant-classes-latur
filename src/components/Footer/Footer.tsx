import { Link } from 'react-router-dom';
import { GraduationCap, Phone, Mail, MapPin, Facebook, Youtube, Instagram } from 'lucide-react';

const quickLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/courses', label: 'Courses' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
];

const courseLinks = [
  { to: '/courses', label: 'NEET Preparation' },
  { to: '/courses', label: 'JEE Mains & Advanced' },
  { to: '/courses', label: 'MHT-CET' },
  { to: '/courses', label: 'Foundation (8–10th)' },
  { to: '/courses', label: 'Board Exam Prep' },
];

export default function Footer() {
  return (
    <footer className="bg-primary-950 text-gray-300">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <Link to="/" className="flex items-center gap-2.5 mb-4">
            <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-primary-600">
              <GraduationCap size={20} className="text-white" />
            </div>
            <div>
              <div className="font-display font-bold text-white text-base">Yashwant Classes</div>
              <div className="text-xs text-primary-400">Latur, Maharashtra</div>
            </div>
          </Link>
          <p className="text-sm text-gray-400 leading-relaxed mb-5">
            Premier coaching institute for NEET, JEE, MHT-CET, and Foundation programmes.
            Shaping brilliant futures from the heart of Latur since 2009.
          </p>
          <div className="flex gap-3">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-primary-800 hover:bg-primary-600 flex items-center justify-center transition-colors"
              aria-label="Facebook"
            >
              <Facebook size={15} />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-primary-800 hover:bg-red-600 flex items-center justify-center transition-colors"
              aria-label="YouTube"
            >
              <Youtube size={15} />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-primary-800 hover:bg-pink-600 flex items-center justify-center transition-colors"
              aria-label="Instagram"
            >
              <Instagram size={15} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-display font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2">
            {quickLinks.map((link) => (
              <li key={link.to + link.label}>
                <Link
                  to={link.to}
                  className="text-sm text-gray-400 hover:text-accent-400 transition-colors"
                >
                  → {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Courses */}
        <div>
          <h3 className="font-display font-semibold text-white mb-4">Our Courses</h3>
          <ul className="space-y-2">
            {courseLinks.map((link) => (
              <li key={link.label}>
                <Link
                  to={link.to}
                  className="text-sm text-gray-400 hover:text-accent-400 transition-colors"
                >
                  → {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-display font-semibold text-white mb-4">Contact Us</h3>
          <ul className="space-y-3">
            <li className="flex gap-2.5 text-sm text-gray-400">
              <MapPin size={16} className="text-accent-400 mt-0.5 shrink-0" />
              <span>
                Near Collectorate, Udgir Road,
                <br />
                Latur – 413 512, Maharashtra
              </span>
            </li>
            <li>
              <a
                href="tel:+919876543210"
                className="flex gap-2.5 text-sm text-gray-400 hover:text-accent-400 transition-colors"
              >
                <Phone size={16} className="text-accent-400 shrink-0" />
                +91 98765 43210
              </a>
            </li>
            <li>
              <a
                href="mailto:info@yashwantclasseslatur.com"
                className="flex gap-2.5 text-sm text-gray-400 hover:text-accent-400 transition-colors"
              >
                <Mail size={16} className="text-accent-400 shrink-0" />
                info@yashwantclasseslatur.com
              </a>
            </li>
          </ul>

          <div className="mt-5 p-3 bg-primary-900 rounded-lg text-xs text-gray-400">
            <p className="text-accent-400 font-semibold mb-1">Office Hours</p>
            <p>Mon – Sat: 8:00 AM – 7:00 PM</p>
            <p>Sunday: 10:00 AM – 2:00 PM</p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-primary-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Yashwant Classes, Latur. All rights reserved.</p>
          <p>Designed with ❤️ for student success</p>
        </div>
      </div>
    </footer>
  );
}
