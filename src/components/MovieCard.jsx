import { Link } from 'react-router-dom'
import PropTypes from 'prop-types'
import { getImageUrl } from '../services/tmdb.service'

/**
 * Movie card with hover overlay and link to movie detail page.
 */
const MovieCard = ({
  movie: { id, title, vote_average, poster_path, release_date, original_language },
}) => {
  const year = release_date ? release_date.split('-')[0] : 'N/A'
  const rating = vote_average ? vote_average.toFixed(1) : 'N/A'
  const posterSrc = getImageUrl(poster_path, 'w500')

  return (
    <li className="movie-card" role="listitem">
      <Link to={`/movie/${id}`} className="movie-card-link" aria-label={`View details for ${title}`}>
        <div className="movie-poster-wrap">
          <img
            src={posterSrc}
            alt={`${title} poster`}
            loading="lazy"
            className="movie-poster"
          />
          <div className="movie-overlay" aria-hidden="true">
            <span className="view-details-btn">View Details</span>
          </div>
        </div>

        <div className="movie-info">
          <h3 title={title}>{title}</h3>

          <div className="content">
            <div className="rating">
              <img src="/star.svg" alt="Rating" aria-hidden="true" />
              <p>{rating}</p>
            </div>

            <span aria-hidden="true">•</span>
            <p className="lang">{original_language}</p>

            <span aria-hidden="true">•</span>
            <p className="year">{year}</p>
          </div>
        </div>
      </Link>
    </li>
  )
}

MovieCard.propTypes = {
  movie: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    vote_average: PropTypes.number,
    poster_path: PropTypes.string,
    release_date: PropTypes.string,
    original_language: PropTypes.string,
  }).isRequired,
}

export default MovieCard