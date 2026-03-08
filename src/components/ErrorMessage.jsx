import PropTypes from 'prop-types'

/**
 * Full-page error state with optional retry button.
 */
const ErrorMessage = ({ message, onRetry }) => (
    <div className="error-state" role="alert">
        <span className="error-icon" aria-hidden="true">⚠️</span>
        <p className="error-text">{message}</p>
        {onRetry && (
            <button className="retry-btn" onClick={onRetry}>
                Try Again
            </button>
        )}
    </div>
)

ErrorMessage.propTypes = {
    message: PropTypes.string.isRequired,
    onRetry: PropTypes.func,
}

export default ErrorMessage
