export interface Course {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  duration: string;
  eligibility: string;
  features: string[];
  icon: string;
  color: 'blue' | 'orange' | 'green' | 'purple' | 'red';
  popular?: boolean;
}
