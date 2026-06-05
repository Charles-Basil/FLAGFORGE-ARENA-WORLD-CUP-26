import { useState } from 'react';
import { X, Mail, Lock, User, ShieldCheck } from 'lucide-react';
import { LOCAL_STORAGE_KEYS } from '../constants';

export default function Auth({ onClose, onAuthSuccess }) {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (isLogin) {
      if (!formData.email || !formData.password) {
        setError('Please fill in all fields.');
        return;
      }
      
      const users = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEYS.USERS) || '[]');
      const user = users.find(u => u.email === formData.email && u.password === formData.password);
      
      if (!user) {
        setError('Invalid email or password.');
        return;
      }
      
      localStorage.setItem(LOCAL_STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
      setSuccess('Logged in successfully!');
      setTimeout(() => {
        onAuthSuccess(user);
        onClose();
      }, 1000);
    } else {
      if (!formData.username || !formData.email || !formData.password || !formData.confirmPassword) {
        setError('Please fill in all fields.');
        return;
      }
      
      if (formData.password !== formData.confirmPassword) {
        setError('Passwords do not match.');
        return;
      }
      
      if (formData.password.length < 6) {
        setError('Password must be at least 6 characters.');
        return;
      }

      const users = JSON.parse(localStorage.getItem('wc_users') || '[]');
      if (users.some(u => u.email === formData.email)) {
        setError('Email already registered.');
        return;
      }
      
      const newUser = {
        username: formData.username,
        email: formData.email,
        password: formData.password,
        favoriteTeam: '',
        joinedAt: new Date().toLocaleDateString()
      };
      
      users.push(newUser);
      localStorage.setItem(LOCAL_STORAGE_KEYS.USERS, JSON.stringify(users));
      localStorage.setItem(LOCAL_STORAGE_KEYS.CURRENT_USER, JSON.stringify(newUser));
      
      setSuccess('Account created successfully!');
      setTimeout(() => {
        onAuthSuccess(newUser);
        onClose();
      }, 1000);
    }
  };

  return (
    <div className="modal-overlay-bg">
      <div className="auth-panel-card glass-panel">
        <button onClick={onClose} className="modal-close-button">
          <X size={18} />
        </button>

        <div className="auth-tab-row">
          <button 
            onClick={() => { setIsLogin(true); setError(''); }}
            className={`tab-btn tab-btn-left ${isLogin ? 'active' : ''}`}
          >
            Log In
          </button>
          <button 
            onClick={() => { setIsLogin(false); setError(''); }}
            className={`tab-btn tab-btn-right ${!isLogin ? 'active' : ''}`}
          >
            Sign Up
          </button>
        </div>

        <h3 className="modal-title glow-text">
          {isLogin ? 'Welcome Back, Fan!' : 'Join the Fan Zone'}
        </h3>
        <p className="modal-subtitle">
          {isLogin ? 'Log in to access your locker and themes.' : 'Create an account to save custom equipment and memes.'}
        </p>

        {error && <div className="alert-error">{error}</div>}
        {success && <div className="alert-success">{success}</div>}

        <form onSubmit={handleSubmit} className="form-vertical">
          {!isLogin && (
            <div className="relative-field">
              <User size={16} className="form-icon" />
              <input 
                type="text" 
                name="username" 
                placeholder="Username" 
                value={formData.username}
                onChange={handleInputChange}
                className="form-input form-input-icon"
              />
            </div>
          )}

          <div className="relative-field">
            <Mail size={16} className="form-icon" />
            <input 
              type="email" 
              name="email" 
              placeholder="Email Address" 
              value={formData.email}
              onChange={handleInputChange}
              className="form-input form-input-icon"
            />
          </div>

          <div className="relative-field">
            <Lock size={16} className="form-icon" />
            <input 
              type="password" 
              name="password" 
              placeholder="Password" 
              value={formData.password}
              onChange={handleInputChange}
              className="form-input form-input-icon"
            />
          </div>

          {!isLogin && (
            <div className="relative-field">
              <Lock size={16} className="form-icon" />
              <input 
                type="password" 
                name="confirmPassword" 
                placeholder="Confirm Password" 
                value={formData.confirmPassword}
                onChange={handleInputChange}
                className="form-input form-input-icon"
              />
            </div>
          )}

          <button type="submit" className="btn-primary btn-block">
            <ShieldCheck size={16} />
            {isLogin ? 'Log In' : 'Create Account'}
          </button>
        </form>
      </div>
    </div>
  );
}

  // Inline Auth styles moved to centralized CSS.
