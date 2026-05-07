import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import MovieListView from './MovieListView';
import { fetchPopularMovies, searchMoviesByKeyword } from '../../services/movieService';
import { useDebounce } from '../../hooks/useDebounce';
import { APP_CONFIG } from '../../constants';
import React from 'react';

const { DEBOUNCE_DELAY } = APP_CONFIG;

const MovieListContainer = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);
  const [searchInput, setSearchInput] = useState(searchParams.get('query') || '');
  
  const debouncedSearchInput = useDebounce(searchInput, DEBOUNCE_DELAY);
  const currentQuery = searchParams.get('query') || '';

  const loadMovies = useCallback(async (searchQuery) => {
    try {
      setIsLoading(true);
      const movieData = searchQuery
        ? await searchMoviesByKeyword(searchQuery)
        : await fetchPopularMovies();
      setMovies(movieData);
      setErrorMessage(null);
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (debouncedSearchInput.trim()) {
      setSearchParams({ query: debouncedSearchInput });
    } else if (currentQuery && !debouncedSearchInput) {
      setSearchParams({});
    }
  }, [debouncedSearchInput, setSearchParams, currentQuery]);

  useEffect(() => {
    loadMovies(currentQuery);
  }, [currentQuery, loadMovies]);

  const handleSearch = () => {
    if (searchInput.trim()) {
      setSearchParams({ query: searchInput });
    } else {
      setSearchParams({});
    }
  };

  const handleInputChange = (event) => {
    setSearchInput(event.target.value);
  };

  return (
    <MovieListView
      movies={movies}
      isLoading={isLoading}
      errorMessage={errorMessage}
      searchInput={searchInput}
      onSearch={handleSearch}
      onInputChange={handleInputChange}
      currentQuery={currentQuery}
    />
  );
};

export default MovieListContainer;