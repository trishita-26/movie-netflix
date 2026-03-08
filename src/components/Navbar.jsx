import { Link } from 'react-router-dom'
import PropTypes from 'prop-types'
import Search from './Search'
import { useTheme } from '../context/ThemeContext'

const ThemeToggle = () => {
    const { theme, toggleTheme } = useTheme()
    const isDark = theme === 'dark'

    return (
        <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
            title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
        >
            <span className="theme-toggle-track">
                <span className="theme-toggle-thumb" />
            </span>
            <span className="theme-toggle-icon" aria-hidden="true">
                {isDark ? '🌙' : '☀️'}
            </span>
        </button>
    )
}

const Navbar = ({ searchTerm, setSearchTerm, showSearch = true }) => {
    return (
        <nav className="navbar" aria-label="Main navigation">
            <Link to="/" className="navbar-brand" aria-label="CineSearch home">
                <img src="/logo.png" alt="CineSearch logo" className="nav-logo" />
                <span className="nav-title">CineSearch</span>
            </Link>

            <div className="navbar-right">
                {showSearch && (
                    <div className="nav-search">
                        <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} compact />
                    </div>
                )}
                <ThemeToggle />
            </div>
        </nav>
    )
}

Navbar.propTypes = {
    searchTerm: PropTypes.string,
    setSearchTerm: PropTypes.func,
    showSearch: PropTypes.bool,
}

export default Navbar
