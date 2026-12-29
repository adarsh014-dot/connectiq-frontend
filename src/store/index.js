import { configureStore, createSlice } from '@reduxjs/toolkit';
import { users, posts as seedPosts, chats as seedChats } from '../utils/mockData.js';

const savedUser = (() => {
  try {
    return JSON.parse(localStorage.getItem('connectiq_user') || 'null');
  } catch {
    return null;
  }
})();
const savedToken = localStorage.getItem('connectiq_token') || null;

const authSlice = createSlice({
  name: 'auth',
  initialState: { user: savedUser, token: savedToken },
  reducers: {
    login(state, action) {
      state.user = action.payload.user;
      state.token = action.payload.token;
      localStorage.setItem('connectiq_user', JSON.stringify(state.user));
      localStorage.setItem('connectiq_token', state.token);
    },
    logout(state) {
      state.user = null;
      state.token = null;
      localStorage.removeItem('connectiq_user');
      localStorage.removeItem('connectiq_token');
    },
  },
});

const postsSlice = createSlice({
  name: 'posts',
  initialState: { items: seedPosts },
  reducers: {
    toggleLike(state, action) {
      const p = state.items.find((x) => x.id === action.payload);
      if (!p) return;
      p.liked = !p.liked;
      p.likes += p.liked ? 1 : -1;
    },
    toggleSave(state, action) {
      const p = state.items.find((x) => x.id === action.payload);
      if (!p) return;
      p.saved = !p.saved;
    },
    addComment(state, action) {
      const { postId, text, author } = action.payload;
      const p = state.items.find((x) => x.id === postId);
      if (!p || !text.trim()) return;
      p.comments.push({ id: Date.now(), author, text: text.trim() });
    },
    addPost(state, action) {
      state.items.unshift(action.payload);
    },
  },
});

const usersSlice = createSlice({
  name: 'users',
  initialState: { list: users },
  reducers: {
    toggleFollow(state, action) {
      const u = state.list.find((x) => x.id === action.payload);
      if (!u) return;
      u.following = !u.following;
    },
  },
});

export const { login, logout } = authSlice.actions;
export const { toggleLike, toggleSave, addComment, addPost } = postsSlice.actions;
export const { toggleFollow } = usersSlice.actions;

export const store = configureStore({
  reducer: {
    auth: authSlice.reducer,
    posts: postsSlice.reducer,
    users: usersSlice.reducer,
    chats: () => ({ list: seedChats }),
  },
});
