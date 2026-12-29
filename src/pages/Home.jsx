import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useOutletContext } from 'react-router-dom';
import PostCard from '../components/PostCard.jsx';
import Avatar from '../components/Avatar.jsx';
import { checkHealth } from '../utils/api.js';

export default function Home() {
  const posts = useSelector((s) => s.posts.items);
  const users = useSelector((s) => s.users.list);
  const me = useSelector((s) => s.auth.user);
  const { openCreate } = useOutletContext();
  const [apiOk, setApiOk] = useState(null);

  useEffect(() => {
    checkHealth().then(setApiOk);
  }, []);

  return (
    <div className="page-grid">
      <section className="feed">
        <header className="page-head">
          <h2>Home feed</h2>
          <span className={apiOk ? 'badge ok' : 'badge off'}>
            API: {apiOk === null ? 'checking…' : apiOk ? 'connected' : 'offline'}
          </span>
        </header>
        {posts.map((p) => (
          <PostCard key={p.id} post={p} />
        ))}
      </section>

      <aside className="side">
        <div className="card my-card">
          <Avatar name={me?.name || 'Guest'} color={me?.color} size={52} />
          <strong>{me?.name}</strong>
          <span className="muted">@{me?.username}</span>
          <button className="btn btn-primary btn-sm full" onClick={openCreate}>➕ Create post</button>
        </div>
        <div className="card">
          <h4>Suggested for you</h4>
          {users.slice(0, 3).map((u) => (
            <div key={u.id} className="user-row">
              <Avatar name={u.name} color={u.color} size={34} />
              <div>
                <strong>{u.username}</strong>
                <span className="muted small"> · {u.followers} followers</span>
              </div>
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}
