import { useEffect, useState } from "react";
import { SearchInput } from "../ui/serchInput";
import { Playground } from "./playground";
import { useRecoilValue } from "recoil";
import { isGeneratingState } from "../lib/atom";


export const MainPlayground = () => {
 
    const isGenerating = useRecoilValue(isGeneratingState);
  
     const [showPlayground, _setShowPlayground] = useState(false);
        const [_showGenOut, setShowGenOut] = useState(false);

  // Show GenOut after 5 seconds of showing GenInput
  useEffect(() => {
    if (!isGenerating && showPlayground) {
      const timer = setTimeout(() => {
        setShowGenOut(true);
      }, 5000); // 5 seconds

      return () => clearTimeout(timer);
    } else {
      setShowGenOut(false); // reset if state changes
    }
  }, [isGenerating, showPlayground]);

      

      
  return (
    <div className="flex flex-col h-full overflow-hidden ">
      {/* Scrollable chat area (80%) */}
      <div className="flex-1 overflow-y-auto px-6 py-4 scroll-hide">
             <div className="text-gray-800">
             <Playground />
             {/* <Abhi/> */}
        </div>
      </div>

      {/* Fixed input area (20%) */}
      {isGenerating && (
        <div className="px-6 py-4 bg-white border-t border-gray-200">
            <SearchInput />
        </div>
      )}
    </div>
  );
};
