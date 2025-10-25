import React from 'react';
import { Link } from 'react-router-dom';
import { LockIcon, BellIcon, PencilIcon, CalendarIcon, UsersIcon, CheckCircleIcon, SearchIcon, BookOpenIcon } from './icons/FeatureIcons';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay: string;
  href?: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description, delay, href }) => {
  const cardContent = (
    <div className={`bg-gray-800/50 h-full p-6 rounded-lg border border-gray-700 hover:border-indigo-500/80 hover:bg-gray-800/80 transition-all duration-300 transform hover:-translate-y-2 fade-in-up ${delay}`}>
      <div className="flex items-center justify-center h-12 w-12 rounded-md bg-indigo-600 text-white mb-4 shadow-lg shadow-indigo-600/30">
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
      <p className="text-gray-400">{description}</p>
    </div>
  );

  if (href) {
    return (
      <Link to={href} className="block h-full">
        {cardContent}
      </Link>
    );
  }

  return cardContent;
};

const Features: React.FC = () => {
  const features = [
    {
      icon: <LockIcon />,
      title: 'Role-Based Access',
      description: 'Personalized dashboards for Students, Faculty, and Admins for a tailored experience.',
    },
    {
      icon: <BellIcon />,
      title: 'Real-Time Notifications',
      description: 'Stay instantly updated on events, lost items, and important campus alerts.',
    },
    {
      icon: <PencilIcon />,
      title: 'Feedback & Grievance Portal',
      description: 'Your voice matters. Share feedback and raise grievances seamlessly.',
      href: '/feedback',
    },
    {
      icon: <CalendarIcon />,
      title: 'Event Management',
      description: 'Discover, create, and coordinate all campus happenings in one place.',
      href: '/events',
    },
    {
      icon: <UsersIcon />,
      title: 'Club Dashboards',
      description: 'Organize, promote, and grow your student organizations with dedicated tools.',
      href: '/clubs',
    },
    {
      icon: <CheckCircleIcon />,
      title: 'Campus Polls & Announcements',
      description: 'Engage in decisions and stay informed about what shapes your campus.',
    },
    {
      icon: <SearchIcon />,
      title: 'Lost & Found',
      description: 'Quickly report lost items and browse found items to reunite with your belongings.',
      href: '/lost-and-found',
    },
    {
      icon: <BookOpenIcon />,
      title: 'Resource Sharing',
      description: 'A central hub for sharing academic resources, notes, and collaborative materials.'
    }
  ];

  return (
    <section id="features" className="py-20 bg-gray-900/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white fade-in-up">A Unified Campus Ecosystem</h2>
          <p className="text-lg text-gray-400 mt-4 max-w-3xl mx-auto fade-in-up delay-200">
            Say goodbye to scattered information. Our platform integrates all essential campus services into a single, intuitive hub.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} delay={`delay-${(index + 1) * 100}`} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
