import React from 'react';
import CardList from './components/CardList';

interface CardData {
  title: string;
  description: string;
  image: string;
}

const cardsData: CardData[] = [
  {
    title: 'Лісова прогулянка',
    description: 'Симуляція: Чарівна лісова атмосфера з неймовірними краєвидами природи. Версія 1.0',
    image: 'https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?w=400&h=300&fit=crop'
  },
  {
    title: 'Місто вночі',
    description: 'Неонове місто в нічний час, яке живе своїм кібер-життям.',
    image: 'https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?w=400&h=300&fit=crop'
  },
  {
    title: 'Гірський пейзаж',
    description: 'Голографічні гори та мальовничі долини для справжніх кібер-мандрівників.',
    image: 'https://images.unsplash.com/photo-1600493304552-106fc07c2883?w=400&h=300&fit=crop'
  },
  {
    title: 'Морський берег',
    description: 'Спокійні цифрові хвилі та піщаний пляж ідеальні для відпочинку в VR.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=300&fit=crop'
  },
  {
    title: 'Захід сонця',
    description: 'Електронні кольори західного сонця, що дарують спокій та натхнення в мережі.',
    image: 'https://images.unsplash.com/photo-1444090542259-0af8fa96557e?w=400&h=300&fit=crop'
  }
];

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-cyber-black text-cyber-neonCyan py-12 px-4 relative overflow-hidden">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" 
           style={{
             backgroundImage: 'linear-gradient(to right, #1f2833 1px, transparent 1px), linear-gradient(to bottom, #1f2833 1px, transparent 1px)',
             backgroundSize: '40px 40px'
           }}>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto">
        <header className="mb-12 text-center">
          <h1 className="text-4xl md:text-6xl font-orbitron font-black text-transparent bg-clip-text bg-gradient-to-r from-cyber-neonCyan to-cyber-neonBlue animate-pulse" 
              style={{ textShadow: '0 0 10px rgba(102, 252, 241, 0.5)' }}>
            МАЛЬОВНИЧІ КРАЄВИДИ
          </h1>
          <p className="mt-4 text-cyber-neonPink font-orbitron tracking-widest uppercase">
            Симуляція середовища завантажена... [OK]
          </p>
        </header>
        
        <CardList cardsData={cardsData} />
      </div>
    </div>
  );
};

export default App;