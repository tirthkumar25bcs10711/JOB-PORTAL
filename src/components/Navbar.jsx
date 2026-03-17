import React from 'react';

// Navbar component displays the portal title and navigation buttons
const Navbar = ({ viewMode, setViewMode, savedCount }) => {
  return (
    <nav className="bg-blue-600 text-white p-4 shadow-md sticky top-0 z-10">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold cursor-pointer" onClick={() => setViewMode('all')}>
          Job Portal
        </h1>
        <div className="space-x-4">
          {/* Button to switch to "All Jobs" view */}
          <button
            onClick={() => setViewMode('all')}
            className={`px-4 py-2 rounded transition ${
              viewMode === 'all' ? 'bg-blue-800' : 'hover:bg-blue-500'
            }`}
          >
            All Jobs
          </button>
          
          {/* Button to switch to "Saved Jobs" view, showing the count */}
          <button
            onClick={() => setViewMode('saved')}
            className={`px-4 py-2 rounded transition ${
              viewMode === 'saved' ? 'bg-blue-800' : 'hover:bg-blue-500'
            }`}
          >
            Saved Jobs ({savedCount})
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
