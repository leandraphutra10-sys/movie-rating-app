import { Link } from "react-router-dom";
import { getImageUrl } from "../../services/movieService";
import { useLanguage } from '../../context/LanguageContext';
import React from 'react';
import "./MovieCard.scss";

const MovieCard = ({ movie }) => {
  const { t } = useLanguage();

  return (
    <Link to={`/movie/${movie.id}`} className="movie-card">
      <img 
        src={getImageUrl(movie.poster_path)} 
        alt={movie.title}
        className="movie-poster"
      />
      <div className="movie-info">
        <h3 className="movie-title">{movie.title}</h3>
        <div className="movie-rating">
          ⭐ {movie.vote_average?.toFixed(1)}/10
        </div>
        <div className="movie-year">
          {new Date(movie.release_date).getFullYear()}
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;