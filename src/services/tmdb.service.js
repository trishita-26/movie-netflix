const BASE_URL = 'https://api.themoviedb.org/3'
const API_KEY = import.meta.env.VITE_TMDB_API_KEY

/**
 * Core fetch utility with shared options.
 * @param {string} url
 * @returns {Promise<any>}
 */
const tmdbFetch = async (url) => {
  const response = await fetch(url, {
    method: 'GET',
    headers: { accept: 'application/json' },
  })
  if (!response.ok) {
    throw new Error(`TMDB API error: ${response.status} ${response.statusText}`)
  }
  return response.json()
}

/**
 * Discover popular movies or search by query, with optional genre filter.
 * @param {object} params
 * @param {string} [params.query='']
 * @param {number} [params.page=1]
 * @param {number|string} [params.genreId='']
 * @returns {Promise<{results: Array, total_pages: number, total_results: number}>}
 */
export const fetchMovies = async ({ query = '', page = 1, genreId = '' } = {}) => {
  let url

  if (query) {
    url = `${BASE_URL}/search/movie?query=${encodeURIComponent(query)}&page=${page}&api_key=${API_KEY}`
  } else {
    const genreParam = genreId ? `&with_genres=${genreId}` : ''
    url = `${BASE_URL}/discover/movie?sort_by=popularity.desc&page=${page}${genreParam}&api_key=${API_KEY}`
  }

  return tmdbFetch(url)
}

/**
 * Fetch full details for a single movie.
 * @param {number|string} movieId
 * @returns {Promise<object>}
 */
export const fetchMovieDetails = async (movieId) => {
  return tmdbFetch(`${BASE_URL}/movie/${movieId}?api_key=${API_KEY}`)
}

/**
 * Fetch videos (trailers, teasers) for a movie.
 * @param {number|string} movieId
 * @returns {Promise<{results: Array}>}
 */
export const fetchMovieVideos = async (movieId) => {
  return tmdbFetch(`${BASE_URL}/movie/${movieId}/videos?api_key=${API_KEY}`)
}

/**
 * Fetch cast & crew for a movie.
 * @param {number|string} movieId
 * @returns {Promise<{cast: Array, crew: Array}>}
 */
export const fetchMovieCredits = async (movieId) => {
  return tmdbFetch(`${BASE_URL}/movie/${movieId}/credits?api_key=${API_KEY}`)
}

/**
 * Fetch all movie genres.
 * @returns {Promise<{genres: Array}>}
 */
export const fetchGenres = async () => {
  return tmdbFetch(`${BASE_URL}/genre/movie/list?api_key=${API_KEY}`)
}

/**
 * Build the full TMDB image URL.
 * @param {string|null} path  - e.g. "/abc123.jpg"
 * @param {'w200'|'w300'|'w500'|'w780'|'original'} [size='w500']
 * @returns {string}
 */
export const getImageUrl = (path, size = 'w500') => {
  if (!path) return '/no-movie.png'
  return `https://image.tmdb.org/t/p/${size}${path}`
}
