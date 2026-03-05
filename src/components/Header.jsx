import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="main-header">
      <h1>Bora?</h1>
      <nav>
        <Link to="/">Início</Link>
        <Link to="/cadastrar">Criar Evento</Link>
      </nav>
    </header>
  );
};

export default Header;