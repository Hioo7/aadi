import { suggestions } from "../lib/store";
import { useState } from "react";

export const SuggestionTag = () => {
  const [hoverOnButton, setHoverOnButton] = useState<number | null>(null);

  return (
    <div className="flex flex-wrap md:flex-nowrap gap-4 md:gap-8 items-center text-md overflow-x-auto md:overflow-visible px-2">
      {suggestions.map((sugest, index) => (
        <div
          key={index}
          onMouseEnter={() => setHoverOnButton(index)}
          onMouseLeave={() => setHoverOnButton(null)}
          className={`whitespace-nowrap flex justify-center px-4 py-1 rounded-full text-black cursor-pointer duration-200
            ${
              hoverOnButton === index
                ? "bg-black text-white"
                : "bg-stone-200 hover:bg-black hover:text-white"
            }`}
        >
          {sugest.suggest}
        </div>
      ))}
    </div>
  );
};
