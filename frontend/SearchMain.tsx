import { useState } from 'react';
import type { Post } from '../shared/types';
import Timeline from './Timeline';
import { API, ROOM } from './script';

export default function SearchMain() {
  const [posts, setPosts] = useState<Post[]>([]);
  function SearchHeader() {
    return (
      <header className='search-header'>
        <h1>話題を検索</h1>
      </header>
    );
  }

  async function showPosts() {
    const response = await fetch(API + '/posts?room=' + ROOM);
    const data = await response.json();

    setPosts(data);
  }

  return (
    <div className='search-main'>
      <SearchHeader />
      <Timeline
        posts={posts}
        showPosts={showPosts}
      />
    </div>
  );
}
