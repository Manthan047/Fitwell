import { Link } from 'react-router-dom';
import './Header.css';

export default function Header() {
  return (
    <header className="header">
      <div className="header-left">
        <span className="logo">Fitwell</span>
      </div>
      <nav className="header-center">
        <Link to="/">Home</Link>
        <Link to="/workouts">Workouts</Link>
        <Link to="/articles">Articles</Link>
        <Link to="/moods">Mood Tracker</Link>
        <Link to="/qna">Q&A</Link>
        <Link to="/feature">Feature</Link>
      </nav>
      <div className="header-right">
        <Link to="/login">Login</Link>
      </div>
    </header>
  );
} 