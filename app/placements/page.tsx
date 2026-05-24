import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";

export default function PlacementsPage() {
  const companies = [
    {
      company: "Google",
      role: "SDE Intern",
      status: "OA Completed",
      color: "text-green-400",
    },
    {
      company: "Adobe",
      role: "Product Intern",
      status: "Interview Scheduled",
      color: "text-yellow-400",
    },
    {
      company: "Atlassian",
      role: "Frontend Intern",
      status: "Applied",
      color: "text-blue-400",
    },
    {
      company: "Microsoft",
      role: "PM Intern",
      status: "Rejected",
      color: "text-red-400",
    },
  ];

  return (
    <div className="flex bg-black min-h-screen text-white">
      <Sidebar />

      <main className="ml-64 p-10 w-full">
        <Navbar />

        <div className="bg-zinc-900 p-8 rounded-2xl">
          <div className="flex items-center justify-between mb-8">
            
            <div>
              <h1 className="text-4xl font-bold">
                Placement Tracker
              </h1>

              <p className="text-gray-400 mt-2">
                Track your internship applications
              </p>
            </div>

            <button className="bg-white text-black px-5 py-3 rounded-xl font-semibold hover:opacity-90 transition">
              + Add Application
            </button>
          </div>

          <div className="space-y-5">
            {companies.map((item, index) => (
              <div
                key={index}
                className="bg-zinc-800 p-6 rounded-2xl flex items-center justify-between"
              >
                <div>
                  <h2 className="text-2xl font-semibold">
                    {item.company}
                  </h2>

                  <p className="text-gray-400 mt-1">
                    {item.role}
                  </p>
                </div>

                <span className={`${item.color} font-semibold`}>
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}