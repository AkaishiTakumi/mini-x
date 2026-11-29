import MainContent from './MainContent';

export default function App() {
  function SidebarLeft() {
    return (
      <nav className='sidebar-left'>
        <div className='wordmark'>XYZABC</div>
        <a className='nav-item nav-home'>ホーム</a>
        <a className='nav-item nav-search'>話題を検索</a>
        <a className='nav-item nav-notifications'>通知</a>
        <a className='nav-item nav-messages'>メッセージ</a>
        <a className='nav-item nav-profile'>プロフィール</a>
        <button className='nav-post-btn'>ポストする</button>
        <div className='nav-account'>
          <img
            className='avatar'
            src='./images/icon.svg'
            alt=''
          />
          <span>あなた</span>
        </div>
      </nav>
    );
  }

  function SidebarRight() {
    return (
      <aside className='sidebar-right'>
        <div className='search-box'>検索</div>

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

  return (
    <div className='layout'>
      <SidebarLeft />
      <MainContent />
      <SidebarRight />
    </div>
  );
}
