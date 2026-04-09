import React, { useState } from 'react';

interface SearchBarProps {
  onSearch: (query: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch }) => {
  const [query, setQuery] = useState<string>(''); //type explicitly//

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
    onSearch(e.target.value); // this allows filtering in real-time as the user types//
  };

  return (
    <input
      type="text"
      value={query}
      onChange={handleChange} //works when user types in the search bar//
      placeholder="Search recipes..." //hint text//
      className="form-control mb-3" //Bootstrap styling//
    />
  );
};

export default SearchBar;