import { useEffect, useState } from 'react';
import type { Post } from '../shared/types';
import icon from './images/icon.svg';
import { nameToHexColor, textLimit } from './script';

const API = 'http://localhost:8000';
const ROOM = 'sample';

const likedPosts: string[] = [];

export default function MainContent() {
  const [posts, setPosts] = useState<Post[]>([]);

  function Header() {
    return (
      <header className='header'>
        <h1>ホーム</h1>

        <button
          id='reload-btn'
          onClick={() => showPosts()}
        >
          更新
        </button>
      </header>
    );
  }

  function Compose() {
    const [name, setName] = useState('');
    const [text, setText] = useState('');

    function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handlePost();
      }
    }

    function handlePost() {
      addPost(name, text);
      setText('');
    }

    return (
      <div className='compose'>
        <img
          className='avatar'
          src={icon}
          alt=''
        />

        <div className='compose-body'>
          <input
            id='name-input'
            type='text'
            placeholder='名前'
            value={name}
            onChange={e => setName(e.target.value)}
          />

          <textarea
            name=''
            id='text-input'
            placeholder='ポストしましょう'
            onInput={() => textLimit()}
            onKeyDown={e => {
              handleKeyDown(e);
            }}
            value={text}
            onChange={e => setText(e.target.value)}
          ></textarea>

          <div id='text-limit'></div>

          <button
            id='post-btn'
            onClick={() => handlePost()}
          >
            ポストする
          </button>
        </div>
      </div>
    );
  }

  async function addPost(name: string, text: string) {
    await fetch(API + '/posts?room=' + ROOM, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name: name, text: text }),
    });
    showPosts();
  }

  async function addLike(id: string) {
    await fetch(API + '/posts/' + id + '/like?room=' + ROOM, { method: 'POST' });
    likedPosts.push(id);
    showPosts();
  }

  async function showPosts() {
    const res = await fetch(API + '/posts?room=' + ROOM);
    const posts: Post[] = await res.json();

    setPosts(posts);
  }

  function Timeline() {
    return (
      <ul id='timeline'>
        {posts.map(post => {
          return <PostCard post={post} />;
        })}
      </ul>
    );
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

  useEffect(() => {
    showPosts();
  }, []);

  useEffect(() => {
    const eventSource = new EventSource(API + '/posts/events?room=' + ROOM);
    eventSource.onmessage = event => {
      console.log('Received event:', event.data);
      showPosts();
    };

    return () => {
      eventSource.close();
    };
  }, []);

  return (
    <main className='main-contents'>
      <Header />
      <Compose />
      <Timeline />
    </main>
  );
}
