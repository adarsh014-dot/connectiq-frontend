import { useDispatch } from 'react-redux';
import { toggleFollow } from '../store/index.js';

export default function FollowButton({ user }) {
  const dispatch = useDispatch();
  return (
    <button
      className={user.following ? 'btn btn-ghost btn-sm' : 'btn btn-primary btn-sm'}
      onClick={() => dispatch(toggleFollow(user.id))}
    >
      {user.following ? 'Following' : '+ Follow'}
    </button>
  );
}
