import { Link } from 'react-router-dom';
import { categoryLabels, type Standard } from '../content/types';

export default function StandardCard({ standard }: { standard: Standard }) {
  return (
    <Link to={`/standards/${standard.id}`} className="card standard-card">
      <span className="card-kicker">
        {standard.code} · {categoryLabels[standard.category]}
      </span>
      <h3>{standard.title}</h3>
      <p>{standard.summary}</p>
      <span className="card-link">
        {standard.docType === 'manufacturer' ? 'קרא את ההוראות' : 'קרא את התקן'}
      </span>
    </Link>
  );
}
