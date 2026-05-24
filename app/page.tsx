import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen text-white flex items-center justify-center px-6">
      
      <div className="max-w-5xl text-center">
        
        <div className="inline-block mb-6 px-4 py-2 rounded-full bg-white/10 border border-white/10 backdrop-blur-md text-sm">
          AI-powered productivity platform for students
        </div>

        <h1 className="text-7xl font-bold leading-tight mb-6">
          Organize Your
          <span className="block text-gray-400">
            Academic Life
          </span>
        </h1>

        <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">
          Ascend helps students manage academics, placements,
          productivity, and consistency from one unified dashboard.
        </p>

        <div className="flex items-center justify-center gap-5">
          
          <Link
            href="/dashboard"
            className="bg-white text-black px-8 py-4 rounded-2xl font-semibold hover:scale-105 transition-all duration-300"
          >
            Launch Dashboard
          </Link>

          <button className="bg-zinc-900/70 border border-white/10 px-8 py-4 rounded-2xl hover:bg-zinc-800 transition">
            View Case Study
          </button>

        </div>

      </div>

    </main>
  );
}