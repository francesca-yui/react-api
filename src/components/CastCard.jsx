
import './CastCard.css';

export const CastCard = ({
  person: {
    name,
    birth_year,
    nationality,
    biography,
    awards,
    image,
    known_for
  }
}) => (
  <div className="cast-card">

    <div className="pic">
      <img src={image} alt={name} />
    </div>

    <div className="info">
      <h2>{name}</h2>

      <p>Birth: {birth_year}</p>
      <p>Nationality: {nationality}</p>

      <p className="biography">{biography}</p>

      <div className="awards">
        {awards.map(award => (
          <span key={award}>{award}</span>
        ))}
      </div>

      <h3>Known for</h3>

      <p>{known_for.join(' • ')}</p>
    </div>

  </div>
);
