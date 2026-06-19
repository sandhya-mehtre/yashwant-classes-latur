import type { GalleryImage } from '@/types/testimonial';

export const galleryImages: GalleryImage[] = [
  {
    id: 'g1',
    src: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&q=80',
    alt: 'Students studying in classroom',
    category: 'classroom',
    caption: 'State-of-the-art classrooms with smart boards',
  },
  {
    id: 'g2',
    src: 'https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?w=600&q=80',
    alt: 'Annual prize distribution ceremony',
    category: 'events',
    caption: 'Annual Prize Distribution 2023',
  },
  {
    id: 'g3',
    src: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&q=80',
    alt: 'Students writing exam',
    category: 'activities',
    caption: 'All-India Mock Test Series in progress',
  },
  {
    id: 'g4',
    src: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&q=80',
    alt: 'NEET result toppers board',
    category: 'results',
    caption: 'NEET 2023 Toppers — Proud Moments',
  },
  {
    id: 'g5',
    src: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=600&q=80',
    alt: 'Library and study room',
    category: 'campus',
    caption: 'Well-stocked library with digital resources',
  },
  {
    id: 'g6',
    src: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80',
    alt: 'Science seminar',
    category: 'events',
    caption: 'Annual Science Seminar & Quiz Competition',
  },
  {
    id: 'g7',
    src: 'https://images.unsplash.com/photo-1581078426770-6d336e5de7bf?w=600&q=80',
    alt: 'Chemistry lab session',
    category: 'classroom',
    caption: 'Practical Chemistry Lab Sessions',
  },
  {
    id: 'g8',
    src: 'https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=600&q=80',
    alt: 'JEE toppers',
    category: 'results',
    caption: 'JEE 2023 Results — Best in Latur region',
  },
  {
    id: 'g9',
    src: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=80',
    alt: 'Student counselling session',
    category: 'activities',
    caption: 'Career Counselling Workshop',
  },
  {
    id: 'g10',
    src: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?w=600&q=80',
    alt: 'Institute building',
    category: 'campus',
    caption: 'Yashwant Classes Latur — Main Campus',
  },
  {
    id: 'g11',
    src: 'https://images.unsplash.com/photo-1565688534245-05d6b5be184a?w=600&q=80',
    alt: 'Teachers with students',
    category: 'activities',
    caption: 'Mentor-Student Interaction Programme',
  },
  {
    id: 'g12',
    src: 'https://images.unsplash.com/photo-1606761568499-6d2451b23c66?w=600&q=80',
    alt: 'NEET counselling',
    category: 'results',
    caption: 'NEET Admission Guidance for 2024 batch',
  },
];

export const galleryCategories = [
  { id: 'all', label: 'All' },
  { id: 'classroom', label: 'Classrooms' },
  { id: 'results', label: 'Results' },
  { id: 'events', label: 'Events' },
  { id: 'campus', label: 'Campus' },
  { id: 'activities', label: 'Activities' },
] as const;
