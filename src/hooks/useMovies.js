import { useState, useEffect, useCallback } from 'react'
import { useDebounce } from 'react-use'
import { fetchMovies } from '../services/tmdb.service'
import { updateSearchCount } from '../services/appwrite.service'
import toast from 'react-hot-toast'

/**
 * Custom hook that manages movie fetching, searching, pagination, and genre filtering.
 *
 * @param {object} params
 * @param {string} params.searchTerm - The live search term from the input
 * @param {number|string} params.genreId - The selected genre ID ('' = all)
 * @returns {{
 *   movies: Array,
 *   isLoading: boolean,
 *   error: string,
 *   page: number,
 *   totalPages: number,
 *   setPage: Function,
 *   retry: Function,
 * }}
 */
const useMovies = ({ searchTerm = '', genreId = '' } = {}) => {
    const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('')
    const [movies, setMovies] = useState([])
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState('')
    const [page, setPage] = useState(1)
    const [totalPages, setTotalPages] = useState(1)

    // Debounce the search term to avoid hammering the API
    useDebounce(() => setDebouncedSearchTerm(searchTerm), 500, [searchTerm])

    // Reset to page 1 whenever the search term or genre changes
    useEffect(() => {
        setPage(1)
        setMovies([])
    }, [debouncedSearchTerm, genreId])

    const loadMovies = useCallback(async () => {
        setIsLoading(true)
        setError('')

        try {
            const data = await fetchMovies({
                query: debouncedSearchTerm,
                page,
                genreId,
            })

            if (!data.results) {
                setError('No movies found.')
                setMovies([])
                return
            }

            // Append if paginating, replace if new search/genre
            setMovies((prev) =>
                page === 1 ? data.results : [...prev, ...data.results]
            )
            setTotalPages(data.total_pages)

            // Track search in Appwrite (fire-and-forget, non-blocking)
            if (debouncedSearchTerm && data.results.length > 0) {
                updateSearchCount(debouncedSearchTerm, data.results[0]).catch(() => { })
            }
        } catch (err) {
            const message = 'Failed to load movies. Please try again.'
            setError(message)
            toast.error(message)
            console.error('[useMovies]', err)
        } finally {
            setIsLoading(false)
        }
    }, [debouncedSearchTerm, page, genreId])

    useEffect(() => {
        loadMovies()
    }, [loadMovies])

    return {
        movies,
        isLoading,
        error,
        page,
        totalPages,
        setPage,
        retry: loadMovies,
    }
}

export default useMovies
