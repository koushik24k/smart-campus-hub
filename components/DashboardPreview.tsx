import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { UsersIcon, CalendarIcon, BookOpenIcon, PencilIcon, SearchIcon, CheckCircleIcon } from './icons/FeatureIcons';

type Role = 'Student' | 'Faculty' | 'Admin';

interface DashboardItemProps {
  title: string;
  icon: React.ReactNode;
  className?: string;
  link?: string;
}

const DashboardItem: React.FC<DashboardItemProps> = ({ title, icon, className = '', link }) => {
  const content = (
    <>
      <div className="text-indigo-400 mb-2">{icon}</div>
      <p className="text-gray-300 text-sm font-medium">{title}</p>
    </>
  );

  if (link) {
    return (
      <Link to={link} className={`bg-gray-700/30 p-4 rounded-xl border border-gray-700/50 flex flex-col items-center justify-center text-center hover:bg-gray-700/50 hover:border-indigo-500/50 transition-all duration-300 ${className}`}>
        {content}
      </Link>
    );
  }

  return (
    <div className={`bg-gray-700/30 p-4 rounded-xl border border-gray-700/50 flex flex-col items-center justify-center text-center ${className}`}>
      {content}
    </div>
  );
};


const DashboardPreview: React.FC = () => {
  const [activeRole, setActiveRole] = useState<Role>('Student');

  const renderDashboard = () => {
    const animationKey = activeRole; // Use role as key to trigger animation
    switch (activeRole) {
      case 'Student':
        return (
          <div key={animationKey} className="grid grid-cols-4 grid-rows-3 gap-4 p-4 text-sm fade-in-up">
            <DashboardItem title="Upcoming Events" icon={<CalendarIcon />} className="col-span-4" link="/events" />
            <DashboardItem title="My Courses" icon={<BookOpenIcon />} className="col-span-2 row-span-2" />
            <DashboardItem title="Club Activities" icon={<UsersIcon />} className="col-span-2" link="/clubs" />
            <DashboardItem title="Lost & Found" icon={<SearchIcon />} className="col-span-2" link="/lost-and-found" />
          </div>
        );
      case 'Faculty':
        return (
          <div key={animationKey} className="grid grid-cols-3 grid-rows-2 gap-4 p-4 text-sm fade-in-up">
            <DashboardItem title="Manage Courses" icon={<BookOpenIcon />} className="col-span-2" />
            <DashboardItem title="View Feedback" icon={<PencilIcon />} link="/feedback" />
            <DashboardItem title="Student Grievances" icon={<UsersIcon />} className="col-span-3" link="/feedback" />
          </div>
        );
      case 'Admin':
        return (
          <div key={animationKey} className="grid grid-cols-3 grid-rows-2 gap-4 p-4 text-sm fade-in-up">
            <DashboardItem title="User Management" icon={<UsersIcon />} />
            <DashboardItem title="Campus Analytics" icon={<CheckCircleIcon />} />
            <DashboardItem title="Platform Settings" icon={<PencilIcon />} />
            <DashboardItem title="Broadcast Alert" icon={<CalendarIcon />} className="col-span-3" />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section id="dashboards" className="py-20 bg-gray-900/70">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Tailored For Your Role</h2>
          <p className="text-lg text-gray-400 mt-4 max-w-3xl mx-auto">
            Experience a personalized dashboard with tools and information relevant to you.
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-center mb-8 bg-gray-800/50 rounded-full p-1 border border-gray-700">
            {(['Student', 'Faculty', 'Admin'] as Role[]).map(role => (
              <button
                key={role}
                onClick={() => setActiveRole(role)}
                className={`w-1/3 px-4 py-2 text-md font-medium rounded-full transition-colors duration-300 focus:outline-none ${
                  activeRole === role
                    ? 'bg-indigo-600 text-white shadow'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {role}
              </button>
            ))}
          </div>
          
          <div className="bg-gray-800/50 border border-gray-700 rounded-xl shadow-2xl min-h-[350px] transition-all duration-500 overflow-hidden">
            {renderDashboard()}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DashboardPreview;