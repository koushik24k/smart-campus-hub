import React, { useState, useEffect } from 'react';
import { PlusCircleIcon, CalendarIcon as CalendarIconSm } from './components/icons/FeatureIcons';
import { fetchEvents, Event } from './services/api';
import { useAuth } from './contexts/AuthContext';
import LoadingSpinner from './components/LoadingSpinner';
import CreateEventModal from './components/CreateEventModal';

const EventsPage: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const [allEvents, setAllEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('upcoming');
  const [showCreateModal, setShowCreateModal] = useState(false);

  useEffect(() => {
    const loadEvents = async () => {
      setLoading(true);
      try {
        const data = await fetchEvents();
        setAllEvents(data);
      } catch (error) {
        console.error("Failed to fetch events", error);
        setAllEvents([]);
      } finally {
        setLoading(false);
      }
    };
    loadEvents();
  }, []);

  const handleOpenCreateModal = () => {
    if (!isAuthenticated) {
      alert('Please log in to create events.');
      return;
    }
    if (user?.role === 'student') {
      alert('Only Faculty and Admin can create events.');
      return;
    }
    setShowCreateModal(true);
  };

  const handleEventCreated = async () => {
    setLoading(true);
    try {
      const data = await fetchEvents();
      setAllEvents(data);
    } catch (error) {
      console.error("Failed to fetch events", error);
    } finally {
      setLoading(false);
    }
  };

  const filters = ['upcoming', 'past', 'tech', 'cultural', 'sports'];
  const filteredEvents = allEvents.filter(e => {
    if (filter === 'upcoming' || filter === 'past') return e.status === filter;
    return e.category.toLowerCase() === filter;
  });

  const renderContent = () => {
    if (loading) {
      return (
        <div className="flex justify-center items-center h-64">
          <LoadingSpinner />
        </div>
      );
    }
    
    if (filteredEvents.length === 0) {
      return (
        <div className="text-center py-16 text-gray-500">
          <p>No events found for this filter.</p>
        </div>
      );
    }

    return (
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredEvents.map(event => (
            <div key={event.id} className="bg-gray-800/50 border border-gray-700 rounded-lg overflow-hidden group">
              <div className="h-48 overflow-hidden">
                <img src={event.image} alt={event.title} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-semibold text-indigo-400 uppercase">{event.category}</span>
                    <span className="text-xs text-gray-500 flex items-center gap-1.5"><CalendarIconSm/> {event.date}</span>
                </div>
                <h3 className="text-xl font-semibold text-white mb-4">{event.title}</h3>
                <button className="w-full bg-indigo-600 text-white py-2 rounded-full hover:bg-indigo-500 transition-colors text-sm font-semibold">View Details</button>
              </div>
            </div>
          ))}
        </div>
    );
  };

  return (
    <div className="fade-in-up">
      <div className="bg-gray-800/50 pt-24 pb-12">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white">Campus Events</h1>
          <p className="text-lg text-gray-400 mt-4">Discover, join, and stay updated on all campus happenings.</p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-16">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <div className="flex flex-wrap justify-center gap-2">
            {filters.map(f => (
              <button key={f} onClick={() => setFilter(f)} className={`px-4 py-1.5 rounded-full text-sm font-medium transition capitalize ${filter === f ? 'bg-indigo-600 text-white' : 'bg-gray-800/60 text-gray-400 hover:bg-gray-700/80'}`}>{f}</button>
            ))}
          </div>
          <button 
            onClick={handleOpenCreateModal}
            className="bg-indigo-600 text-white px-5 py-2.5 rounded-full hover:bg-indigo-500 transition-all duration-300 flex items-center gap-2 text-sm font-medium whitespace-nowrap"
          >
            <PlusCircleIcon /> Create Event
          </button>
        </div>

       {renderContent()}

      </div>

      {showCreateModal && (
        <CreateEventModal
          onClose={() => setShowCreateModal(false)}
          onSuccess={handleEventCreated}
        />
      )}
    </div>
  );
};

export default EventsPage;
