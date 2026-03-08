import { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { fetchMovieDetails, fetchMovieVideos, fetchMovieCredits, getImageUrl } from '../services/tmdb.service'
import Spinner from '../components/Spinner'
import ErrorMessage from '../components/ErrorMessage'

const MovieDetail = () => {
    const { id } = useParams()
    const navigate = useNavigate()

    const [movie, setMovie] = useState(null)
    const [trailer, setTrailer] = useState(null)
    const [cast, setCast] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const load = async () => {
            setIsLoading(true)
            setError('')
            try {
                const [details, videos, credits] = await Promise.all([
                    fetchMovieDetails(id),
                    fetchMovieVideos(id),
                    fetchMovieCredits(id),
                ])

                setMovie(details)

                // Pick the first official YouTube trailer
                const yt = videos.results?.find(
                    (v) => v.site === 'YouTube' && v.type === 'Trailer'
                )
                setTrailer(yt || null)

                setCast(credits.cast?.slice(0, 8) || [])
            } catch (err) {
                console.error('[MovieDetail]', err)
                setError('Failed to load movie details.')
            } finally {
                setIsLoading(false)
            }
        }

        load()
        window.scrollTo(0, 0)
    }, [id])

    if (isLoading) return <div className="detail-loading"><Spinner /></div>
    if (error) return <div className="detail-loading"><ErrorMessage message={error} onRetry={() => navigate(0)} /></div>
    if (!movie) return null

    const {
        title, overview, vote_average, release_date,
        runtime, genres, backdrop_path, poster_path,
        budget, revenue, tagline,
    } = movie

    const backdropSrc = getImageUrl(backdrop_path, 'w780')
    const posterSrc = getImageUrl(poster_path, 'w500')
    const year = release_date ? release_date.split('-')[0] : 'N/A'
    const rating = vote_average ? vote_average.toFixed(1) : 'N/A'
    const hours = runtime ? Math.floor(runtime / 60) : 0
    const mins = runtime ? runtime % 60 : 0
    const runtimeStr = runtime ? `${hours}h ${mins}m` : 'N/A'

    const fmt = (n) =>
        n && n > 0 ? `$${(n / 1_000_000).toFixed(0)}M` : 'N/A'

    return (
        <div className="detail-page">
            {/* Backdrop */}
            <div
                className="detail-backdrop"
                style={{ backgroundImage: `url(${backdropSrc})` }}
                aria-hidden="true"
            >
                <div className="detail-backdrop-overlay" />
            </div>

            <div className="wrapper detail-wrapper">
                <Link to="/" className="back-btn" aria-label="Back to home">
                    ← Back
                </Link>

                <div className="detail-content">
                    {/* Poster */}
                    <img
                        src={posterSrc}
                        alt={`${title} poster`}
                        className="detail-poster"
                        loading="eager"
                    />

                    {/* Info */}
                    <div className="detail-info">
                        <h1 className="detail-title">{title}</h1>

                        {tagline && <p className="detail-tagline">"{tagline}"</p>}

                        {/* Meta row */}
                        <div className="detail-meta">
                            <div className="rating">
                                <img src="/star.svg" alt="Rating" aria-hidden="true" />
                                <strong>{rating}</strong>
                            </div>
                            <span>•</span>
                            <span>{year}</span>
                            <span>•</span>
                            <span>{runtimeStr}</span>
                        </div>

                        {/* Genres */}
                        {genres?.length > 0 && (
                            <div className="detail-genres">
                                {genres.map((g) => (
                                    <span key={g.id} className="genre-tag">{g.name}</span>
                                ))}
                            </div>
                        )}

                        {/* Overview */}
                        <p className="detail-overview">{overview || 'No overview available.'}</p>

                        {/* Finance */}
                        <div className="detail-finance">
                            {budget > 0 && (
                                <div className="finance-item">
                                    <span className="finance-label">Budget</span>
                                    <span className="finance-value">{fmt(budget)}</span>
                                </div>
                            )}
                            {revenue > 0 && (
                                <div className="finance-item">
                                    <span className="finance-label">Revenue</span>
                                    <span className="finance-value">{fmt(revenue)}</span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Trailer */}
                {trailer && (
                    <section className="detail-trailer" aria-label="Trailer">
                        <h2>Trailer</h2>
                        <div className="trailer-embed">
                            <iframe
                                src={`https://www.youtube.com/embed/${trailer.key}?rel=0`}
                                title={`${title} trailer`}
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                                loading="lazy"
                            />
                        </div>
                    </section>
                )}

                {/* Cast */}
                {cast.length > 0 && (
                    <section className="detail-cast" aria-label="Top cast">
                        <h2>Top Cast</h2>
                        <div className="cast-grid">
                            {cast.map((actor) => (
                                <div key={actor.id} className="cast-card">
                                    <img
                                        src={getImageUrl(actor.profile_path, 'w200')}
                                        alt={actor.name}
                                        loading="lazy"
                                        onError={(e) => { e.target.src = '/no-movie.png' }}
                                    />
                                    <p className="cast-name">{actor.name}</p>
                                    <p className="cast-character">{actor.character}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
    )
}

export default MovieDetail
