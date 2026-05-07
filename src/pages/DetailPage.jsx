import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getMovieDetailById, getImageUrl } from '../services/movieService';
import Rating from '../components/movies/Rating';
import { useLanguage } from '../context/LanguageContext';
import React from 'react';
import './DetailPage.scss';

const DetailPage = () => {
  const { id: movieId } = useParams();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [movieDetail, setMovieDetail] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);

  useEffect(() => {
    const loadMovieDetail = async () => {
      if (!movieId) return;
      
      try {
        setIsLoading(true);
        const data = await getMovieDetailById(movieId);
        setMovieDetail(data);
        setErrorMessage(null);
      } catch (error) {
        setErrorMessage(error.message);
      } finally {
        setIsLoading(false);
      }
    };

    loadMovieDetail();
  }, [movieId]);

  const handleGoBack = () => {
    navigate(-1);
  };

  if (isLoading) {
    return <div className="loading">{t('loading')}...</div>;
  }

  if (errorMessage) {
    return <div className="error">{t('error')}: {errorMessage}</div>;
  }

  if (!movieDetail) {
    return <div className="error">Movie not found</div>;
  }

  return (
    <div className="detail-page">
      <button onClick={handleGoBack} className="back-button">
        ← {t('back')}
      </button>
      
      <div className="movie-detail">
        <img 
          src={getImageUrl(movieDetail.poster_path)} 
          alt={movieDetail.title}
          className="detail-poster"
        />
        
        <div className="detail-info">
          <h1>{movieDetail.title}</h1>
          {movieDetail.tagline && (
            <p className="tagline">"{movieDetail.tagline}"</p>
          )}
          
          <div className="detail-rating">
            <span className="rating-label">
              ⭐ {movieDetail.vote_average?.toFixed(1)}/10
            </span>
            <span className="vote-count">
              ({movieDetail.vote_count} {t('votes')})
            </span>
          </div>
          
          <div className="detail-meta">
            <span>📅 {t('releaseDate')}: {new Date(movieDetail.release_date).toLocaleDateString()}</span>
            <span>🎬 {t('runtime')}: {movieDetail.runtime} {t('minutes')}</span>
          </div>
          
          <div className="detail-genres">
            {movieDetail.genres?.map((genre) => (
              <span key={genre.id} className="genre-badge">
                {genre.name}
              </span>
            ))}
          </div>
          
          <div className="detail-overview">
            <h3>{t('overview')}</h3>
            <p>{movieDetail.overview}</p>
          </div>

          <Rating movieId={movieId} />
        </div>
      </div>
    </div>
  );
};

export default DetailPage;