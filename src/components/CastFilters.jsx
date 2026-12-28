
import './CastFilters.css';

export const CastFilters = ({ category, setCategory }) => (
  <div className="filters">

    <button
      className={category === 'all' ? 'active' : ''}
      onClick={() => setCategory('all')}
    >
      All
    </button>

    <button
      className={category === 'actresses' ? 'active' : ''}
      onClick={() => setCategory('actresses')}
    >
      Actresses
    </button>

    <button
      className={category === 'actors' ? 'active' : ''}
      onClick={() => setCategory('actors')}
    >
      Actors
    </button>

  </div>
);
