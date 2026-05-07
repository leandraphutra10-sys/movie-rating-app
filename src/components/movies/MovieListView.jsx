import { memo } from 'react';
import MovieCard from './MovieCard';
import SearchBar from '../common/SearchBar';
import { useLanguage } from '../../context/LanguageContext';
import React from 'react';
import './MovieListView.scss';

const MovieListView = ({
  movies,
  isLoading,
  errorMessage,
  searchInput,
  onSearch,
  onInputChange,
  currentQuery,
}) => {
  const { t } = useLanguage();

  if (errorMessage) {
    return (
      <div className="movie-list-view">
        <div className="hero-section">
          <h1 className="hero-title">{t('heroTitle')}</h1>
          <p className="hero-subtitle">{t('heroSubtitle')}</p>
          <SearchBar
            value={searchInput}
            onSearch={onSearch}
            onChange={onInputChange}
            placeholder={t('searchPlaceholder')}
          />
        </div>
        <div className="error-message">{t('error')}: {errorMessage}</div>
      </div>
    );
  }

  return (
    <div className="movie-list-view">
      <div className="hero-section">
        <h1 className="hero-title">{t('heroTitle')}</h1>
        <p className="hero-subtitle">{t('heroSubtitle')}</p>
        <SearchBar
          value={searchInput}
          onSearch={onSearch}
          onChange={onInputChange}
          placeholder={t('searchPlaceholder')}
        />
      </div>

      <div className="movies-section">
        {currentQuery && (
          <h2 className="search-title">
            {t('searchResults')} <span>"{currentQuery}"</span>
          </h2>
        )}

        {isLoading ? (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>{t('loading')}</p>
          </div>
        ) : (
          <>
            {movies.length === 0 ? (
              <div className="no-results">
                <p>{t('noMoviesFound')}</p>
                <p className="suggestion">{t('searchSuggestion')}</p>
              </div>
            ) : (
              <div className="movies-grid">
                {movies.map((movie) => (
                  <MovieCard key={movie.id} movie={movie} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default memo(MovieListView);