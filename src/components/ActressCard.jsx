import './ActressCard.css';

export const ActressCard = ({ actress: { name, birth_year, nationality, awards, image,  }}) => (
  <div className="actress-card">
    <div className="pic">
      <img src={image} alt={name} />
    </div>

    <div className="info">
      <h2>{name}</h2>
      <p>Birth: {birth_year}</p>
      <p>Nationality: {nationality}</p>

      <div className="awards">
        {awards.map(award => (
          <span key={award}>{award}</span>
        ))}
      </div>

      </div>

  </div>
);