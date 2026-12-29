import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addPost } from '../store/index.js';

const GRADIENTS = [
  'linear-gradient(135deg,#0f766e,#0ea5e9,#f59e0b)',
  'linear-gradient(135deg,#1e1b4b,#7c3aed,#ec4899)',
  'linear-gradient(135deg,#064e3b,#10b981,#a3e635)',
  'linear-gradient(135deg,#1e293b,#0f766e,#14b8a6)',
];

const CAPTIONS = {
  friendly: (k) => `${k} vibes with my favourite people ✨ #goodtimes`,
  funny: (k) => `Nothing to see here, just ${k} being ${k} 🙃 #nofilter`,
  professional: (k) => `Sharing a moment from ${k}. Grateful for the journey. #connectiq`,
};

export default function CreatePostModal({ onClose }) {
  const [keywords, setKeywords] = useState('');
  const [tone, setTone] = useState('friendly');
  const [ideas, setIdeas] = useState([]);
  const [caption, setCaption] = useState('');
  const [gradient, setGradient] = useState(GRADIENTS[0]);
  const dispatch = useDispatch();
  const me = useSelector((s) => s.auth.user);

  const suggest = () => {
    const k = keywords.trim() || 'sunset';
    setIdeas([CAPTIONS.friendly(k), CAPTIONS.funny(k), CAPTIONS.professional(k)]);
  };

  const share = () => {
    if (!caption.trim()) return;
    dispatch(
      addPost({
        id: `p${Date.now()}`,
        author: me?.name || 'You',
        username: me?.username || 'you',
        avatarColor: me?.color || '#0d9488',
        time: 'now',
        gradient,
        caption: caption.trim(),
        likes: 0,
        liked: false,
        saved: false,
        comments: [],
      })
    );
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h3>Create post</h3>
          <button className="icon-btn" onClick={onClose} aria-label="Close">✕</button>
        </div>

        <div className="post-img preview" style={{ background: gradient }}>
          <span>Preview</span>
        </div>
        <div className="swatches">
          {GRADIENTS.map((g) => (
            <button
              key={g}
              className={g === gradient ? 'swatch active' : 'swatch'}
              style={{ background: g }}
              onClick={() => setGradient(g)}
              aria-label="Pick colour"
            />
          ))}
        </div>

        <label className="field">
          <span>Caption</span>
          <textarea
            rows={2}
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="Write a caption…"
          />
        </label>

        <div className="ai-box">
          <div className="ai-row">
            <input
              value={keywords}
              onChange={(e) => setKeywords(e.target.value)}
              placeholder="Keywords (e.g. trek, sunrise)"
            />
            <select value={tone} onChange={(e) => setTone(e.target.value)}>
              <option value="friendly">Friendly</option>
              <option value="funny">Funny</option>
              <option value="professional">Professional</option>
            </select>
            <button className="btn btn-teal btn-sm" onClick={suggest}>✨ AI caption</button>
          </div>
          {ideas.map((idea, i) => (
            <button key={i} className="idea" onClick={() => setCaption(idea)}>
              {idea}
            </button>
          ))}
        </div>

        <div className="modal-foot">
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={share}>Share</button>
        </div>
      </div>
    </div>
  );
}
