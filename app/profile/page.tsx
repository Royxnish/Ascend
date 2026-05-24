import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";

export default function ProfilePage() {
  return (
    <div className="flex bg-black min-h-screen text-white">
      <Sidebar />

      <main className="ml-64 p-10 w-full">
        <Navbar />

        <div className="grid grid-cols-3 gap-8">
          
          {/* Left Profile Card */}
          <div className="bg-zinc-900 rounded-2xl p-8">
            
            <div className="flex flex-col items-center text-center">
              
              <div className="w-28 h-28 rounded-full bg-white text-black flex items-center justify-center text-4xl font-bold mb-5">
                N
              </div>

              <h1 className="text-3xl font-bold">
                Nishika Roy
              </h1>

              <p className="text-gray-400 mt-2">
                PM Intern Aspirant
              </p>

              <div className="mt-6 w-full space-y-4">
                
                <div className="bg-zinc-800 p-4 rounded-xl">
                  <p className="text-gray-400 text-sm">
                    Current Streak
                  </p>

                  <h2 className="text-2xl font-bold mt-1">
                    12 Days
                  </h2>
                </div>

                <div className="bg-zinc-800 p-4 rounded-xl">
                  <p className="text-gray-400 text-sm">
                    Applications
                  </p>

                  <h2 className="text-2xl font-bold mt-1">
                    18
                  </h2>
                </div>

              </div>
            </div>
          </div>

          {/* Right Section */}
          <div className="col-span-2 space-y-8">
            
            {/* Goals */}
            <div className="bg-zinc-900 rounded-2xl p-8">
              <h2 className="text-3xl font-bold mb-6">
                Career Goals
              </h2>

              <div className="space-y-4">
                
                <div className="bg-zinc-800 p-5 rounded-xl">
                  Crack Product Management Internship
                </div>

                <div className="bg-zinc-800 p-5 rounded-xl">
                  Improve DSA Consistency
                </div>

                <div className="bg-zinc-800 p-5 rounded-xl">
                  Build Strong Resume Projects
                </div>

              </div>
            </div>

            {/* Skills */}
            <div className="bg-zinc-900 rounded-2xl p-8">
              <h2 className="text-3xl font-bold mb-6">
                Skills
              </h2>

              <div className="flex flex-wrap gap-4">
                
                <div className="bg-zinc-800 px-5 py-3 rounded-xl">
                  Product Thinking
                </div>

                <div className="bg-zinc-800 px-5 py-3 rounded-xl">
                  React
                </div>

                <div className="bg-zinc-800 px-5 py-3 rounded-xl">
                  UI/UX
                </div>

                <div className="bg-zinc-800 px-5 py-3 rounded-xl">
                  SQL
                </div>

                <div className="bg-zinc-800 px-5 py-3 rounded-xl">
                  Communication
                </div>

              </div>
            </div>

          </div>

        </div>
      </main>
    </div>
  );
}