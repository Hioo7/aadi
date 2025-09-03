import { useState } from 'react';
import SearchIcon from '@mui/icons-material/Search';
import getImg from '../../public/gemini-icon.png';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { useRecoilState } from 'recoil';
import { isCardPage } from '../lib/atom';

export default function Sidebar() {
  const [tasks, setTasks] = useState<string[]>([]);
  
  const [_isCart, setIsCart] = useRecoilState(isCardPage);


  const handleCart = () => {
    setIsCart(true);
  };

  const handleMainGround = () => {
    setIsCart(false);
  };

  const handleNewTask = () => {
    const newTaskTitle = `Task ${tasks.length + 1}`;
    setTasks(prev => [newTaskTitle, ...prev]);
  };

  return (
    <div className='h-screen text-black flex flex-col'>
      <div className="flex justify-between py-3">
        <div className='rounded-full flex justify-center bg-stone-200 items-center'></div>
        <div>
          <SearchIcon fontSize="large" />
        </div>
      </div>

      <div className="bg-white rounded-xl my-2">
        <div
          onClick={handleNewTask}
          className="flex justify-center p-2 rounded-xl cursor-pointer hover:bg-gray-100 transition"
        >
          + New task
        </div>
      </div>

      {tasks.length > 0 ? (
        <div className="mt-2 space-y-2 overflow-y-auto max-h-fit pr-2 bottom-0">
          {tasks.map((task, idx) => (
            <div
              key={idx}
              className="rounded-lg px-3 py-2 text-sm font-medium text-gray-800 hover:bg-gray-100 cursor-pointer transition"
            >
              {task}
            </div>
          ))}
        </div>
      ) : (
           <div className="flex justify-center items-center text-sm text-gray-600 mt-4">
        Create a new task to get started
      </div>
      )}

     

      {/* Footer Section */}
      <div className="mt-auto  pb-6">
        <div className="flex items-center justify-between w-full">
          <button onClick={handleMainGround} className='cursor-pointer'>
            <div className="flex justify-center items-center p-2 bg-white text-black rounded-full w-8 h-8 text-2xl font-bold">
              A
            </div>
          </button>

          <div className="flex items-center ml-2 px-3 gap-2 rounded-full bg-gray-300 text-black">
            <img src={getImg} alt="Gemini" className="w-8 h-8 rounded-full" />
            <span className="text-2xl font-bold">3</span>
          </div>

          <button onClick={handleCart} className='cursor-pointer'>
           <div className="bg-white flex justify-center rounded-full p-2">
              <ShoppingCartIcon fontSize="medium" />
            </div>
          </button>
          
        </div>
      </div>
    </div>
  );
}
