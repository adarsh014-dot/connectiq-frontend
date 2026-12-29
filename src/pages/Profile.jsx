import { useState } from 'react';
import { useSelector } from 'react-redux';
import Avatar from '../components/Avatar.jsx';
import PostCard from '../components/PostCard.jsx';

export default function Profile() {
  const me = useSelector((s) => s.auth.user);
  const posts = useSelector((s) => s.posts.items);
  const [tab, setTab] = useState('posts');

  const mine = posts.filter((p) => p.username === me?.username);
  const saved = posts.filter((p) => p.saved);
  const list = tab === 'posts' ? mine : saved;

  return (
    <div>
      <div className="card profile-head">
        <Avatar name={me?.name || 'Guest'} color={me?.color} size={72} />
        <div>
          <h2>{me?.name}</h2>
          <p className="muted">@{me?.username} · {me?.bio || 'Member of ConnectIQ'}</p>
          <p className="stats">
            <span><strong>{mine.length}</strong> posts</span>
            <span><strong>80</strong> followers</span>
            <span><strong>64</strong> following</span>
          </p>
        </div>
      </div>

      <div className="tabs">
        <button className={tab === 'posts' ? 'tab active' : 'tab'} onClick={() => setTab('posts')}>Posts</button>
        <button className={tab === 'saved' ? 'tab active' : 'tab'} onClick={() => setTab('saved')}>Saved</button>
      </div>

      {list.length === 0 ? (
        <p className="muted empty">{tab === 'posts' ? 'No posts yet. Create your first post!' : 'No saved posts yet.'}</p>
      ) : (
        list.map((p) => <PostCard key={p.id} post={p} />)
      )}
    </div>
  );
}
