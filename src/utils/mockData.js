// Demo data so the UI works before the Day 4+ APIs exist.
// Later, these lists will come from the backend (GET /api/posts, /api/users, ...).
export const users = [
  { id: 'u1', name: 'Priya Sharma', username: 'priya', bio: 'Trekker · Photographer · Chai lover', followers: 80, following: false, color: '#0d9488' },
  { id: 'u2', name: 'Rahul Verma', username: 'rahul', bio: 'Weekend hikes and sunrise shots', followers: 124, following: true, color: '#7c3aed' },
  { id: 'u3', name: 'Aisha Khan', username: 'aisha', bio: 'Design + coffee', followers: 56, following: false, color: '#db2777' },
  { id: 'u4', name: 'Aman Gupta', username: 'aman', bio: 'Code, cook, repeat', followers: 31, following: false, color: '#b45309' },
];

export const posts = [
  {
    id: 'p1', author: 'Rahul Verma', username: 'rahul', avatarColor: '#7c3aed',
    time: '2h', gradient: 'linear-gradient(135deg,#0f766e,#0ea5e9,#f59e0b)',
    caption: 'Sunrise at the top of the ridge 🌄 Worth every step. #trek #sunrise',
    likes: 42, liked: false, saved: false,
    comments: [{ id: 1, author: 'Priya Sharma', text: 'Next weekend, same trail?' }],
  },
  {
    id: 'p2', author: 'Priya Sharma', username: 'priya', avatarColor: '#0d9488',
    time: '5h', gradient: 'linear-gradient(135deg,#1e1b4b,#7c3aed,#ec4899)',
    caption: 'Golden hour by the lake ✨ #photography',
    likes: 67, liked: true, saved: true,
    comments: [{ id: 1, author: 'Aisha Khan', text: 'The colours! 😍' }],
  },
  {
    id: 'p3', author: 'Aisha Khan', username: 'aisha', avatarColor: '#db2777',
    time: '1d', gradient: 'linear-gradient(135deg,#064e3b,#10b981,#a3e635)',
    caption: 'Desk setup refresh. Less clutter, more focus ☕ #design',
    likes: 23, liked: false, saved: false, comments: [],
  },
  {
    id: 'p4', author: 'Aman Gupta', username: 'aman', avatarColor: '#b45309',
    time: '2d', gradient: 'linear-gradient(135deg,#1e293b,#0f766e,#14b8a6)',
    caption: 'Late-night build session. The backend is alive 🚀 #mern',
    likes: 15, liked: false, saved: false, comments: [],
  },
];

export const chats = [
  {
    id: 'c1', name: 'Rahul Verma', color: '#7c3aed', online: true,
    messages: [
      { from: 'them', text: 'Hey! Are we still on for the Saturday trek?' },
      { from: 'me', text: 'Yes! Sunrise from the ridge?' },
      { from: 'them', text: 'Perfect. I will check the tickets tonight.' },
    ],
  },
  {
    id: 'c2', name: 'Aisha Khan', color: '#db2777', online: false,
    messages: [{ from: 'them', text: '📷 Shared a post' }],
  },
];
