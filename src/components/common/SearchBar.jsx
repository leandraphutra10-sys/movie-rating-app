import { useLanguage } from '../../context/LanguageContext';
import React from 'react';
import './SearchBar.scss';

const SearchBar = ({ value, onSearch, onChange, placeholder: customPlaceholder }) => {
  const { t } = useLanguage();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="search-bar">
      <input
        type="text"
        placeholder={customPlaceholder || t('searchPlaceholder')}
        value={value}
        onChange={onChange}
        className="search-input"
      />
      <button type="submit" className="search-button">
        {t('searchButton')}
      </button>
    </form>
  );
};

export default SearchBar;