import icon from './images/icon.svg';

export default function SidebarLeft() {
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
          src={icon}
          alt=''
        />
        <span>あなた</span>
      </div>
    </nav>
  );
}
