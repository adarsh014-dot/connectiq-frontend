import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addComment, toggleLike, toggleSave } from '../store/index.js';
import Avatar from './Avatar.jsx';

export default function PostCard({ post }) {
  const [text, setText] = useState('');
  const [showComments, setShowComments] = useState(false);
  const dispatch = useDispatch();
  const me = useSelector((s) => s.auth.user);

  const submit = (e) => {
    e.preventDefault();
    dispatch(addComment({ postId: post.id, text, author: me?.name || 'You' }));
    setText('');
    setShowComments(true);
  };

  return (
    <article className="card post">
      <header className="post-head">
        <Avatar name={post.author} color={post.avatarColor} size={38} />
        <div>
          <strong>{post.author}</strong>
          <span className="muted"> · {post.time}h ago</span>
        </div>
      </header>

      <div
        className="post-img"
        style={{ background: post.gradient }}
        onDoubleClick={() => dispatch(toggleLike(post.id))}
        title="Double-click to like"
      >
        <span>{post.username}</span>
      </div>

      <div className="post-actions">
        <button className={post.liked ? 'icon-btn liked' : 'icon-btn'} onClick={() => dispatch(toggleLike(post.id))} aria-label="Like">
          {post.liked ? '❤️' : '🤍'} {post.likes}
        </button>
        <button className="icon-btn" onClick={() => setShowComments((v) => !v)} aria-label="Comments">
          💬 {post.comments.length}
        </button>
        <span className="spacer" />
        <button className={post.saved ? 'icon-btn saved' : 'icon-btn'} onClick={() => dispatch(toggleSave(post.id))} aria-label="Save">
          {post.saved ? '🔖 Saved' : '🔖 Save'}
        </button>
      </div>

      <p className="caption">
        <strong>{post.username}</strong> {post.caption}
      </p>

      {showComments && (
        <div className="comments">
          {post.comments.map((c) => (
            <p key={c.id}>
              <strong>{c.author}:</strong> {c.text}
            </p>
          ))}
          <form onSubmit={submit} className="comment-form">
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Add a comment…"
            />
            <button className="btn btn-primary btn-sm" type="submit">Post</button>
          </form>
        </div>
      )}
    </article>
  );
}
