import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import CadastroEvento from './pages/CadastroEvento';
import Header from './components/Header';
import './App.css';

function App() {
  return (
    <Router>
      <Header /> {/* Componente da Pessoa 4 */}
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cadastrar" element={<CadastroEvento />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;