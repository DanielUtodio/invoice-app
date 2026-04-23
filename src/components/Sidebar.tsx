export default function Sidebar() {
  return (
    <aside className="w-20 bg-[#1E2139] flex flex-col justify-between items-center py-6 rounded-r-2xl">
      
      {/* Top (Logo) */}
      <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center text-white font-bold">
        L
      </div>

      {/* Bottom (icons) */}
      <div className="flex flex-col items-center gap-6">
        
        {/* Theme toggle (placeholder) */}
        <button className="text-gray-400 hover:text-white transition">
          🌙
        </button>

        {/* Avatar */}
        <div className="w-10 h-10 rounded-full bg-gray-400" />
      </div>
    </aside>
  );
}