import { StoreCard } from "../ui/store/storeCard";
import { storeCard } from "../lib/store";
import SearchIcon from "@mui/icons-material/Search";
import { useRecoilValue } from "recoil";
import { sidebar } from "../lib/atom";

export const StoreRoom = () => {
  const isSidebarOpen = useRecoilValue(sidebar);

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      {/* <aside
             className={`
               fixed top-0 left-0 h-full z-30 bg-stone-200 text-black p-4
               w-64 transform transition-transform duration-300 ease-in-out
               ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
             `}
           >
             <Sidebar />
           </aside> */}

      {/* Main Content */}
      <div
        className={`
          flex-1 flex flex-col h-full overflow-auto transition-all duration-300 ease-in-out
          ${isSidebarOpen ? "md:ml-0" : "ml-0"}
        `}
      >
        {/* Title */}
        <div className="p-4 flex justify-center">
          <h1 className="text-3xl md:text-4xl font-semibold py-2 font-serif">
            Select a vendor
          </h1>
        </div>

        {/* Search Bar */}
        <div className="px-4 pb-4 flex justify-center">
          <div className="flex items-center border border-gray-300 rounded-full overflow-hidden w-full max-w-xl h-12 p-2 bg-white">
            <input
              type="text"
              placeholder="Search"
              className="flex-grow px-4 text-base md:text-lg text-gray-800 bg-white focus:outline-none"
            />
            <button className="p-2 hover:bg-gray-200">
              <SearchIcon fontSize="medium" />
            </button>
          </div>
        </div>

        {/* Store Cards */}   

        <div className="flex justify-center items-center overflow-y-auto px-4 pb-6 ">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-200 md:pt-80">
            {storeCard.map((item, index) => (
              <div key={index} className="pb-4">
                <StoreCard title={item.title} price={item.price} />
              </div>
            ))}
          </div>
        </div>


      </div>
    </div>
  );
};
