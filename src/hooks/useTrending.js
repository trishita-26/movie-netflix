import { useState, useEffect } from 'react'
import { getTrendingMovies } from '../services/appwrite.service'

/**
 * Custom hook that fetches and manages trending movies from Appwrite.
 *
 * @returns {{
 *   trendingMovies: Array,
 *   isLoading: boolean,
 *   refresh: Function,
 * }}
 */
const useTrending = () => {
    const [trendingMovies, setTrendingMovies] = useState([])
    const [isLoading, setIsLoading] = useState(false)

    const load = async () => {
        setIsLoading(true)
        try {
            const movies = await getTrendingMovies()
            setTrendingMovies(movies || [])
        } catch (error) {
            console.error('[useTrending]', error)
        } finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        load()
    }, [])

    return {
        trendingMovies,
        isLoading,
        refresh: load,
    }
}

export default useTrending
