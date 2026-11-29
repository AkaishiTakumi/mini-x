import { Outlet } from 'react-router';
import SidebarLeft from './SidebarLeft';
import SidebarRight from './SidebarRight';

export default function App() {
  return (
    <div className='layout'>
      <SidebarLeft />
      <main className='main-contents'>
        <Outlet />
      </main>
      <SidebarRight />
    </div>
  );
}
