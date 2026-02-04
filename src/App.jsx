import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import Register from './Register';
import Login from './Login';
import Dashboard from './Dashboard';
import { useUser } from './UserContext';
import ProtectedRoute from './ProtectedRoute';
import Header from './Header';
import Footer from './Footer';
import MuscleMap from './MuscleMap';
import Workouts from './Workouts';
import Routines from './Routines';
import Articles from './Articles';

function Home() {
  return <Dashboard />;
}

function App() {
  const { user, logout } = useUser();
  return (
    <Router>
      <Header />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/workouts" element={<Workouts />} />
          <Route path="/feature" element={<Routines />} />
          <Route path="/articles" element={<Articles />} />
          <Route path="/moods" element={<div>Mood Tracker page coming soon</div>} />
          <Route path="/qna" element={<div>Q&A page coming soon</div>} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;
