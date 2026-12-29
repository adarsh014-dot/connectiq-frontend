import { useState } from 'react';
import { useSelector } from 'react-redux';
import Avatar from '../components/Avatar.jsx';
import FollowButton from '../components/FollowButton.jsx';

export default function Explore() {
  const users = useSelector((s) => s.users.list);
  const posts = useSelector((s) => s.posts.items);
  const [q, setQ] = useState('');

  const found = users.filter(
    (u) =>
      u.name.toLowerCase().includes(q.toLowerCase()) ||
      u.username.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div>
      <header className="page-head">
        <h2>Explore</h2>
      </header>
      <input
        className="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="🔍 Search people…"
      />

      <h3 className="section-title">People</h3>
      <div className="people">
        {found.map((u) => (
          <div key={u.id} className="card user-card">
            <Avatar name={u.name} color={u.color} size={44} />
            <div className="user-text">
              <strong>{u.name}</strong>
              <span className="muted small">@{u.username} · {u.bio}</span>
            </div>
            <FollowButton user={u} />
          </div>
        ))}
        {found.length === 0 && <p className="muted">No people found.</p>}
      </div>

      <h3 className="section-title">Trending posts</h3>
      <div className="grid">
        {posts.map((p) => (
          <div key={p.id} className="tile" style={{ background: p.gradient }} title={p.caption}>
            <span>❤️ {p.likes}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
