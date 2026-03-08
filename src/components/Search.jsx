import PropTypes from 'prop-types'

/**
 * Search input with icon and clear button.
 * Supports a `compact` prop for use inside the Navbar.
 */
const Search = ({ searchTerm, setSearchTerm, compact = false }) => {
  return (
    <div className={`search ${compact ? 'search--compact' : ''}`}>
      <div className="search-inner">
        <img src="/search.svg" alt="" aria-hidden="true" className="search-icon" />
        <input
          type="text"
          placeholder="Search through thousands of movies…"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          aria-label="Search movies"
          autoComplete="off"
          spellCheck="false"
        />
        {searchTerm && (
          <button
            className="search-clear"
            onClick={() => setSearchTerm('')}
            aria-label="Clear search"
            type="button"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  )
}

Search.propTypes = {
  searchTerm: PropTypes.string.isRequired,
  setSearchTerm: PropTypes.func.isRequired,
  compact: PropTypes.bool,
}

export default Search