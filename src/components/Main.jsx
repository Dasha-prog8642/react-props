// src/components/Main/Main.jsx
import Card from '../Card/Card';
import './Main.css';

function Main({ cards }) {
  return (
    <div className="main-container">
      {cards.map((cardItem) => (
        <Card 
          key={cardItem.id} 
          title={cardItem.title} 
          description={cardItem.description} 
          image={cardItem.image} 
        />
      ))}
    </div>
  );
}

export default Main;