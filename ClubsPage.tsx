import React, { useState, useEffect, useMemo } from 'react';
import { SearchIcon as SearchIconSm, UsersIcon as UsersIconSm } from './components/icons/FeatureIcons';
import { fetchClubs, Club } from './services/api';
import LoadingSpinner from './components/LoadingSpinner';
import SkeletonLoader from './components/SkeletonLoader';
import { useToast } from './contexts/ToastContext';

const ClubsPage: React.FC = () => {
  const { showToast } = useToast();
  const [allClubs, setAllClubs] = useState<Club[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'name' | 'members'>('name');

  useEffect(() => {
    const loadClubs = async () => {
      setLoading(true);
      try {
        const data = await fetchClubs();
        setAllClubs(data);
        showToast(`Loaded ${data.length} clubs successfully`, 'success');
      } catch (error) {
        console.error("Failed to fetch clubs", error);
        setAllClubs([]);
        showToast('Failed to load clubs. Using offline data.', 'warning');
      } finally {
        setLoading(false);
      }
    };
    loadClubs();
  }, [showToast]);

  const filteredClubs = useMemo(() => {
    const filtered = allClubs.filter(club => 
      club.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      club.tagline.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    return filtered.sort((a, b) => {
      if (sortBy === 'members') return b.members - a.members;
      return a.name.localeCompare(b.name);
    });
  }, [allClubs, searchTerm, sortBy]);

  const renderContent = () => {
    if (loading) {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <SkeletonLoader type="list" count={6} />
        </div>
      );
    }
    
    if (filteredClubs.length === 0) {
      return (
        <div className="text-center py-16 text-gray-500 fade-in-up">
          <p className="text-xl">No clubs found matching your search.</p>
          <button 
            onClick={() => setSearchTerm('')}
            className="mt-4 text-indigo-400 hover:text-indigo-300 underline"
          >
            Clear search
          </button>
        </div>
      );
    }
    
    return (
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredClubs.map((club, index) => (
            <div 
              key={club.id} 
              className="bg-gray-800/50 border border-gray-700 rounded-lg p-6 text-center card-interactive hover-lift stagger-item"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-5xl mb-4 flex justify-center items-center h-16 w-16 bg-gray-700/50 mx-auto rounded-full transform transition-transform duration-300 hover:scale-125 hover:rotate-12">
                {club.logo}
              </div>
              <h3 className="text-xl font-bold text-white hover:text-indigo-400 transition-colors">{club.name}</h3>
              <p className="text-gray-400 text-sm mt-1 mb-4">{club.tagline}</p>
              <div className="flex justify-center items-center text-xs text-gray-500 gap-2 mb-4">
                <UsersIconSm />
                <span className="font-semibold">{club.members} Members</span>
              </div>
              <button 
                onClick={() => showToast(`Viewing ${club.name} details`, 'info')}
                className="w-full bg-gray-700 text-white py-2 rounded-full hover:bg-indigo-600 transition-all duration-300 font-semibold btn-ripple glow-on-hover"
              >
                Learn More
              </button>
            </div>
          ))}
        </div>
    );
  };

  return (
    <div className="fade-in-up">
      <div className="bg-gray-800/50 pt-24 pb-12">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white animate-scale-in">Student Clubs & Organizations</h1>
          <p className="text-lg text-gray-400 mt-4">Find your passion, join a community, and get involved.</p>
          <p className="text-sm text-indigo-400 mt-2">
            {loading ? 'Loading...' : `${filteredClubs.length} club${filteredClubs.length !== 1 ? 's' : ''} available`}
          </p>
        </div>
      </div>
      
      <div className="container mx-auto px-6 py-16">
        <div className="mb-8 max-w-2xl mx-auto space-y-4">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
              <SearchIconSm />
            </div>
            <input 
              type="text"
              placeholder="Search clubs by name or tagline..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-gray-800/50 border border-gray-700 rounded-full py-3 pl-12 pr-4 text-white placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all input-field"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-white transition-colors"
              >
                ✕
              </button>
            )}
          </div>
          
          <div className="flex justify-center gap-3">
            <button
              onClick={() => setSortBy('name')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${sortBy === 'name' ? 'bg-indigo-600 text-white shadow-lg' : 'bg-gray-800/60 text-gray-400 hover:bg-gray-700/80'}`}
            >
              Sort by Name
            </button>
            <button
              onClick={() => setSortBy('members')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${sortBy === 'members' ? 'bg-indigo-600 text-white shadow-lg' : 'bg-gray-800/60 text-gray-400 hover:bg-gray-700/80'}`}
            >
              Sort by Members
            </button>
          </div>
        </div>

       {renderContent()}

      </div>
    </div>
  );
};

export default ClubsPage;
