import { useRef } from "react";
import { GenerativeIcon } from "./generativeIcon";

export const SearchInput = () => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const autoResize = () => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = "auto"; // reset to shrink
      textarea.style.height = `${textarea.scrollHeight}px`; // adjust to scrollHeight
    }
  };

  return (
    <div className="w-full h-auto border-2 border-stone-300 rounded-xl bg-white p-4">
      <div className="flex">
        <textarea
          ref={textareaRef}
          onInput={autoResize}
          rows={1}
          className="w-full p-2 max-h-40 overflow-y-auto border-stone-300 font-sans font-medium text-base text-gray-800 rounded-xl resize-none focus:outline-none"
          placeholder="Give me something to work on..."
        />
      </div>
      <div className="pt-2">
        <GenerativeIcon />
      </div>
    </div>
  );
};
