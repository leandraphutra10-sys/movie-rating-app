import axios from 'axios';
import { API_CONFIG } from '../constants';

const { BASE_URL, API_KEY, LANGUAGE, IMAGE_BASE_URL } = API_CONFIG;

export const fetchPopularMovies = async (page = 1) => {
  try {
    const response = await axios.get(`${BASE_URL}/movie/popular`, {
      params: {
        api_key: API_KEY,
        page,
        language: LANGUAGE
      }
    });
    return response.data.results;
  } catch (error) {
    console.error('Error fetching popular movies:', error);
    throw new Error('Failed to fetch popular movies');
  }
};

export const searchMoviesByKeyword = async (keyword, page = 1) => {
  try {
    const response = await axios.get(`${BASE_URL}/search/movie`, {
      params: {
        api_key: API_KEY,
        query: keyword,
        page,
        language: LANGUAGE
      }
    });
    return response.data.results;
  } catch (error) {
    console.error('Error searching movies:', error);
    throw new Error('Failed to search movies');
  }
};

export const getMovieDetailById = async (movieId) => {
  try {
    const response = await axios.get(`${BASE_URL}/movie/${movieId}`, {
      params: {
        api_key: API_KEY,
        language: LANGUAGE
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching movie detail:', error);
    throw new Error('Failed to fetch movie details');
  }
};

export const getImageUrl = (imagePath) => {
  return imagePath ? `${IMAGE_BASE_URL}${imagePath}` : 'https://via.placeholder.com/500x750?text=No+Image';
};