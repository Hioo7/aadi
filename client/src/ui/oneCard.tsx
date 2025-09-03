// // src/ui/store/oneCard.tsx
// import { GenerativeIcon } from './generativeIcon';
// import { useRecoilState } from 'recoil';
// import { cardAnswersState, activeCardState } from '../lib/atom';

// type CardProps = {
//   icon: React.ReactNode;
//   title: string;
//   showIcon?: boolean;
//   id: number;
//   isActive: boolean;
//   generatedQuestion?: string;
// };

// export const Card = ({ icon, title, showIcon = true, id, isActive, generatedQuestion }: CardProps) => {
//   const [cardAnswers, setCardAnswers] = useRecoilState(cardAnswersState);
//   const [setActiveCard] = useRecoilState(activeCardState);

//   const handleAnswerChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
//     const newAnswer = e.target.value;
//     const updatedAnswers = [...cardAnswers];
//     const existingAnswerIndex = updatedAnswers.findIndex(answer => answer.cardId === id);

//     if (existingAnswerIndex >= 0) {
//       updatedAnswers[existingAnswerIndex] = { ...updatedAnswers[existingAnswerIndex], answer: newAnswer };
//     } else {
//       updatedAnswers.push({ cardId: id, answer: newAnswer });
//     }

//     setCardAnswers(updatedAnswers);
//   };

//   const currentAnswer = cardAnswers.find(answer => answer.cardId === id)?.answer || '';

//   return (
//     <div className={`items-center ${isActive ? '' : 'opacity-50'}`}>
//       <div 
//         className={`w-full max-w-sm group p-4 border ${isActive ? 'border-stone-500' : 'border-stone-300'} rounded-2xl bg-white hover:shadow-xl transition-all duration-300`}
//         onClick={() => setActiveCard(id)}
//       >
//         {/* Header: Icon + Title */}
//         <div className="flex items-center gap-4">
//           {showIcon && (
//             <div className="flex justify-center items-center bg-black text-white rounded-full shadow-md p-1">
//               {icon}
//             </div>
//           )}
//           <h2 className="text-xl font-semibold font-serif text-gray-800 break-words line-clamp-2 max-w-full">
//             {generatedQuestion || title}
//           </h2>
//         </div>

//         {/* Textarea */}
//         <div className="pt-4">
//           <textarea
//             className="w-full h-32 p-3 border border-stone-300 font-sans font-medium text-base text-gray-800 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-stone-400"
//             placeholder="Let's start typing..."
//             value={currentAnswer}
//             onChange={handleAnswerChange}
//             disabled={!isActive}
//           />
//         </div>
//       </div>

      
//       {/* Generative Icon */}
//       {showIcon && isActive && (
//         <div className="pt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
//           <GenerativeIcon />
//         </div>
//       )}
//     </div>
//   );
// };