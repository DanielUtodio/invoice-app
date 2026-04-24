// src/components/FilterDropdown.tsx
import { useState } from "react";

const statuses = ["Draft", "Pending", "Paid"];

export default function FilterDropdown() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 text-sm font-bold text-gray-900 dark:text-white group"
      >
        Filter <span className="hidden md:inline">by status</span>
        <span className={`w-2 h-2 border-b-2 border-r-2 border-purple-600 transform transition-transform duration-200 ${isOpen ? '-rotate-135 translate-y-1' : 'rotate-45 -translate-y-0.5'}`} />
      </button>

      {isOpen && (
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-40 bg-white dark:bg-[#252945] shadow-xl rounded-lg p-6 flex flex-col gap-4 z-50">
          {statuses.map((status) => (
            <label key={status} className="flex items-center gap-3 cursor-pointer group">
              <div className="relative flex items-center justify-center">
                <input 
                  type="checkbox" 
                  className="peer appearance-none w-4 h-4 bg-[#DFE3FA] dark:bg-[#1E2139] rounded-sm border border-transparent checked:bg-purple-600 transition-all cursor-pointer"
                />
                <span className="absolute hidden peer-checked:block text-white text-[10px]">L</span> {/* Replace 'L' with a small check SVG icon */}
              </div>
              <span className="text-sm font-bold text-gray-900 dark:text-white group-hover:text-purple-600 transition-colors">
                {status}
              </span>
            </label>
          ))}
        </div>
      )}
    </div>
  );
}