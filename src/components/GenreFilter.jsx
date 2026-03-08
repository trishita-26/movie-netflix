import { useState, useEffect } from 'react'
import PropTypes from 'prop-types'
import { fetchGenres } from '../services/tmdb.service'

/**
 * Horizontal scrollable genre pill filter bar.
 * @param {object} props
 * @param {string|number} props.selectedGenreId - Currently active genre ID ('' = All)
 * @param {Function} props.onGenreSelect - Called with genre ID when a pill is clicked
 */
const GenreFilter = ({ selectedGenreId, onGenreSelect }) => {
    const [genres, setGenres] = useState([])

    useEffect(() => {
        fetchGenres()
            .then((data) => setGenres(data.genres || []))
            .catch(() => { }) // silent fail — filter is non-critical
    }, [])

    if (!genres.length) return null

    return (
        <div className="genre-filter" role="group" aria-label="Filter by genre">
            <button
                className={`genre-pill ${selectedGenreId === '' ? 'genre-pill--active' : ''}`}
                onClick={() => onGenreSelect('')}
                aria-pressed={selectedGenreId === ''}
            >
                All
            </button>

            {genres.map((genre) => (
                <button
                    key={genre.id}
                    className={`genre-pill ${selectedGenreId === genre.id ? 'genre-pill--active' : ''}`}
                    onClick={() => onGenreSelect(genre.id)}
                    aria-pressed={selectedGenreId === genre.id}
                >
                    {genre.name}
                </button>
            ))}
        </div>
    )
}

GenreFilter.propTypes = {
    selectedGenreId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    onGenreSelect: PropTypes.func.isRequired,
}

export default GenreFilter
