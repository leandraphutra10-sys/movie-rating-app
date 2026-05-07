import { createSlice } from '@reduxjs/toolkit';

const loadRatingsFromStorage = () => {
  const saved = localStorage.getItem('movieRatings');
  return saved ? JSON.parse(saved) : {};
};

const saveRatingsToStorage = (ratings) => {
  localStorage.setItem('movieRatings', JSON.stringify(ratings));
};

const initialState = {
  ratings: loadRatingsFromStorage()
};

const ratingSlice = createSlice({
  name: 'ratings',
  initialState,
  reducers: {
    addRating: (state, action) => {
      const { movieId, rating, review } = action.payload;
      if (!state.ratings[movieId]) {
        state.ratings[movieId] = [];
      }
      state.ratings[movieId].push({
        rating,
        review,
        date: new Date().toISOString()
      });
      saveRatingsToStorage(state.ratings);
    },
    deleteRating: (state, action) => {
      const { movieId, index } = action.payload;
      if (state.ratings[movieId]) {
        state.ratings[movieId].splice(index, 1);
        if (state.ratings[movieId].length === 0) {
          delete state.ratings[movieId];
        }
        saveRatingsToStorage(state.ratings);
      }
    }
  }
});

export const { addRating, deleteRating } = ratingSlice.actions;
export default ratingSlice.reducer;

export const selectMovieRatings = (state, movieId) => {
  return state.ratings.ratings[movieId] || [];
};

export const selectMovieAverageRating = (state, movieId) => {
  const ratings = selectMovieRatings(state, movieId);
  if (ratings.length === 0) return 0;
  const sum = ratings.reduce((acc, curr) => acc + curr.rating, 0);
  return sum / ratings.length;
};

export const selectMovieRatingCount = (state, movieId) => {
  return selectMovieRatings(state, movieId).length;
};