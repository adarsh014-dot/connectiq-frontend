import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { login } from '../store/index.js';
import { api } from '../utils/api.js';

export default function Signup() {
  const [form, setForm] = useState({ name: '', username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.name.trim() || !form.username.trim() || !form.email.trim()) {
      setError('Please fill all the fields.');
      return;
    }
    if (form.password.length < 6) {
      setError('Password must be 6+ characters.');
      return;
    }
    setLoading(true);
    try {
      const data = await api('/api/auth/signup', {
        method: 'POST',
        body: JSON.stringify({
          name: form.name.trim(),
          username: form.username.trim().toLowerCase(),
          email: form.email.trim(),
          password: form.password,
        }),
      });
      dispatch(login({ user: data.user, token: data.token }));
      navigate('/');
    } catch (err) {
      setError(err.message || 'Signup failed. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrap">
      <form className="card auth-card" onSubmit={submit}>
        <div className="logo center">
          <span className="logo-mark">Connect<span>IQ</span></span>
          <small>Smarter Ways to Connect</small>
        </div>
        <h2>Create your account</h2>
        {error && <p className="error">{error}</p>}
        <label className="field">
          <span>Name</span>
          <input value={form.name} onChange={set('name')} placeholder="Priya Sharma" />
        </label>
        <label className="field">
          <span>Username</span>
          <input value={form.username} onChange={set('username')} placeholder="priya" />
        </label>
        <label className="field">
          <span>Email</span>
          <input type="email" value={form.email} onChange={set('email')} placeholder="priya@mail.com" />
        </label>
        <label className="field">
          <span>Password</span>
          <input type="password" value={form.password} onChange={set('password')} placeholder="6+ characters" />
        </label>
        <button className="btn btn-primary full" type="submit" disabled={loading}>
          {loading ? 'Creating account…' : 'Sign up'}
        </button>
        <p className="muted center small">
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </form>
    </div>
  );
}
