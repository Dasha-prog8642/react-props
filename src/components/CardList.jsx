import React from 'react';
import Card from './Card';

const CardList = ({ cardsData }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-6 p-6">
      {cardsData.map((card, index) => (
        <Card
          key={index}
          title={card.title}
          description={card.description}
          image={card.image}
        />
      ))}
    </div>
  );
};

export default CardList;
