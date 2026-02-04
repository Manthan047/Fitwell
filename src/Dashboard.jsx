import { useEffect, useState } from 'react';
import { apiRequest } from './api';
import './Dashboard.css';

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      // For testing, create a mock user
      setUser({
        name: 'John Doe',
        email: 'john@example.com',
        role: 'user',
        date: new Date().toISOString()
      });
      return;
    }
    apiRequest('/users/me', 'GET', null, token)
      .then(setUser)
      .catch(() => {
        setError('Please log in again.');
        localStorage.removeItem('token');
        setTimeout(() => (window.location.href = '/login'), 1500);
      });
  }, []);

  if (error) return <div className="form-container error">{error}</div>;
  if (!user) return <div className="form-container">Loading...</div>;

  return (
    <div className="dashboard-container">
      {/* Hero Section with Image */}
      <div className="hero-section">
        <div className="hero-image">
          <div className="hero-overlay">
            <h1>Welcome to FitWell</h1>
            <p>Your journey to a healthier lifestyle starts here</p>
          </div>
        </div>
      </div>

      {/* Website Information Section */}
      <div className="info-section">
        <div className="info-grid">
          <div className="info-card">
            <div className="info-icon">💪</div>
            <h3>Personalized Workouts</h3>
            <p>Get customized workout routines tailored to your fitness level and goals. Track your progress and stay motivated with our expert-designed programs.</p>
          </div>
          
          <div className="info-card">
            <div className="info-icon">🧠</div>
            <h3>Mental Wellness</h3>
            <p>Monitor your mood and mental health with our tracking tools. Access articles and resources to support your overall well-being journey.</p>
          </div>
          
          <div className="info-card">
            <div className="info-icon">📚</div>
            <h3>Expert Guidance</h3>
            <p>Connect with fitness experts and access educational content. Learn proper techniques and get answers to your fitness questions.</p>
          </div>
          
          <div className="info-card">
            <div className="info-icon">🎯</div>
            <h3>Goal Tracking</h3>
            <p>Set and achieve your fitness goals with our comprehensive tracking system. Monitor your progress and celebrate your achievements.</p>
          </div>
        </div>
      </div>

      {/* User Profile Section */}
      <div className="profile-section">
        <div className="profile-card">
          <div className="profile-header">
            <div className="profile-avatar">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div className="profile-info">
              <h2>Welcome back, {user.name}!</h2>
              <p className="profile-email">{user.email}</p>
              <span className={`role-badge ${user.role}`}>
                {user.role === 'expert' ? 'Fitness Expert' : 'Fitness Enthusiast'}
              </span>
            </div>
          </div>
          <div className="profile-details">
            <div className="detail-item">
              <span className="detail-label">Member since:</span>
              <span className="detail-value">{new Date(user.date).toLocaleDateString()}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Account type:</span>
              <span className="detail-value">{user.role === 'expert' ? 'Expert Account' : 'Standard Account'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="actions-section">
        <h3>Quick Actions</h3>
        <div className="action-buttons">
          <button className="action-btn primary" onClick={() => window.location.href = '/workouts'}>
            Start Workout
          </button>
          <button className="action-btn secondary" onClick={() => window.location.href = '/moods'}>
            Track Mood
          </button>
          <button className="action-btn secondary" onClick={() => window.location.href = '/articles'}>
            Read Articles
          </button>
          <button className="action-btn secondary" onClick={() => window.location.href = '/routines'}>
            View Routines
          </button>
        </div>
      </div>
    </div>
  );
} 