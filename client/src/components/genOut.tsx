
import PlayForWorkIcon from '@mui/icons-material/PlayForWork';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { Link } from 'react-router-dom';

const demoImage = [
    "/gemini-icon.png",
    "/pcb2.jpg",
    "/pcb4.jpg",
    "/pcb5.jpg",
    "/pcb6.png",
    "/pcb7.jpeg",
]


export const GenOut = () => {

    let previousIndex = -1;
    const getRandomImage = () => {
    let newIndex;
    do {
        newIndex = Math.floor(Math.random() * demoImage.length);
    } while (newIndex === previousIndex);
    
    previousIndex = newIndex;
    return demoImage[newIndex];
    };
    const randomImage = getRandomImage();

        const handleDownloadGerber = () => {
        const link = document.createElement("a");
        link.href = "/files/pcb-gerber.zip"; // update path as needed
        link.download = "pcb-gerber.zip";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        };

    return (
          <div>
                
                    <div className="w-72 h-72 border-2 border-stone-300 rounded-xl bg-white p-4 relative flex flex-col justify-between">
                        {/* Image Section (80%) */}
                       <div className="flex-1 overflow-hidden">
                        <div className="w-full h-full bg-gray-200 rounded-md flex items-center justify-center">
                            <span className="w-full h-full flex items-center justify-center">
                            <img
                                src={randomImage}
                                alt="Gemini Icon"
                                className="object-contain max-w-full max-h-full"
                            />
                            </span>
                        </div>
                        </div>


                       <div className="flex justify-between bottom-1 right-2 pt-2">
                            <button
                                onClick={handleDownloadGerber}
                                className="bg-stone-500 hover:bg-stone-600 text-white p-2 rounded-full cursor-pointer"
                            >
                                <PlayForWorkIcon fontSize="medium" />
                            </button>

                            <Link to={'/store'}>
                                <div className="rounded-full bg-stone-500 p-2 text-white hover:bg-stone-400 cursor-pointer">
                                <ShoppingCartIcon fontSize="medium" />
                                </div>
                            </Link>
                            </div>


             </div>
          </div>
    )
}