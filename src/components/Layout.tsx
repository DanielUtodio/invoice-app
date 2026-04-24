import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import { useAppSelector } from "../features/theme/themeslice" // Keep your existing hooks

export default function Layout() {
  const mode = useAppSelector((state) => state.theme.mode);

  useEffect(() => {
    const root = window.document.documentElement;
    if (mode === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [mode]);

  return (
    // Change: flex-col for mobile, flex-row for desktop (lg)
    <div className="min-h-screen bg-[#F8F8FB] dark:bg-[#141625] flex flex-col lg:flex-row transition-colors duration-300">
      
      <Sidebar />

      {/* Change: pt-[72px] for mobile header space
         lg:pt-0 and lg:ml-[103px] to reset for the side sidebar 
      */}
      <main className="flex-1 pt-[72px] md:pt-[80px] lg:pt-0 lg:ml-[103px] transition-all">
        <div className="max-w-[730px] mx-auto px-6 py-8 md:py-14 lg:py-16">
          <Outlet />
        </div>
      </main>
    </div>
  );
}