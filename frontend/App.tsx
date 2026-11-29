import MainContent from './MainContent';
import SidebarLeft from './SidebarLeft';
import SidebarRight from './SidebarRight';

export default function App() {
  return (
    <div className='layout'>
      <SidebarLeft />
      <MainContent />
      <SidebarRight />
    </div>
  );
}
