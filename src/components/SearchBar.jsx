import React from 'react';

// SearchBar component allows users to filter jobs by title
const SearchBar = ({ searchText, setSearchText }) => {
  return (
    <div className="my-6 max-w-lg mx-auto px-4">
      {/* Input field to capture search text and update parent state */}
      <input
        type="text"
        placeholder="Search jobs by role..."
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );
};

export default SearchBar;
