import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../store/index.js';
import Avatar from './Avatar.jsx';
import CreatePostModal from './CreatePostModal.jsx';

const links = [
  { to: '/', label: 'Home', icon: '🏠' },
  { to: '/explore', label: 'Explore', icon: '🔍' },
  { to: '/chat', label: 'Messages', icon: '💬' },
  { to: '/profile', label: 'Profile', icon: '👤' },
];

export default function Layout() {
  const [openCreate, setOpenCreate] = useState(false);
  const user = useSelector((s) => s.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const doLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="logo">
          <span className="logo-mark">Connect<span>IQ</span></span>
          <small>Smarter Ways to Connect</small>
        </div>
        <nav>
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className="nav-link">
              <span>{l.icon}</span> {l.label}
            </NavLink>
          ))}
          <button className="nav-link nav-create" onClick={() => setOpenCreate(true)}>
            <span>➕</span> Create
          </button>
        </nav>
        <div className="sidebar-foot">
          <div className="me">
            <Avatar name={user?.name || 'Guest'} color={user?.color || '#0d9488'} size={34} />
            <div className="me-text">
              <strong>{user?.name || 'Guest'}</strong>
              <span>@{user?.username || 'guest'}</span>
            </div>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={doLogout}>Logout</button>
        </div>
      </aside>

      <main className="content">
        <Outlet context={{ openCreate: () => setOpenCreate(true) }} />
      </main>

      <nav className="bottom-bar">
        {links.map((l) => (
          <NavLink key={l.to} to={l.to} end={l.to === '/'} className="nav-link">
            <span>{l.icon}</span>
          </NavLink>
        ))}
        <button className="nav-link" onClick={() => setOpenCreate(true)}>
          <span>➕</span>
        </button>
      </nav>

      {openCreate && <CreatePostModal onClose={() => setOpenCreate(false)} />}
    </div>
  );
}
