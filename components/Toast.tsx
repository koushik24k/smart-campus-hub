import React from 'react';

export type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface ToastProps {
  id: string;
  message: string;
  type: ToastType;
  onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ message, type, onClose }) => {
  const getToastStyles = () => {
    switch (type) {
      case 'success':
        return 'bg-green-600 border-green-500';
      case 'error':
        return 'bg-red-600 border-red-500';
      case 'warning':
        return 'bg-yellow-600 border-yellow-500';
      case 'info':
      default:
        return 'bg-indigo-600 border-indigo-500';
    }
  };

  return (
    <div
      className={`${getToastStyles()} text-white px-6 py-4 rounded-lg shadow-2xl border-l-4 flex justify-between items-center animate-slide-in-right`}
    >
      <p className="text-sm font-medium">{message}</p>
      <button
        onClick={onClose}
        className="ml-4 text-white/80 hover:text-white transition-colors"
      >
        ✕
      </button>
    </div>
  );
};

export default Toast;
