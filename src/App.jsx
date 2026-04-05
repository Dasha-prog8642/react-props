import Main from './components/Main/Main';
import { cardsData } from './data'; 
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="app-header">
        <h1>Галерея пейзажів</h1>
      </header>
      <Main cards={cardsData} />
    </div>
  );
}

export default App;