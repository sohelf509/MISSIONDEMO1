import React from 'react';
import { useNavigate } from 'react-router-dom';

const FloatingDonation = () => {
  const navigate = useNavigate();

  const handleDonateClick = () => {
    navigate('/donate');
  };

  return (
    <button
      onClick={handleDonateClick}
      className="fixed right-6 top-[80%] -translate-y-1/2 sm:right-8 z-50 flex items-center gap-2 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold px-4 py-3 sm:px-6 sm:py-4 rounded-full shadow-lg hover:shadow-2xl transform hover:-translate-y-1 active:scale-95 transition-all duration-300 group"
      aria-label="Donate Now"
    >
      <span className="text-xl sm:text-2xl animate-pulse">❤️</span>
      <span className="text-sm sm:text-base">Donate</span>
    </button>
  );
};

export default FloatingDonation;
