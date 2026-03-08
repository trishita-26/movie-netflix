import PropTypes from 'prop-types'
import MovieCard from '../components/MovieCard'
import SkeletonCard from '../components/SkeletonCard'
import ErrorMessage from '../components/ErrorMessage'
import GenreFilter from '../components/GenreFilter'
import Search from '../components/Search'
import useMovies from '../hooks/useMovies'
import useTrending from '../hooks/useTrending'
import { useMovieContext } from '../context/MovieContext'
import { getImageUrl } from '../services/tmdb.service'

const SKELETON_COUNT = 8

const Home = () => {
    const { searchTerm, setSearchTerm, selectedGenreId, setSelectedGenreId } = useMovieContext()
    const { movies, isLoading, error, page, totalPages, setPage, retry } = useMovies({
        searchTerm,
        genreId: selectedGenreId,
    })
    const { trendingMovies } = useTrending()

    const canLoadMore = page < totalPages && !isLoading

    return (
        <main>
            <div className="pattern" aria-hidden="true" />

            <div className="wrapper">
                {/* ── Hero Header ── */}
                <header>
                    <img src="/hero.png" alt="CineSearch hero banner" />
                    <h1>
                        Find <span className="text-gradient">Movies</span> You'll Enjoy Without the Hassle
                    </h1>
                    <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
                </header>

                {/* ── Trending Section ── */}
                {trendingMovies.length > 0 && (
                    <section className="trending" aria-label="Trending Movies">
                        <h2 className="section-title">🔥 Trending Movies</h2>
                        <div className="trending-container">
                            {trendingMovies.map((movie, index) => (
                                <div key={movie.$id} className="trending-card">
                                    <span className="rank" aria-hidden="true">{index + 1}</span>
                                    <img
                                        src={movie.poster_url}
                                        alt={movie.searchTerms}
                                        className="poster"
                                        loading="lazy"
                                    />
                                    <p className="trending-title">{movie.searchTerms}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* ── Genre Filter ── */}
                <section className="genre-section" aria-label="Genre filter">
                    <GenreFilter
                        selectedGenreId={selectedGenreId}
                        onGenreSelect={(id) => {
                            setSelectedGenreId(id)
                            setSearchTerm('')
                        }}
                    />
                </section>

                {/* ── Movie Grid ── */}
                <section className="all-movies" aria-label="Movie results">
                    <h2>
                        {searchTerm
                            ? `Results for "${searchTerm}"`
                            : selectedGenreId
                                ? 'Filtered Movies'
                                : 'All Movies'}
                    </h2>

                    {error && !isLoading ? (
                        <ErrorMessage message={error} onRetry={retry} />
                    ) : (
                        <>
                            <ul className="movie-grid">
                                {movies.map((movie) => (
                                    <MovieCard key={movie.id} movie={movie} />
                                ))}
                                {isLoading &&
                                    Array.from({ length: SKELETON_COUNT }).map((_, i) => (
                                        <SkeletonCard key={`sk-${i}`} />
                                    ))}
                            </ul>

                            {canLoadMore && (
                                <div className="load-more-wrap">
                                    <button
                                        className="load-more-btn"
                                        onClick={() => setPage((p) => p + 1)}
                                        disabled={isLoading}
                                    >
                                        Load More
                                    </button>
                                </div>
                            )}
                        </>
                    )}
                </section>
            </div>
        </main>
    )
}

export default Home
