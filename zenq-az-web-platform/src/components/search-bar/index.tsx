import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

interface SearchProps {
  searchResultValue: (value: string) => void; // Change this to a function
}

const SearchBar: React.FC<SearchProps> = ({ searchResultValue }) => {
  const { t } = useTranslation();
  const [searchValue, setSearchValue] = useState('');

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setSearchValue(value);
    searchResultValue(value); 
  };

  return (
    <div className="w-full flex items-center justify-center mb-8 mt-16 lg:mb-4">
      <div className="w-[90%] h-[90%] bg-white px-4 py-2 rounded-base flex items-center justify-between shadow-sm">
        <input
          type="text"
          className="w-[90%] h-[30px] font-poppins font-regular text-brand-black text-base outline-none"
          placeholder={t('search')}
          value={searchValue}
          onChange={handleInputChange} // Add onChange handler
        />
      </div>
    </div>
  );
};

export default SearchBar;