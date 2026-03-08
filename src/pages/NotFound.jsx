import { Link } from 'react-router-dom'

const NotFound = () => (
    <div className="notfound-page">
        <div className="pattern" aria-hidden="true" />
        <div className="notfound-content">
            <h1 className="notfound-code">404</h1>
            <p className="notfound-msg">Oops! This page doesn't exist.</p>
            <Link to="/" className="notfound-home-btn">
                ← Back to Home
            </Link>
        </div>
    </div>
)

export default NotFound
