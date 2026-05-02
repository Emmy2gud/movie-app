export const TMDB_CONFIG = {
  base_url: 'https://api.themoviedb.org/3',
  api_key: process.env.EXPO_PUBLIC_MOVIE_API_KEY,
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${process.env.EXPO_PUBLIC_MOVIE_API_KEY}`,
  }
}

export const fetchMovies = async ({ query }: { query: string }) => {
  const endpoint = query
    ? `${TMDB_CONFIG.base_url}/search/movie?query=${encodeURIComponent(query)}`
    : `${TMDB_CONFIG.base_url}/discover/movie?sort_by=popularity.desc`;

  try {
    const response = await fetch(endpoint, {
      headers: TMDB_CONFIG.headers,
      method: 'GET',
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('TMDB API Error:', {
        status: response.status,
        statusText: response.statusText,
        data: errorData
      });
      throw new Error(`Failed to fetch movies: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error('Fetch Movies Error:', error);
    throw error;
  }
}
 export const fetchMovieDetails = async (movieId: string) => {
  try {
    const response = await fetch(`${TMDB_CONFIG.base_url}/movie/${movieId}?api_key=${TMDB_CONFIG.api_key}`, {
      headers: TMDB_CONFIG.headers,
      method: 'GET',
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('TMDB API Error:', {
        status: response.status,
        statusText: response.statusText,
        data: errorData
      });
      throw new Error(`Failed to fetch movie details: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Fetch Movie Details Error:', error);
    throw error;
  }
}