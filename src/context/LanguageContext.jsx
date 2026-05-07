import { createContext, useState, useContext, useMemo } from 'react';
import React from 'react';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};

const translations = {
  en: {
    // Header
    appTitle: 'Movie Rating App',
    darkMode: 'Dark Mode',
    lightMode: 'Light Mode',
    
    // Hero Section
    heroTitle: 'Movie Rating App',
    heroSubtitle: 'Discover and rate your favorite movies',
    searchPlaceholder: 'Search for movies...',
    searchButton: 'Search',
    
    // Search Results
    searchResults: 'Search Results for:',
    noMoviesFound: 'No movies found',
    searchSuggestion: 'Try searching with a different keyword',
    
    // Loading & Error
    loading: 'Loading movies...',
    error: 'Error',
    
    // Movie Card
    votes: 'votes',
    
    // Detail Page
    back: 'Back',
    releaseDate: 'Release Date',
    runtime: 'Runtime',
    minutes: 'minutes',
    overview: 'Overview',
    
    // Rating Section
    averageRating: 'Average Rating',
    totalRatings: 'Total Ratings',
    yourRating: 'Your Rating',
    rateThisMovie: 'Rate this movie',
    writeReview: 'Write your review (optional)...',
    submitRating: 'Submit Rating',
    cancel: 'Cancel',
    deleteConfirm: 'Are you sure you want to delete this rating?',
    
    // Genre (opsional)
    genres: {
      action: 'Action',
      comedy: 'Comedy',
      drama: 'Drama',
      horror: 'Horror',
      romance: 'Romance',
      sciFi: 'Sci-Fi',
      thriller: 'Thriller'
    }
  },
  id: {
    // Header
    appTitle: 'Aplikasi Rating Film',
    darkMode: 'Mode Gelap',
    lightMode: 'Mode Terang',
    
    // Hero Section
    heroTitle: 'Aplikasi Rating Film',
    heroSubtitle: 'Temukan dan beri rating film favorit Anda',
    searchPlaceholder: 'Cari film...',
    searchButton: 'Cari',
    
    // Search Results
    searchResults: 'Hasil pencarian untuk:',
    noMoviesFound: 'Tidak ada film ditemukan',
    searchSuggestion: 'Coba cari dengan kata kunci yang berbeda',
    
    // Loading & Error
    loading: 'Memuat film...',
    error: 'Error',
    
    // Movie Card
    votes: 'suara',
    
    // Detail Page
    back: 'Kembali',
    releaseDate: 'Tanggal Rilis',
    runtime: 'Durasi',
    minutes: 'menit',
    overview: 'Sinopsis',
    
    // Rating Section
    averageRating: 'Rating Rata-rata',
    totalRatings: 'Total Rating',
    yourRating: 'Rating Anda',
    rateThisMovie: 'Beri rating film ini',
    writeReview: 'Tulis ulasan Anda (opsional)...',
    submitRating: 'Kirim Rating',
    cancel: 'Batal',
    deleteConfirm: 'Apakah Anda yakin ingin menghapus rating ini?',
    
    // Genre
    genres: {
      action: 'Aksi',
      comedy: 'Komedi',
      drama: 'Drama',
      horror: 'Horor',
      romance: 'Romantis',
      sciFi: 'Fiksi Ilmiah',
      thriller: 'Thriller'
    }
  }
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem('language');
    return saved || 'en';
  });

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'id' : 'en');
    localStorage.setItem('language', language === 'en' ? 'id' : 'en');
  };

  const t = (key) => {
    const keys = key.split('.');
    let value = translations[language];
    for (const k of keys) {
      if (value && typeof value === 'object') {
        value = value[k];
      } else {
        return key;
      }
    }
    return value || key;
  };

  const value = useMemo(() => ({
    language,
    toggleLanguage,
    t
  }), [language]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};