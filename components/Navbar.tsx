import { Bell } from "lucide-react";
export default function Navbar() {
  return (
    <div className="flex items-center justify-between mb-10">
      
      <div>
        <h1 className="text-4xl font-bold">
          Welcome back, Nishika 👋
        </h1>

        <p className="text-gray-400 mt-1">
          Stay consistent today.
        </p>
      </div>

      <div className="flex items-center gap-4">
        
        <button className="bg-zinc-900 p-3 rounded-xl hover:bg-zinc-800 transition">
          <Bell size={20} />
        </button>

        <div className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center font-bold">
          N
        </div>

      </div>
    </div>
  );
}