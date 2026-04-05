import React from 'react';
import CardList from './components/CardList';

const cardsData = [
  {
    title: 'Лісова прогулянка',
    description: 'Чарівна лісова атмосфера з неймовірними краєвидами природи.',
    image: 'https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?w=400&h=300&fit=crop'
  },
  {
    title: 'Місто вночі',
    description: 'Освітлене місто в нічний час, яке живе своїм життям.',
    image: 'https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?w=400&h=300&fit=crop'
  },
  {
    title: 'Гірський пейзаж',
    description: 'Високі гори та мальовничі долини для справжніх мандрівників.',
    image: 'https://images.unsplash.com/photo-1600493304552-106fc07c2883?w=400&h=300&fit=crop'
  },
  {
    title: 'Морський берег',
    description: 'Спокійні хвилі та піщаний пляж ідеальні для відпочинку.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=300&fit=crop'
  },
  {
    title: 'Захід сонця',
    description: 'Теплі кольори західного сонця, що дарують спокій та натхнення.',
    image: 'https://images.unsplash.com/photo-1444090542259-0af8fa96557e?w=400&h=300&fit=crop'
  }
];

function App() {
  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <h1 className="text-3xl font-bold text-center mb-8">Мальовничі краєвиди</h1>
      <CardList cardsData={cardsData} />
    </div>
  );
}

export default App;