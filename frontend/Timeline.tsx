import type { Post } from '../shared/types';
import { API, ROOM, nameToHexColor } from './script';

const likedPosts: string[] = [];

export default function Timeline({
  posts,
  showPosts,
}: {
  posts: Post[];
  showPosts: () => void;
}) {
  async function addLike(id: string) {
    await fetch(API + '/posts/' + id + '/like?room=' + ROOM, { method: 'POST' });
    likedPosts.push(id);
    showPosts();
  }

  function PostCard({ post }: { post: Post }) {
    const name = post.name;
    const text = post.text;
    const color = nameToHexColor(name);
    const time = new Date(post.createdAt).toLocaleTimeString();

    const isLiked = likedPosts.includes(post.id);

    return (
      <li className='post'>
        <div
          className='avatar initial'
          style={{ backgroundColor: color }}
        ></div>

        <div className='post-body'>
          <span className='name'>{name}</span>

          <span className='time'>{time}</span>

          <p className='text'>{text}</p>

          <button
            className={isLiked ? 'like-btn liked' : 'like-btn'}
            onClick={() => addLike(post.id)}
          >
            <span className='like-count'>{post.likes}</span>
          </button>
        </div>
      </li>
    );
  }

  return (
    <ul id='timeline'>
      {posts.map(post => {
        return (
          <PostCard
            key={post.id}
            post={post}
          />
        );
      })}
    </ul>
  );
}
