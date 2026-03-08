/**
 * Animated skeleton card to show while movies are loading.
 */
const SkeletonCard = () => (
    <li className="skeleton-card" aria-hidden="true">
        <div className="skeleton-poster" />
        <div className="skeleton-info">
            <div className="skeleton-line skeleton-title" />
            <div className="skeleton-line skeleton-meta" />
        </div>
    </li>
)

export default SkeletonCard
