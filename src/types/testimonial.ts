export interface Testimonial {
  id: string;
  name: string;
  course: string;
  year: string;
  rank?: string;
  score?: string;
  college?: string;
  quote: string;
  avatar: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: 'classroom' | 'results' | 'events' | 'campus' | 'activities';
  caption?: string;
}

export interface Statistic {
  id: string;
  value: string;
  label: string;
  sublabel?: string;
  icon: string;
}
