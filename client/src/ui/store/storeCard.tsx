import { useState } from "react";
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';

interface StoreCardProps {
    title: string;
    price: string;
}

export const StoreCard = ({ title, price }: StoreCardProps) => {
    const [isFavorited, setIsFavorited] = useState(false);

    const handleFavoriteClick = () => {
        setIsFavorited(!isFavorited);
    };

    return (
        <div className="w-72 h-60 border-2 border-stone-300 rounded-xl bg-white p-4 relative flex flex-col justify-between">
            <div className="w-full h-60 rounded-xl p-4">
                <div className="flex justify-end">
                    <button onClick={handleFavoriteClick} className="cursor-pointer">
                        {isFavorited ? (
                            <FavoriteIcon fontSize="large" className="text-red-500" />
                        ) : (
                            <FavoriteBorderIcon fontSize="large" className="text-gray-400" />
                        )}
                    </button>
                </div>
                <div className="flex justify-center text-2xl pt-2">
                    <h1 className="flex font-serif px-4 py-1">{title}</h1>
                </div>
               
                <div className="flex justify-center text-2xl pt-8 ">
                 <button className="cursor-pointer hover:bg-gray-100"> 
                    <h1 className="flex border-2 border-gray-300 rounded font-sans px-4 py-1 ">{price}</h1>
                </button>
                </div>
            </div>
        </div>
    );
};
