import React from 'react';

interface SosButtonProps {
  onSos: () => void;
  isSending: boolean;
}

const SosButton: React.FC<SosButtonProps> = ({ onSos, isSending }) => {

  const handleSosClick = () => {
    if (window.confirm('Are you sure? This will prepare an emergency message with your location for you to send via an app like SMS or WhatsApp.')) {
      onSos();
    }
  };

  return (
    <button
      onClick={handleSosClick}
      disabled={isSending}
      className="fixed bottom-20 right-4 lg:bottom-8 lg:right-8 z-50 w-20 h-20 rounded-full bg-red-600 text-white flex flex-col items-center justify-center shadow-2xl hover:bg-red-700 active:bg-red-800 transition-transform transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-red-300 disabled:bg-red-400 disabled:cursor-not-allowed"
    >
      <span className="text-2xl font-bold">SOS</span>
      {isSending && <div className="absolute inset-0 bg-black bg-opacity-50 rounded-full flex items-center justify-center"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div></div>}
    </button>
  );
};

export default SosButton;
