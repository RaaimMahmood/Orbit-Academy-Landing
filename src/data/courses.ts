export type CourseCategory =
  | 'Design & Creative'
  | 'Technology & Development'
  | 'Business & E-Commerce'
  | 'Professional & Foundational';

export interface Course {
  title: string;
  category: CourseCategory;
  description: string;
  icon: string;
}

export const courses: Course[] = [
  { title: 'Graphic Designing', category: 'Design & Creative', description: 'Learn visual design fundamentals and build polished graphics for digital and print media.', icon: 'PenTool' },
  { title: 'Digital Marketing', category: 'Business & E-Commerce', description: 'Explore practical digital channels, audience strategy, content, and campaign fundamentals.', icon: 'Megaphone' },
  { title: 'Video Editing', category: 'Design & Creative', description: 'Develop the creative and technical skills to shape engaging video stories.', icon: 'Clapperboard' },
  { title: 'Computer Basics', category: 'Professional & Foundational', description: 'Build confidence with essential computer operations and everyday digital tools.', icon: 'Monitor' },
  { title: 'CyberSecurity', category: 'Technology & Development', description: 'Understand core security concepts, safe practices, threats, and protection strategies.', icon: 'ShieldCheck' },
  { title: 'Web Development', category: 'Technology & Development', description: 'Create responsive websites using modern web technologies and structured development practices.', icon: 'Code2' },
  { title: 'Ecommerce (eBay, Etsy, etc.)', category: 'Business & E-Commerce', description: 'Learn the fundamentals of online marketplaces and building an ecommerce presence.', icon: 'ShoppingBag' },
  { title: 'AutoCAD and Revit', category: 'Design & Creative', description: 'Explore technical drafting and building design workflows in AutoCAD and Revit.', icon: 'Boxes' },
  { title: 'Spoken English', category: 'Professional & Foundational', description: 'Strengthen spoken communication, vocabulary, confidence, and everyday fluency.', icon: 'MessagesSquare' },
  { title: 'AI Essentials', category: 'Technology & Development', description: 'Discover practical AI concepts and how intelligent tools support modern work.', icon: 'Sparkles' },
  { title: 'Cloud Computing and Networking Essentials', category: 'Technology & Development', description: 'Learn foundational cloud concepts, connectivity, and network essentials.', icon: 'CloudCog' },
  { title: 'Diploma in IT (DIT)', category: 'Professional & Foundational', description: 'Build a broad foundation across core computing skills for academic and professional growth.', icon: 'GraduationCap' },
];
