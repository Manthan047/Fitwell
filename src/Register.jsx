import { useState } from 'react';
import { apiRequest } from './api';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'user' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
    // Clear error when user starts typing
    if (error) setError('');
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    setSuccess(false);
    setLoading(true);
    
    try {
      console.log('Submitting registration data:', form);
      const response = await apiRequest('/auth/register', 'POST', form);
      console.log('Registration successful:', response);
      setSuccess(true);
      setLoading(false);
      
      // Redirect to login after 2 seconds
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (err) {
      console.error('Registration error:', err);
      setError(err.message || 'Registration failed. Please try again.');
      setLoading(false);
    }
  };

  const handleBackToLogin = () => {
    navigate('/login');
  };

  return (
    <div className="auth-container">
      <div className="auth-left-panel">
        <div className="auth-content">
          <div className="auth-logo">FITWELL</div>
          <h1 className="auth-title">Join Fitwell Today</h1>
          <p className="auth-description">
            Start your fitness journey with us. Create your account to access personalized 
            workouts, track your progress, and connect with fitness experts.
          </p>
          <div className="auth-footer">
            <p>Your path to a healthier you begins now</p>
          </div>
        </div>
      </div>
      <div className="auth-right-panel">
        <div className="auth-form-container">
          <h2 className="auth-form-title">Register</h2>
          <p className="auth-form-subtitle">Create your account to unlock amazing fitness features and personalized content.</p>
          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input 
                id="name"
                name="name" 
                placeholder="Enter your full name" 
                value={form.name} 
                onChange={handleChange} 
                required 
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input 
                id="email"
                name="email" 
                type="email" 
                placeholder="Enter your email" 
                value={form.email} 
                onChange={handleChange} 
                required 
              />
            </div>
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input 
                id="password"
                name="password" 
                type="password" 
                placeholder="Create a password" 
                value={form.password} 
                onChange={handleChange} 
                required 
              />
            </div>
            <div className="form-group">
              <label htmlFor="role">Account Type</label>
              <select 
                id="role"
                name="role" 
                value={form.role} 
                onChange={handleChange}
                className="form-select"
              >
                <option value="user">User</option>
                <option value="expert">Expert</option>
              </select>
            </div>
            <button 
              type="submit" 
              className="auth-submit-btn"
              disabled={loading}
            >
              {loading ? 'REGISTERING...' : 'REGISTER'}
            </button>
            <div className="auth-links">
              <span>Already have an account? <button type="button" onClick={handleBackToLogin} className="link-btn">Login</button></span>
            </div>
          </form>
          {error && <div className="error" style={{marginTop: '1rem', textAlign: 'center'}}>{error}</div>}
          {success && <div className="success" style={{marginTop: '1rem', textAlign: 'center'}}>Registration successful! Redirecting to login...</div>}
        </div>
      </div>
    </div>
  );
} 