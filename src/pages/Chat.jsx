import { useState } from 'react';
import { useSelector } from 'react-redux';
import Avatar from '../components/Avatar.jsx';

export default function Chat() {
  const chats = useSelector((s) => s.chats.list);
  const [activeId, setActiveId] = useState(chats[0]?.id);
  const [messages, setMessages] = useState(chats.map((c) => ({ ...c })));
  const [text, setText] = useState('');
  const [summary, setSummary] = useState(null);

  const active = messages.find((c) => c.id === activeId);

  const send = (e) => {
    e.preventDefault();
    if (!text.trim() || !active) return;
    setMessages((prev) =>
      prev.map((c) =>
        c.id === activeId ? { ...c, messages: [...c.messages, { from: 'me', text: text.trim() }] } : c
      )
    );
    setText('');
  };

  const smartReply = () => {
    if (!active || active.messages.every((m) => m.from === 'me')) return;
    setText('Sounds good! Count me in 🙌');
  };

  const summarize = () => {
    if (!active) return;
    setSummary({
      title: 'AI Summary · Chat with ' + active.name,
      points: active.messages.map((m) => `${m.from === 'me' ? 'You' : active.name.split(' ')[0]}: ${m.text}`),
    });
  };

  return (
    <div className="chat-wrap">
      <aside className="card chat-list">
        <h3>Messages</h3>
        {messages.map((c) => (
          <button
            key={c.id}
            className={c.id === activeId ? 'chat-item active' : 'chat-item'}
            onClick={() => { setActiveId(c.id); setSummary(null); }}
          >
            <Avatar name={c.name} color={c.color} size={38} />
            <div>
              <strong>{c.name}</strong>
              <span className="muted small">
                {c.online ? '🟢 Online' : 'Offline'} · {c.messages[c.messages.length - 1]?.text.slice(0, 24)}
              </span>
            </div>
          </button>
        ))}
      </aside>

      <section className="card chat-main">
        {active && (
          <>
            <header className="chat-head">
              <Avatar name={active.name} color={active.color} size={36} />
              <div>
                <strong>{active.name}</strong>
                <span className="muted small"> · {active.online ? 'Online' : 'Offline'}</span>
              </div>
              <span className="spacer" />
              <button className="btn btn-teal btn-sm" onClick={smartReply} disabled={active.messages.every((m) => m.from === 'me')}>
                💡 Suggest
              </button>
              <button className="btn btn-teal btn-sm" onClick={summarize}>📝 Summarize</button>
            </header>

            <div className="messages">
              {active.messages.map((m, i) => (
                <div key={i} className={m.from === 'me' ? 'bubble me' : 'bubble them'}>
                  {m.text}
                </div>
              ))}
              {summary && (
                <div className="card summary-card">
                  <strong>📝 {summary.title}</strong>
                  {summary.points.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                  <span className="muted small">Demo summary · Real AI (Groq) comes on Day 13.</span>
                </div>
              )}
            </div>

            <form className="chat-form" onSubmit={send}>
              <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Type a message…"
              />
              <button className="btn btn-primary" type="submit">Send ➤</button>
            </form>
          </>
        )}
      </section>
    </div>
  );
}
