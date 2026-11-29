import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import type { Post } from '../shared/types';
import Timeline from './Timeline';
import { API, ROOM } from './script';

export default function SearchMain() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const query = searchParams.get('q') ?? '';
  const [input, setInput] = useState(query);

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
        <form
          className='search-box'
          onSubmit={event => {
            event.preventDefault();
          }}
        >
          <input
            type='search'
            aria-label='ポストを検索'
            placeholder='検索'
            value={input}
            onChange={event => {
              setInput(event.target.value);
              setSearchParams({
                q: event.target.value,
              });
            }}
          />
        </form>
        {/* 三点リーダー(高度な検索) */}
        <MoreHorizIcon />
      </header>
    );
  }

  async function showPosts() {
    const response = await fetch(API + '/posts?room=' + ROOM);
    const data: Post[] = await response.json();
    const normalizedQuery = query.trim().toLocaleLowerCase();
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
    setInput(query);
    showPosts();
  }, [query]);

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
