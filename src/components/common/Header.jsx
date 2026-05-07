import { Link } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import React from 'react';
import './Header.scss';

const Header = () => {
  const { isDarkMode, toggleTheme } = useTheme();
  const { language, toggleLanguage, t } = useLanguage();

  return (
    <header className="header">
      <Link to="/" className="logo">
        🎬 {t('appTitle')}
      </Link>
      
      <div className="controls">
        <button 
          onClick={toggleTheme} 
          className="control-btn" 
          title={isDarkMode ? t('lightMode') : t('darkMode')}
        >
          {isDarkMode ? '☀️' : '🌙'}
        </button>
        
        <button onClick={toggleLanguage} className="control-btn language-btn">
          {language === 'en' ? '🇮🇩 ID' : '🇬🇧 EN'}
        </button>
      </div>
    </header>
  );
};

export default Header;