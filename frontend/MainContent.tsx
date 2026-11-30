import { useEffect, useState } from 'react';
import type { Post } from '../shared/types';
import icon from './images/icon.svg';
import { ROOM } from './script';
import Timeline from './Timeline';

const MAX_TEXT_LENGTH = 140;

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
      if (e.key === 'Enter' && e.ctrlKey) {
        e.preventDefault();
        handlePost();
      }
    }

    function handlePost() {
      addPost(name, text);
      setText('');
    }

    const textLength = text.length;

    let textLimitColor = 'black';
    let displayNumber = MAX_TEXT_LENGTH - textLength;

    if (textLength > MAX_TEXT_LENGTH) {
      textLimitColor = 'red';
      displayNumber = textLength - MAX_TEXT_LENGTH;
    } else {
      textLimitColor = 'black';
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
            onKeyDown={e => handleKeyDown(e)}
            value={text}
            onChange={e => setText(e.target.value)}
          ></textarea>

          <div
            id='text-limit'
            style={{ color: textLimitColor }}
          >
            {displayNumber}
          </div>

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
    await fetch('/posts?room=' + ROOM, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name: name, text: text }),
    });
    showPosts();
  }

  async function showPosts() {
    const res = await fetch('/posts?room=' + ROOM);
    const data: Post[] = await res.json();

    setPosts(data);
  }

  useEffect(() => {
    showPosts();
  }, []);

  useEffect(() => {
    const eventSource = new EventSource('/posts/events?room=' + ROOM);
    eventSource.onmessage = event => {
      console.log('Received event:', event.data);
      showPosts();
    };

    return () => {
      eventSource.close();
    };
  }, []);

  return (
    <>
      <Header />
      <Compose />
      <Timeline
        posts={posts}
        showPosts={showPosts}
      />
    </>
  );
}
