import { Link } from 'react-router-dom';

function Header() {
  return (
    <header>
      <h1>My Portfolio</h1>
      <nav>
        <Link to="/">Home</Link> |
        <Link to="/about">About</Link> |
        <Link to="/work">Work</Link> |
        <Link to="/resume">Resume</Link>
      </nav>
    </header>
  );
}

export default Header;