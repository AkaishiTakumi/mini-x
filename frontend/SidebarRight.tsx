import { useState } from 'react';
import { useNavigate } from 'react-router';

export default function SidebarRight() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  return (
    <aside className='sidebar-right'>
      <form
        className='search-box'
        onSubmit={event => {
          event.preventDefault();
          navigate(`/search?q=${encodeURIComponent(query)}`);
        }}
      >
        <input
          type='search'
          aria-label='ポストを検索'
          placeholder='検索'
          value={query}
          onChange={event => setQuery(event.target.value)}
        />
      </form>

      <section className='trends'>
        <h2>いまどうしてる？</h2>
        <div className='trend'>
          <span className='trend-meta'>日本のトレンド</span>
          <span className='trend-name'>#ミニX</span>
          <span className='trend-meta'>1,234件のポスト</span>
        </div>
        <div className='trend'>
          <span className='trend-meta'>学校・トレンド</span>
          <span className='trend-name'>#高専</span>
          <span className='trend-meta'>567件のポスト</span>
        </div>
        <div className='trend'>
          <span className='trend-meta'>テクノロジー・トレンド</span>
          <span className='trend-name'>#JavaScript</span>
          <span className='trend-meta'>8,901件のポスト</span>
        </div>
        <div className='trend'>
          <span className='trend-meta'>テクノロジー・トレンド</span>
          <span className='trend-name'>#fetch</span>
          <span className='trend-meta'>89件のポスト</span>
        </div>
        <div className='trend-more'>さらに表示</div>
      </section>
    </aside>
  );
}
