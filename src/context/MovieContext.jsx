import { createContext, useContext, useState } from 'react'
import PropTypes from 'prop-types'

const MovieContext = createContext(null)

/**
 * Global state for the movie app:
 * - searchTerm / setSearchTerm
 * - selectedGenreId / setSelectedGenreId
 */
export const MovieProvider = ({ children }) => {
    const [searchTerm, setSearchTerm] = useState('')
    const [selectedGenreId, setSelectedGenreId] = useState('')

    return (
        <MovieContext.Provider
            value={{
                searchTerm,
                setSearchTerm,
                selectedGenreId,
                setSelectedGenreId,
            }}
        >
            {children}
        </MovieContext.Provider>
    )
}

MovieProvider.propTypes = {
    children: PropTypes.node.isRequired,
}

/**
 * Convenience hook to consume MovieContext.
 * Must be used inside <MovieProvider>.
 */
export const useMovieContext = () => {
    const ctx = useContext(MovieContext)
    if (!ctx) throw new Error('useMovieContext must be inside MovieProvider')
    return ctx
}

export default MovieContext
