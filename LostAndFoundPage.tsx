import React, { useState, useEffect } from 'react';
import { TagIcon, ClockIcon, PlusCircleIcon } from './components/icons/FeatureIcons';
import { fetchLostItems, fetchFoundItems, LostItem, FoundItem } from './services/api';
import { useAuth } from './contexts/AuthContext';
import LoadingSpinner from './components/LoadingSpinner';
import ReportItemModal from './components/ReportItemModal';

type Item = LostItem | FoundItem;

const LostAndFoundPage: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState<'lost' | 'found'>('lost');
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportType, setReportType] = useState<'lost' | 'found'>('lost');

  useEffect(() => {
    const loadItems = async () => {
      setLoading(true);
      try {
        const data = activeTab === 'lost'
          ? await fetchLostItems()
          : await fetchFoundItems();
        setItems(data);
      } catch (error) {
        console.error("Failed to fetch items", error);
        setItems([]);
      } finally {
        setLoading(false);
      }
    };
    loadItems();
  }, [activeTab]);

  const handleOpenReportModal = (type: 'lost' | 'found') => {
    if (!isAuthenticated) {
      alert('Please log in to report items.');
      return;
    }
    setReportType(type);
    setShowReportModal(true);
  };

  const handleReportSuccess = () => {
    // Reload items after successful report
    const loadItems = async () => {
      setLoading(true);
      try {
        const data = activeTab === 'lost'
          ? await fetchLostItems()
          : await fetchFoundItems();
        setItems(data);
      } catch (error) {
        console.error("Failed to fetch items", error);
      } finally {
        setLoading(false);
      }
    };
    loadItems();
  };

  const getStatusChip = (status: string) => {
    switch (status) {
      case 'Reported': return 'bg-yellow-500/20 text-yellow-300';
      case 'Claimed': return 'bg-green-500/20 text-green-300';
      case 'Available': return 'bg-blue-500/20 text-blue-300';
      default: return 'bg-gray-500/20 text-gray-300';
    }
  };

  const renderContent = () => {
    if (loading) {
      return (
        <div className="flex justify-center items-center h-64">
          <LoadingSpinner />
        </div>
      );
    }

    if (items.length === 0) {
      return (
        <div className="text-center py-16 text-gray-500">
          <p>No {activeTab} items found.</p>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {items.map(item => (
          <div key={item.id} className="bg-gray-800/50 border border-gray-700 rounded-lg p-6 flex flex-col justify-between transition-transform transform hover:-translate-y-1">
            <div>
              <div className="flex justify-between items-start">
                <h3 className="text-xl font-semibold text-white mb-2">{item.name}</h3>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${getStatusChip(item.status)}`}>{item.status}</span>
              </div>
              <p className="text-gray-400 text-sm mb-4">{item.description}</p>
            </div>
            <div>
              <div className="text-xs text-gray-500 flex items-center gap-2 mb-4">
                <ClockIcon />
                <span>{item.date}</span>
              </div>
              <button className="w-full bg-gray-700 text-white py-2 rounded-full hover:bg-gray-600 transition-colors text-sm font-semibold">View Details</button>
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
          <h1 className="text-4xl md:text-5xl font-bold text-white">Lost & Found</h1>
          <p className="text-lg text-gray-400 mt-4">Help reunite items with their owners. Report what you've lost or found.</p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-16">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
          <div className="flex border border-gray-700 rounded-full p-1 bg-gray-800/50">
            <button onClick={() => setActiveTab('lost')} className={`px-6 py-2 rounded-full text-sm font-medium transition ${activeTab === 'lost' ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:bg-gray-700/50'}`}>Lost Items</button>
            <button onClick={() => setActiveTab('found')} className={`px-6 py-2 rounded-full text-sm font-medium transition ${activeTab === 'found' ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:bg-gray-700/50'}`}>Found Items</button>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => handleOpenReportModal('lost')}
              className="bg-yellow-600 text-white px-5 py-2.5 rounded-full hover:bg-yellow-500 transition-all duration-300 flex items-center gap-2 text-sm font-medium"
            >
              <PlusCircleIcon /> Report Lost Item
            </button>
            <button 
              onClick={() => handleOpenReportModal('found')}
              className="bg-green-600 text-white px-5 py-2.5 rounded-full hover:bg-green-500 transition-all duration-300 flex items-center gap-2 text-sm font-medium"
            >
              <PlusCircleIcon /> Report Found Item
            </button>
          </div>
        </div>

        {renderContent()}
      </div>

      {showReportModal && (
        <ReportItemModal
          type={reportType}
          onClose={() => setShowReportModal(false)}
          onSuccess={handleReportSuccess}
        />
      )}
    </div>
  );
};

export default LostAndFoundPage;
