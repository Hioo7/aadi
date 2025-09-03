
// import { useRecoilValue } from "recoil";

// import { Card } from "../ui/oneCard";
// import { selectedCardItem } from "../lib/atom";
// import { cartdetails } from "../lib/store";


// export const GenInput = () => {

//     const selectedCard = useRecoilValue(selectedCardItem);
//     return (
//         <div>
//            <div className="max-h-screen h-full">
//               <div className="max-h-full h-auto pt-12">
//                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
//                           {selectedCard && 
//                           <Card icon={cartdetails.icon} title={cartdetails.title} showIcon={false} />
//                           }
//                            </div>
                     

//                       <div className="flex items-center gap-2 pt-2">
//                         <span className="flex space-x-1 pt-2">
//                             <span className="w-4 h-4 bg-black rounded-full  animate-bounce [animation-delay:-0.3s]"></span>
//                         </span>
//                         <h1 className="flex items-center text-lg font-medium text-gray-400">Generating...</h1>
//                         </div>

//                    </div>
            
//            </div>
//         </div>
//     )
// }