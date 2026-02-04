import { useState } from 'react';
import { apiRequest } from './api';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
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
      console.log('Submitting login data:', { email: form.email, password: '***' });
      const data = await apiRequest('/auth/login', 'POST', form);
      console.log('Login successful:', data);
      localStorage.setItem('token', data.token);
      setSuccess(true);
      setLoading(false);
      
      // Redirect to dashboard after 1 second
      setTimeout(() => {
        window.location.href = '/dashboard';
      }, 1000);
    } catch (err) {
      console.error('Login error:', err);
      setError(err.message || 'Login failed. Please check your credentials.');
      setLoading(false);
    }
  };

  const handleSignUp = () => {
    navigate('/register');
  };

  return (
    <div className="auth-container">
      <div className="auth-left-panel">
        <div className="auth-content">
          <div className="auth-logo">FITWELL</div>
          <h1 className="auth-title">Welcome to Fitwell</h1>
          <p className="auth-description">
            Your journey to a healthier lifestyle starts here. Get personalized workouts, 
            track your progress, and achieve your fitness goals with our expert guidance.
          </p>
          <div className="auth-footer">
            <p>Transform your life, one workout at a time</p>
          </div>
        </div>
      </div>
      <div className="auth-right-panel">
        <div className="auth-form-container">
          <h2 className="auth-form-title">Login</h2>
          <p className="auth-form-subtitle">Welcome! Login to get amazing discounts and offers only for you.</p>
          <form onSubmit={handleSubmit} className="auth-form">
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
                placeholder="Enter your password" 
                value={form.password} 
                onChange={handleChange} 
                required 
              />
            </div>
            <div className="form-options">
              <label className="checkbox-container">
                <input type="checkbox" />
                <span className="checkmark"></span>
                Remember me
              </label>
            </div>
            <button 
              type="submit" 
              className="auth-submit-btn"
              disabled={loading}
            >
              {loading ? 'LOGGING IN...' : 'LOGIN'}
            </button>
            <div className="auth-links">
              <span>New User? <button type="button" onClick={handleSignUp} className="link-btn">Signup</button></span>
              <span className="forgot-password">Forgot your password?</span>
            </div>
          </form>
          {error && <div className="error" style={{marginTop: '1rem', textAlign: 'center'}}>{error}</div>}
          {success && <div className="success" style={{marginTop: '1rem', textAlign: 'center'}}>Login successful! Redirecting to dashboard...</div>}
        </div>
      </div>
    </div>
  );
} 