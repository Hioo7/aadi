import AttachFileIcon from '@mui/icons-material/AttachFile';

import ForwardIcon from '@mui/icons-material/Forward';

import { isGeneratingState } from '../lib/atom';
import { useRecoilState } from 'recoil';

export const GenerativeIcon = () => {
  const [_generated, setGenerated] = useRecoilState(isGeneratingState);

  const genCont = () => {
    console.log("Generating...");
    setGenerated(true);
  };

  return (
    <div className="group">
      <div className="pt-4 transition-opacity duration-300">
        <div className="flex justify-between items-center">
          {/* Attach File Icon */}
          <div className="rounded-full bg-stone-500 p-2 text-white cursor-pointer hover:bg-stone-400">
            <AttachFileIcon fontSize="medium" />
          </div>

          {/* Right Side Icons */}
          <div className="flex gap-4">
            {/* Shopping Cart Icon */}
          

            {/* Forward Igcon — only shows if not generated */}
           
              <button
                onClick={genCont}
                className="rounded-full bg-stone-500 p-2 text-white hover:bg-stone-400 transform rotate-270 cursor-pointer"
              >
                <ForwardIcon fontSize="medium" />
              </button>
         
          </div>
        </div>
      </div>
    </div>
  );
};
