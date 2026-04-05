import React from 'react';
import Card from './Card';

interface CardData {
  title: string;
  description: string;
  image: string;
}

interface CardListProps {
  cardsData: CardData[];
}

const CardList: React.FC<CardListProps> = ({ cardsData }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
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
