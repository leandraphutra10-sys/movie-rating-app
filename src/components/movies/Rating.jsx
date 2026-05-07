import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addRating, deleteRating, selectMovieRatings, selectMovieAverageRating, selectMovieRatingCount } from '../../store/ratingSlice';
import { useLanguage } from '../../context/LanguageContext';
import React from 'react';
import './Rating.scss';

const Rating = ({ movieId }) => {
  const dispatch = useDispatch();
  const { t } = useLanguage();
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [review, setReview] = useState('');
  const [showForm, setShowForm] = useState(false);

  const userRatings = useSelector(state => selectMovieRatings(state, movieId));
  const averageRating = useSelector(state => selectMovieAverageRating(state, movieId));
  const ratingCount = useSelector(state => selectMovieRatingCount(state, movieId));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (rating > 0) {
      dispatch(addRating({
        movieId,
        rating,
        review
      }));
      setRating(0);
      setReview('');
      setShowForm(false);
    }
  };

  const handleDelete = (index) => {
    if (confirm(t('deleteConfirm'))) {
      dispatch(deleteRating({ movieId, index }));
    }
  };

  return (
    <div className="rating-section">
      <div className="rating-stats">
        <div className="average-rating">
          <span className="label">{t('averageRating')}:</span>
          <span className="value">
            {averageRating > 0 ? averageRating.toFixed(1) : 'N/A'}
          </span>
          <div className="stars">
            {[1, 2, 3, 4, 5].map(star => (
              <span key={star} className={star <= Math.round(averageRating) ? 'star filled' : 'star'}>
                ★
              </span>
            ))}
          </div>
        </div>
        <div className="rating-count">
          {t('totalRatings')}: {ratingCount}
        </div>
      </div>

      {!showForm ? (
        <button onClick={() => setShowForm(true)} className="rate-btn">
          {t('rateThisMovie')}
        </button>
      ) : (
        <form onSubmit={handleSubmit} className="rating-form">
          <div className="star-rating">
            <label>{t('yourRating')}:</label>
            <div className="stars-input">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  className={`star-btn ${(hoverRating || rating) >= star ? 'active' : ''}`}
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                >
                  ★
                </button>
              ))}
            </div>
          </div>
          <textarea
            value={review}
            onChange={(e) => setReview(e.target.value)}
            placeholder={t('writeReview')}
            className="review-input"
            rows="3"
          />
          <div className="form-actions">
            <button type="submit" className="submit-btn" disabled={rating === 0}>
              {t('submitRating')}
            </button>
            <button type="button" onClick={() => setShowForm(false)} className="cancel-btn">
              {t('cancel')}
            </button>
          </div>
        </form>
      )}

      {userRatings.length > 0 && (
        <div className="user-ratings">
          <h4>{t('yourRating')}:</h4>
          {[...userRatings].reverse().map((item, idx) => {
            const originalIndex = userRatings.length - 1 - idx;
            return (
              <div key={idx} className="user-rating-item">
                <div className="rating-header">
                  <div className="rating-stars-display">
                    {[1, 2, 3, 4, 5].map(star => (
                      <span key={star} className={star <= item.rating ? 'star filled' : 'star'}>
                        ★
                      </span>
                    ))}
                  </div>
                  <button onClick={() => handleDelete(originalIndex)} className="delete-btn">
                    ×
                  </button>
                </div>
                {item.review && <p className="review-text">{item.review}</p>}
                <span className="rating-date">
                  {new Date(item.date).toLocaleDateString()}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Rating;