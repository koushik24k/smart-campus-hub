import React from 'react';
import { Link } from 'react-router-dom';
import { CalendarIcon, SearchIcon, PencilIcon, UsersIcon } from './components/icons/FeatureIcons';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-indigo-900 to-purple-900">
      {/* Hero Section - College Introduction */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }}></div>
        </div>

        {/* Floating Orbs */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        {/* Main Content */}
        <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
          {/* College Badge */}
          <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/30 rounded-full px-6 py-2 mb-8 backdrop-blur-sm">
            <span className="text-indigo-300 text-sm font-semibold tracking-wide">EST. 1980 • AUTONOMOUS INSTITUTION</span>
          </div>

          {/* College Name */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 leading-tight">
            KL University
          </h1>
          <p className="text-2xl md:text-3xl text-indigo-300 font-light mb-6">
            Smart Campus Hub
          </p>

          <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            A premier institution dedicated to excellence in education, innovation, and research. 
            Empowering students to become leaders and change-makers in their fields.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-20">
            <Link
              to="/events"
              className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full text-white font-semibold text-lg hover:scale-105 hover:shadow-2xl hover:shadow-indigo-500/50 transition-all duration-300"
            >
              Explore Campus
            </Link>
            <button className="px-8 py-4 bg-white/10 backdrop-blur-md rounded-full text-white font-semibold text-lg border border-white/20 hover:bg-white/20 transition-all duration-300">
              Virtual Tour
            </button>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { number: '5000+', label: 'Students', icon: '👨‍🎓' },
              { number: '300+', label: 'Faculty', icon: '👨‍🏫' },
              { number: '50+', label: 'Programs', icon: '📚' },
              { number: '100%', label: 'Placement', icon: '🎯' }
            ].map((stat, index) => (
              <div key={index} className="bg-white/5 backdrop-blur-md rounded-xl p-4 border border-white/10 hover:scale-105 transition-transform duration-300">
                <div className="text-3xl mb-2">{stat.icon}</div>
                <div className="text-2xl md:text-3xl font-bold text-white mb-1">{stat.number}</div>
                <div className="text-gray-400 text-sm font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
            <div className="w-1 h-3 bg-white/50 rounded-full"></div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-black/30 backdrop-blur-md">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">About KL University</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-white mb-6">Building Tomorrow's Leaders</h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                KL University stands as a beacon of academic excellence and innovation. With state-of-the-art 
                infrastructure and world-class faculty, we provide an environment that nurtures creativity, 
                critical thinking, and holistic development.
              </p>
              <p className="text-gray-300 leading-relaxed mb-6">
                Our commitment to quality education, combined with industry partnerships and research initiatives, 
                ensures that our graduates are well-prepared to excel in a rapidly evolving global landscape.
              </p>
              <div className="flex gap-4">
                <div className="bg-indigo-600/20 border border-indigo-500/30 rounded-lg px-6 py-3">
                  <div className="text-2xl font-bold text-indigo-400">NAAC A+</div>
                  <div className="text-xs text-gray-400">Accredited</div>
                </div>
                <div className="bg-purple-600/20 border border-purple-500/30 rounded-lg px-6 py-3">
                  <div className="text-2xl font-bold text-purple-400">NBA</div>
                  <div className="text-xs text-gray-400">Approved</div>
                </div>
                <div className="bg-pink-600/20 border border-pink-500/30 rounded-lg px-6 py-3">
                  <div className="text-2xl font-bold text-pink-400">NIRF</div>
                  <div className="text-xs text-gray-400">Ranked</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { title: 'Modern Labs', desc: 'Advanced research facilities', icon: '🔬' },
                { title: 'Smart Library', desc: 'Digital & physical resources', icon: '📖' },
                { title: 'Sports Complex', desc: 'World-class facilities', icon: '⚽' },
                { title: 'Innovation Hub', desc: 'Startup incubation center', icon: '💡' }
              ].map((facility, index) => (
                <div key={index} className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-indigo-500/50 hover:scale-105 transition-all duration-300">
                  <div className="text-4xl mb-3">{facility.icon}</div>
                  <h4 className="text-white font-bold mb-1">{facility.title}</h4>
                  <p className="text-gray-400 text-sm">{facility.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Departments/Programs */}
      <section className="py-20">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Academic Programs</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Explore diverse programs designed to shape your future
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { 
                name: 'Engineering', 
                programs: ['Computer Science', 'Electronics', 'Mechanical', 'Civil'],
                color: 'from-blue-500 to-cyan-500',
                icon: '⚙️'
              },
              { 
                name: 'Management', 
                programs: ['MBA', 'Finance', 'Marketing', 'HR'],
                color: 'from-green-500 to-emerald-500',
                icon: '💼'
              },
              { 
                name: 'Sciences', 
                programs: ['Physics', 'Chemistry', 'Mathematics', 'Biotechnology'],
                color: 'from-purple-500 to-pink-500',
                icon: '🧪'
              }
            ].map((dept, index) => (
              <div key={index} className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-white/30 transition-all duration-300 hover:scale-105">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${dept.color} mb-4 text-3xl`}>
                  {dept.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{dept.name}</h3>
                <ul className="space-y-2">
                  {dept.programs.map((program, idx) => (
                    <li key={idx} className="text-gray-300 flex items-center">
                      <span className="text-indigo-400 mr-2">•</span>
                      {program}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Campus Life - Digital Services */}
      <section className="py-20 bg-black/30 backdrop-blur-md">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Digital Campus Services</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Stay connected with everything happening on campus
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { icon: <CalendarIcon />, label: 'Campus Events', link: '/events', desc: 'Workshops, seminars & festivals' },
              { icon: <SearchIcon />, label: 'Lost & Found', link: '/lost-and-found', desc: 'Report & track items' },
              { icon: <PencilIcon />, label: 'Feedback', link: '/feedback', desc: 'Share your thoughts' },
              { icon: <UsersIcon />, label: 'Student Clubs', link: '/clubs', desc: 'Join & collaborate' }
            ].map((service, index) => (
              <Link
                key={index}
                to={service.link}
                className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:border-indigo-500/50 transition-all duration-300 hover:scale-105 hover:-translate-y-1 group"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 mb-4 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{service.label}</h3>
                <p className="text-gray-400 text-sm">{service.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials / Achievements */}
      <section className="py-20">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Achievements</h2>
            <p className="text-xl text-gray-300">Excellence recognized globally</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Research Excellence', desc: '500+ research papers published annually', icon: '🏆' },
              { title: 'Industry Partnerships', desc: 'Collaborations with Fortune 500 companies', icon: '🤝' },
              { title: 'Global Recognition', desc: 'Students placed in 30+ countries', icon: '🌍' }
            ].map((achievement, index) => (
              <div key={index} className="text-center bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:scale-105 transition-transform duration-300">
                <div className="text-6xl mb-4">{achievement.icon}</div>
                <h3 className="text-2xl font-bold text-white mb-3">{achievement.title}</h3>
                <p className="text-gray-300">{achievement.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 text-center">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Join Our Campus Community
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Be part of a vibrant ecosystem where innovation meets tradition
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/events"
              className="inline-block px-10 py-5 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full text-white font-bold text-lg hover:scale-105 hover:shadow-2xl hover:shadow-indigo-500/50 transition-all duration-300"
            >
              Get Started
            </Link>
            <button className="inline-block px-10 py-5 bg-white/10 backdrop-blur-md rounded-full text-white font-bold text-lg border border-white/20 hover:bg-white/20 transition-all duration-300">
              Contact Admissions
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
