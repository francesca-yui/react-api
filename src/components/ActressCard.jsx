import './ActressCard.css';

export const ActressCard = ({ actress: { name, birth_year, nationality, known_for, image,  }}) => (
  <div className="actress-card">
    <div className="pic">
      <img src={image} alt={name} />
    </div>
    <div className="info">
      <h2>{name}</h2>
      <p>{birth_year}</p>
      <p>{nationality}</p>
      <p>{known_for}</p>
    </div>
  </div>
);