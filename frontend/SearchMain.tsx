import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import type { Post } from '../shared/types';
import Timeline from './Timeline';
import { API, ROOM } from './script';

export default function SearchMain() {
  const [posts, setPosts] = useState<Post[]>([]);

  const [searchParams] = useSearchParams();
  const searchWord = searchParams.get('q') || '';

  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') {
      e.preventDefault();
      navigate(`/search?q=${encodeURIComponent(query)}`);
    }
  }

  function SearchHeader() {
    return (
      <header className='search-header'>
        {/* 戻るボタン */}
        <button
          className='back-btn'
          onClick={() => navigate(-1)}
        >
          戻る
        </button>
        {/* 検索ボックス */}
        <div className='search-box'>
          <input
            type='search'
            className='search-input'
            aria-label='ポストを検索'
            placeholder='検索'
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={e => handleKeyDown(e)}
          />
        </div>
        {/* 三点リーダー(高度な検索) */}
        <MoreHorizIcon />
      </header>
    );
  }

  async function showPosts() {
    const response = await fetch(API + '/posts?room=' + ROOM);
    const data: Post[] = await response.json();
    const normalizedQuery = searchWord.trim().toLocaleLowerCase();
    const matchedPosts =
      normalizedQuery === '' ? data : (
        data.filter(
          post =>
            post.name.toLocaleLowerCase().includes(normalizedQuery)
            || post.text.toLocaleLowerCase().includes(normalizedQuery),
        )
      );

    setPosts(matchedPosts);
  }

  useEffect(() => {
    showPosts();
  }, []);

  return (
    <>
      <SearchHeader />
      <Timeline
        posts={posts}
        showPosts={showPosts}
      />
    </>
  );
}
