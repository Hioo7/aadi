import sidebarIcon from '../../public/sidebaricon.png';
import { useRecoilState } from 'recoil';
import { sidebar } from '../lib/atom';

export const Header = () => {
  const [_isSidebarOpen, setIsSidebarOpen] = useRecoilState(sidebar);

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev); // ✅ toggle instead of always true
  };

  return (
    <div>
      <div className="fixed top-4 left-4 z-50">
        <button onClick={toggleSidebar} className="cursor-pointer">
          <img
            src={sidebarIcon}
            alt="Menu"
            className=" w-8 h-8 p-1 rounded"
          />
        </button>
      </div>
    </div>
  );
};
