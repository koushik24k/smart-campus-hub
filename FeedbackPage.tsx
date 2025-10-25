import React, { useState, useEffect } from 'react';
import { ClockIcon } from './components/icons/FeatureIcons';
import { fetchFeedbackHistory, submitFeedback, FeedbackSubmission } from './services/api';
import LoadingSpinner from './components/LoadingSpinner';
import SkeletonLoader from './components/SkeletonLoader';
import { useToast } from './contexts/ToastContext';

const FeedbackPage: React.FC = () => {
  const { showToast } = useToast();
  const [submissions, setSubmissions] = useState<FeedbackSubmission[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formState, setFormState] = useState({ title: '', category: 'Academic', description: '' });
  const [errors, setErrors] = useState({ title: '', description: '' });

  const MAX_TITLE_LENGTH = 100;
  const MAX_DESC_LENGTH = 500;

  useEffect(() => {
    const loadSubmissions = async () => {
      setLoading(true);
      try {
        const data = await fetchFeedbackHistory();
        setSubmissions(data);
        showToast('Feedback history loaded', 'success');
      } catch (error) {
        console.error("Failed to fetch feedback history", error);
        showToast('Failed to load feedback history', 'error');
      } finally {
        setLoading(false);
      }
    };
    loadSubmissions();
  }, [showToast]);

  const validateField = (field: string, value: string) => {
    if (field === 'title') {
      if (!value.trim()) return 'Title is required';
      if (value.length > MAX_TITLE_LENGTH) return `Title must be under ${MAX_TITLE_LENGTH} characters`;
    }
    if (field === 'description') {
      if (!value.trim()) return 'Description is required';
      if (value.length < 10) return 'Description must be at least 10 characters';
      if (value.length > MAX_DESC_LENGTH) return `Description must be under ${MAX_DESC_LENGTH} characters`;
    }
    return '';
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormState(prev => ({ ...prev, [id]: value }));
    
    // Real-time validation
    if (id === 'title' || id === 'description') {
      const error = validateField(id, value);
      setErrors(prev => ({ ...prev, [id]: error }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate all fields
    const titleError = validateField('title', formState.title);
    const descError = validateField('description', formState.description);
    
    if (titleError || descError) {
      setErrors({ title: titleError, description: descError });
      showToast('Please fix the errors in the form', 'error');
      return;
    }
    
    setIsSubmitting(true);
    try {
      const newSubmission = await submitFeedback(formState);
      setSubmissions(prev => [newSubmission, ...prev]);
      setFormState({ title: '', category: 'Academic', description: '' });
      setErrors({ title: '', description: '' });
      showToast('Feedback submitted successfully! 🎉', 'success');
    } catch (error) {
      console.error("Failed to submit feedback", error);
      showToast('Failed to submit feedback. Please try again.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getStatusChip = (status: string) => {
    switch (status) {
      case 'Submitted': return 'bg-blue-500/20 text-blue-300';
      case 'In Review': return 'bg-yellow-500/20 text-yellow-300';
      case 'Resolved': return 'bg-green-500/20 text-green-300';
      default: return 'bg-gray-500/20 text-gray-300';
    }
  };

  const renderHistory = () => {
    if (loading) {
      return (
        <div className="space-y-4">
          <SkeletonLoader type="list" count={3} />
        </div>
      );
    }

    if (submissions.length === 0) {
      return (
        <div className="text-center text-gray-500 mt-8 py-12 fade-in-up">
          <p className="text-lg">You have no submission history yet.</p>
          <p className="text-sm mt-2">Submit your first feedback to get started!</p>
        </div>
      );
    }

    return (
      <div className="space-y-4">
        {submissions.map((sub, index) => (
          <div 
            key={sub.id} 
            className="bg-gray-800/50 border border-gray-700 rounded-lg p-4 flex flex-col sm:flex-row justify-between sm:items-center gap-3 hover-lift card-interactive stagger-item"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="flex-1">
              <p className="text-white font-medium hover:text-indigo-400 transition-colors">{sub.title}</p>
              <p className="text-xs text-gray-500 flex items-center gap-2 mt-1"><ClockIcon />{sub.date}</p>
            </div>
            <span className={`text-xs font-semibold px-3 py-1.5 rounded-full ${getStatusChip(sub.status)} whitespace-nowrap`}>{sub.status}</span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="fade-in-up">
      <div className="bg-gray-800/50 pt-24 pb-12">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white animate-scale-in">Feedback & Grievances</h1>
          <p className="text-lg text-gray-400 mt-4">Your voice helps us improve. Share your thoughts, suggestions, or concerns.</p>
        </div>
      </div>
      
      <div className="container mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-1">
          <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6 card-interactive">
            <h2 className="text-2xl font-bold text-white mb-4">Submit Your Feedback</h2>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="title" className="block text-sm font-medium text-gray-300 mb-1">
                  Title <span className="text-red-400">*</span>
                </label>
                <input 
                  type="text" 
                  id="title" 
                  value={formState.title} 
                  onChange={handleInputChange} 
                  className={`w-full bg-gray-700/50 border ${errors.title ? 'border-red-500' : 'border-gray-600'} rounded-md px-3 py-2 text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all input-field`}
                  maxLength={MAX_TITLE_LENGTH}
                />
                <div className="flex justify-between mt-1">
                  {errors.title && <p className="text-xs text-red-400">{errors.title}</p>}
                  <p className={`text-xs ml-auto ${formState.title.length > MAX_TITLE_LENGTH * 0.9 ? 'text-yellow-400' : 'text-gray-500'}`}>
                    {formState.title.length}/{MAX_TITLE_LENGTH}
                  </p>
                </div>
              </div>
              
              <div>
                <label htmlFor="category" className="block text-sm font-medium text-gray-300 mb-1">Category</label>
                <select 
                  id="category" 
                  value={formState.category} 
                  onChange={handleInputChange} 
                  className="w-full bg-gray-700/50 border border-gray-600 rounded-md px-3 py-2 text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                >
                  <option>Academic</option>
                  <option>Infrastructure</option>
                  <option>Student Life</option>
                  <option>Other</option>
                </select>
              </div>
              
              <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-300 mb-1">
                  Description <span className="text-red-400">*</span>
                </label>
                <textarea 
                  id="description" 
                  value={formState.description} 
                  onChange={handleInputChange} 
                  rows={4} 
                  className={`w-full bg-gray-700/50 border ${errors.description ? 'border-red-500' : 'border-gray-600'} rounded-md px-3 py-2 text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all input-field`}
                  maxLength={MAX_DESC_LENGTH}
                  placeholder="Describe your feedback in detail..."
                ></textarea>
                <div className="flex justify-between mt-1">
                  {errors.description && <p className="text-xs text-red-400">{errors.description}</p>}
                  <p className={`text-xs ml-auto ${formState.description.length > MAX_DESC_LENGTH * 0.9 ? 'text-yellow-400' : 'text-gray-500'}`}>
                    {formState.description.length}/{MAX_DESC_LENGTH}
                  </p>
                </div>
              </div>
              
              <button 
                type="submit" 
                disabled={isSubmitting || !!errors.title || !!errors.description} 
                className="w-full bg-indigo-600 text-white py-2.5 rounded-full hover:bg-indigo-500 transition-all duration-300 font-semibold disabled:bg-indigo-800 disabled:cursor-not-allowed btn-ripple glow-on-hover"
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="typing-indicator">
                      <span>.</span><span>.</span><span>.</span>
                    </span>
                    Submitting
                  </span>
                ) : 'Submit Feedback'}
              </button>
            </form>
          </div>
        </div>

        <div className="lg:col-span-2">
           <h2 className="text-2xl font-bold text-white mb-4">
             Your Submission History 
             {!loading && submissions.length > 0 && (
               <span className="text-sm text-gray-400 ml-2">({submissions.length})</span>
             )}
           </h2>
           {renderHistory()}
        </div>
      </div>
    </div>
  );
};

export default FeedbackPage;
