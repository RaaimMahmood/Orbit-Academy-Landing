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
  image: string;
  imageAlt: string;
}

export const courses: Course[] = [
  { title: 'Graphic Designing', category: 'Design & Creative', description: 'Learn visual design fundamentals and build polished graphics for digital and print media.', icon: 'PenTool', image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1400&q=85', imageAlt: 'Colorful visual design work laid out on a designer’s screen' },
  { title: 'Digital Marketing', category: 'Business & E-Commerce', description: 'Explore practical digital channels, audience strategy, content, and campaign fundamentals.', icon: 'Megaphone', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=85', imageAlt: 'Digital marketing analytics displayed on a laptop' },
  { title: 'Video Editing', category: 'Design & Creative', description: 'Develop the creative and technical skills to shape engaging video stories.', icon: 'Clapperboard', image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1400&q=85', imageAlt: 'Video production camera and editing equipment' },
  { title: 'Computer Basics', category: 'Professional & Foundational', description: 'Build confidence with essential computer operations and everyday digital tools.', icon: 'Monitor', image: 'https://images.unsplash.com/photo-1584697964358-3e14ca57658b?auto=format&fit=crop&w=1400&q=85', imageAlt: 'A learner getting started with a laptop and digital tools' },
  { title: 'CyberSecurity', category: 'Technology & Development', description: 'Understand core security concepts, safe practices, threats, and protection strategies.', icon: 'ShieldCheck', image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1400&q=85', imageAlt: 'Abstract cybersecurity network visualization' },
  { title: 'Web Development', category: 'Technology & Development', description: 'Create responsive websites using modern web technologies and structured development practices.', icon: 'Code2', image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=85', imageAlt: 'Web developer working on code at a laptop' },
  { title: 'Ecommerce (eBay, Etsy, etc.)', category: 'Business & E-Commerce', description: 'Learn the fundamentals of online marketplaces and building an ecommerce presence.', icon: 'ShoppingBag', image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1400&q=85', imageAlt: 'Online retail customer making a digital payment' },
  { title: 'AutoCAD and Revit', category: 'Design & Creative', description: 'Explore technical drafting and building design workflows in AutoCAD and Revit.', icon: 'Boxes', image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=85', imageAlt: 'Architectural plans and technical building design' },
  { title: 'Spoken English', category: 'Professional & Foundational', description: 'Strengthen spoken communication, vocabulary, confidence, and everyday fluency.', icon: 'MessagesSquare', image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1400&q=85', imageAlt: 'Speaker addressing an audience from a stage' },
  { title: 'AI Essentials', category: 'Technology & Development', description: 'Discover practical AI concepts and how intelligent tools support modern work.', icon: 'Sparkles', image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1400&q=85', imageAlt: 'Abstract visualization of artificial intelligence' },
  { title: 'Cloud Computing and Networking Essentials', category: 'Technology & Development', description: 'Learn foundational cloud concepts, connectivity, and network essentials.', icon: 'CloudCog', image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1400&q=85', imageAlt: 'Connected digital network surrounding the Earth' },
  { title: 'Diploma in IT (DIT)', category: 'Professional & Foundational', description: 'Build a broad foundation across core computing skills for academic and professional growth.', icon: 'GraduationCap', image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1400&q=85', imageAlt: 'A focused learning environment with students and computers' },
];
