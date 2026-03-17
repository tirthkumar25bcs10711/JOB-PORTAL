import React from 'react';

// Loader component shows a simple loading spinner or message
const Loader = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4">
      {/* Simple CSS-only spinner */}
      <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
      {/* Informative loading text */}
      <p className="text-gray-500 font-medium animate-pulse">
        Fetching latest job listings...
      </p>
    </div>
  );
};

export default Loader;
