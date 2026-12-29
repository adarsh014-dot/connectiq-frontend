import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { login } from '../store/index.js';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    if (!email.trim() || password.length < 6) {
      setError('Enter a valid email and a password of 6+ characters.');
      return;
    }
    const name = email.split('@')[0].replace(/[._-]/g, ' ') || 'Priya Sharma';
    dispatch(
      login({
        user: {
          name: name.replace(/\b\w/g, (c) => c.toUpperCase()),
          username: email.split('@')[0],
          email,
          color: '#0d9488',
        },
        token: `demo.${Date.now()}`,
      })
    );
    navigate('/');
  };

  return (
    <div className="auth-wrap">
      <form className="card auth-card" onSubmit={submit}>
        <div className="logo center">
          <span className="logo-mark">Connect<span>IQ</span></span>
          <small>Smarter Ways to Connect</small>
        </div>
        <h2>Welcome back</h2>
        {error && <p className="error">{error}</p>}
        <label className="field">
          <span>Email</span>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="priya@mail.com" />
        </label>
        <label className="field">
          <span>Password</span>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
        </label>
        <button className="btn btn-primary full" type="submit">Log in</button>
        <p className="muted center small">
          No account? <Link to="/signup">Sign up</Link>
        </p>
        <p className="note">
          UI demo login. The real Signup/Login APIs arrive on Day 4 of the internship.
        </p>
      </form>
    </div>
  );
}
