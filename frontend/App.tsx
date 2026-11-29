import { Outlet } from 'react-router';
import SidebarLeft from './SidebarLeft';
import SidebarRight from './SidebarRight';

export default function App() {
  return (
    <div className='layout'>
      <SidebarLeft />
      <Outlet />
      <SidebarRight />
    </div>
  );
}
