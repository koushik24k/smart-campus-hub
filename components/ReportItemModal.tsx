import React, { useState } from 'react';
import { XIcon } from './icons/FeatureIcons';
import { addLostItem, addFoundItem } from '../services/api';
import { useToast } from '../contexts/ToastContext';

interface ReportItemModalProps {
  type: 'lost' | 'found';
  onClose: () => void;
  onSuccess: () => void;
}

const ReportItemModal: React.FC<ReportItemModalProps> = ({ type, onClose, onSuccess }) => {
  const { showToast } = useToast();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name || !description) {
      setError('Please fill in all required fields.');
      return;
    }

    setIsLoading(true);
    try {
      if (type === 'lost') {
        const lostItemData = {
          name,
          description: `${description}${location ? ` | Location: ${location}` : ''}`,
          date: new Date().toISOString().split('T')[0],
          status: 'Reported' as const,
        };
        await addLostItem(lostItemData);
      } else {
        const foundItemData = {
          name,
          description: `${description}${location ? ` | Location: ${location}` : ''}`,
          date: new Date().toISOString().split('T')[0],
          status: 'Available' as const,
        };
        await addFoundItem(foundItemData);
      }

      showToast(`${type === 'lost' ? 'Lost' : 'Found'} item reported successfully!`, 'success');
      onSuccess();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to report item');
      showToast('Failed to report item', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm fade-in-up"
      onClick={onClose}
    >
      <div 
        className="relative bg-gray-800/95 border border-gray-700 rounded-xl shadow-2xl w-full max-w-lg m-4 p-8 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"
        >
          <XIcon />
        </button>

        <h2 className="text-3xl font-bold mb-2">
          Report {type === 'lost' ? 'Lost' : 'Found'} Item
        </h2>
        <p className="text-gray-400 mb-6">
          Help reunite items with their owners by providing detailed information.
        </p>

        {error && (
          <div className="bg-red-500/20 border border-red-500/30 text-red-300 text-sm p-3 rounded-md mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">
              Item Name <span className="text-red-400">*</span>
            </label>
            <input 
              type="text" 
              id="name" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-gray-700/50 border border-gray-600 rounded-md px-3 py-2 text-white focus:ring-indigo-500 focus:border-indigo-500" 
              placeholder="e.g., iPhone 13 Pro, Blue Backpack"
            />
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-300 mb-1">
              Description <span className="text-red-400">*</span>
            </label>
            <textarea 
              id="description" 
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="w-full bg-gray-700/50 border border-gray-600 rounded-md px-3 py-2 text-white focus:ring-indigo-500 focus:border-indigo-500 resize-none" 
              placeholder="Provide a detailed description including color, brand, unique features..."
            />
          </div>

          <div>
            <label htmlFor="location" className="block text-sm font-medium text-gray-300 mb-1">
              Location {type === 'lost' ? '(Last Seen)' : '(Where Found)'}
            </label>
            <input 
              type="text" 
              id="location" 
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full bg-gray-700/50 border border-gray-600 rounded-md px-3 py-2 text-white focus:ring-indigo-500 focus:border-indigo-500" 
              placeholder="e.g., Library 2nd Floor, Near Cafeteria"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button 
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-700 text-white py-2.5 rounded-full hover:bg-gray-600 transition-colors font-semibold"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              disabled={isLoading}
              className="flex-1 bg-indigo-600 text-white py-2.5 rounded-full hover:bg-indigo-500 transition-colors font-semibold disabled:bg-indigo-800 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Reporting...' : 'Report Item'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ReportItemModal;
