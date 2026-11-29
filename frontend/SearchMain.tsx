import { ArrowBack, MoreHoriz } from '@mui/icons-material';
import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import type { Post } from '../shared/types';
import Timeline from './Timeline';
import { API, ROOM } from './script';

function SearchHeader({
  query,
  onQueryChange,
  onKeyDown,
  onBack,
}: {
  query: string;
  onQueryChange: (value: string) => void;
  onKeyDown: (event: React.KeyboardEvent<HTMLInputElement>) => void;
  onBack: () => void;
}) {
  return (
    <header className='search-header'>
      {/* 戻るボタン */}
      <div className='back-btn-container'>
        <ArrowBack
          className='back-btn'
          onClick={onBack}
        />
      </div>
      {/* 検索ボックス */}
      <div className='search-box-container'>
        <div className='search-box'>
          <input
            type='search'
            className='search-input'
            aria-label='ポストを検索'
            placeholder='検索'
            value={query}
            onChange={e => onQueryChange(e.target.value)}
            onKeyDown={onKeyDown}
          />
        </div>
      </div>
      {/* 三点リーダー(高度な検索) */}
      <div className='more-btn-container'>
        <MoreHoriz className='more-btn' />
      </div>
    </header>
  );
}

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
  }, [searchWord]);

  return (
    <>
      <SearchHeader
        query={query}
        onQueryChange={setQuery}
        onKeyDown={handleKeyDown}
        onBack={() => navigate(-1)}
      />
      <Timeline
        posts={posts}
        showPosts={showPosts}
      />
    </>
  );
}
