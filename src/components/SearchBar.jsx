import React from 'react';
import { FiSearch } from 'react-icons/fi';

const SearchBar = ({ searchTerm, setSearchTerm }) => {
  return (
    <div className="relative w-full max-w-lg mb-6 group">
      <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl text-crayon-border group-focus-within:text-crayon-blue transition-colors" />
      <input
        type="text"
        placeholder="Search products..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="input-crayon text-xl pl-12 py-3 font-bold"
      />
    </div>
  );
};

export default SearchBar;
