import './Card.css';

function Card({ title, description, image }) {
  const handleButtonClick = () => {
    alert(title);
  };

  return (
    <div className="card">
      <img src={image} alt={title} className="card-image" />
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        <p className="card-description">{description}</p>
        <button onClick={handleButtonClick} className="card-button">
          Дізнатися більше
        </button>
      </div>
    </div>
  );
}

export default Card;