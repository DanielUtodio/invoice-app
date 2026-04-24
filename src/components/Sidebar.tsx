import { useAppSelector, useAppDispatch } from "../features/theme/themeslice";
import { BsFillMoonFill } from "react-icons/bs";
import { IoSunnyOutline } from "react-icons/io5";
import { toggleTheme } from "../features/theme/themeslice";

export default function Sidebar() {
  const themeMode = useAppSelector((state) => state.theme.mode);
  const dispatch = useAppDispatch();

  return (
    // Change: fixed top-0, width full for mobile, height screen for desktop
    <aside className="w-full h-[72px] md:h-[80px] lg:w-[103px] lg:h-screen fixed top-0 left-0 z-[101] bg-[#1E2139] flex lg:flex-col justify-between items-center pr-6 lg:pr-0 lg:pb-6 lg:rounded-r-2xl transition-all">
      
      {/* Top (Logo) - Resize for mobile vs desktop */}
      <div className="w-[72px] h-[72px] md:w-[80px] md:h-[80px] lg:w-full lg:h-[103px] bg-purple-600 rounded-r-2xl flex items-center justify-center text-white font-bold relative overflow-hidden">
        <span className="relative z-10 text-2xl">L</span>
        {/* Figma Deco: The lighter purple curve at the bottom of the logo */}
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-[#9277FF] rounded-tl-2xl" />
      </div>

      {/* Bottom (icons) - Flex row for mobile, col for desktop */}
      <div className="flex lg:flex-col items-center h-full lg:h-auto">
        
        {/* Theme toggle - Added responsive border and padding */}
        <button 
          className="px-6 md:px-8 lg:px-0 lg:py-8 text-gray-400 hover:text-white transition text-xl border-r lg:border-r-0 lg:border-t border-[#494E6E] h-full lg:h-auto flex items-center"
          onClick={() => dispatch(toggleTheme())}
        >
          {themeMode === "light" ? <BsFillMoonFill /> : <IoSunnyOutline />}
        </button>

        {/* Avatar - Adjusted spacing for mobile */}
        <div className="pl-6 md:pl-8 lg:pl-0 lg:pt-6">
          <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold uppercase text-[10px] md:text-xs">
            me
          </div>
        </div>
      </div>
    </aside>
  );
}