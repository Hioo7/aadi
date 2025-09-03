import Sidebar from "./sidebar";
import { useRecoilValue, useSetRecoilState } from "recoil";
import { isCardPage, sidebar } from "../lib/atom";
import { MainPlayground } from "./mainPlayground";
import { StoreRoom } from "./storeRoom";
import { useEffect } from "react";

export default function Landing() {
  const isSidebarOpen = useRecoilValue(sidebar);
  const isCard = useRecoilValue(isCardPage);

  const setSidebarOpen = useSetRecoilState(sidebar);

  useEffect(() => {
    if (window.innerWidth >= 768) {
      setSidebarOpen(true); // Open on desktop
    } else {
      setSidebarOpen(false); // Closed on mobile
    }
  }, []);
  
  return (
    <div className="flex h-screen overflow-hidden relative">
      
      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 h-full z-30 bg-stone-200 text-black p-4
          w-64 transform transition-transform duration-300 ease-in-out
          ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
          w-3/5 sm:w-2/5 md:w-1/5
        `}
      >
        <Sidebar />
      </aside>

      {/* Main Content Area */}
      <div
        className={`
          flex-1 flex flex-col h-full overflow-auto transition-all duration-300 ease-in-out
          ${isSidebarOpen ? "md:ml-64" : "ml-0"}
        `}
      >
        {isCard ? <StoreRoom /> : <MainPlayground />}
      </div>
    </div>
  );
}
