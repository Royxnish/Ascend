import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";

export default function DashboardPage() {
  return (
    <div className="flex bg-black min-h-screen text-white">
      <Sidebar />

      <main className="ml-64 p-10 w-full">
        <Navbar />

        {/* Top Stats */}
        <div className="grid grid-cols-3 gap-6 mb-10">
          <div className="bg-zinc-900 p-6 rounded-2xl">
            <h2 className="text-lg text-gray-400 mb-2">
              Attendance
            </h2>

            <p className="text-4xl font-bold">
              82%
            </p>
          </div>

          <div className="bg-zinc-900/80 backdrop-blur-md p-6 rounded-2xl hover:scale-[1.02] transition-all duration-300">
            <h2 className="text-lg text-gray-400 mb-2">
              Current Streak
            </h2>

            <p className="text-4xl font-bold">
              12 Days
            </p>
          </div>

          <div className="bg-zinc-900/80 backdrop-blur-md p-6 rounded-2xl hover:scale-[1.02] transition-all duration-300">
            <h2 className="text-lg text-gray-400 mb-2">
              Applications
            </h2>

            <p className="text-4xl font-bold">
              18
            </p>
          </div>
        </div>

        {/* Lower Section */}
        <div className="grid grid-cols-2 gap-6">
          
          {/* Tasks */}
          <div className="bg-zinc-900/80 backdrop-blur-md p-6 rounded-2xl hover:scale-[1.02] transition-all duration-300">
            <h2 className="text-2xl font-semibold mb-6">
              Today's Tasks
            </h2>

            <div className="space-y-4">
              <div className="bg-zinc-900/80 backdrop-blur-md p-6 rounded-2xl hover:scale-[1.02] transition-all duration-300">
                Complete DBMS Assignment
              </div>

              <div className="bg-zinc-900/80 backdrop-blur-md p-6 rounded-2xl hover:scale-[1.02] transition-all duration-300">
                Revise Control Systems
              </div>

              <div className="bg-zinc-900/80 backdrop-blur-md p-6 rounded-2xl hover:scale-[1.02] transition-all duration-300">
                Prepare for OA
              </div>
            </div>
          </div>

          {/* Placement Activity */}
          <div className="bg-zinc-900/80 backdrop-blur-md p-6 rounded-2xl hover:scale-[1.02] transition-all duration-300">
            <h2 className="text-2xl font-semibold mb-6">
              Placement Activity
            </h2>

            <div className="space-y-4">
              <div className="bg-zinc-900/80 backdrop-blur-md p-6 rounded-2xl hover:scale-[1.02] transition-all duration-300">
                <span>Google</span>
                <span className="text-green-400">
                  OA Completed
                </span>
              </div>

              <div className="bg-zinc-900/80 backdrop-blur-md p-6 rounded-2xl hover:scale-[1.02] transition-all duration-300">
                <span>Adobe</span>
                <span className="text-yellow-400">
                  Interview Scheduled
                </span>
              </div>

              <div className="bg-zinc-900/80 backdrop-blur-md p-6 rounded-2xl hover:scale-[1.02] transition-all duration-300">
                <span>Atlassian</span>
                <span className="text-blue-400">
                  Applied
                </span>
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}