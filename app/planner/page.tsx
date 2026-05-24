"use client";

import { useState } from "react";

import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";

export default function PlannerPage() {
    const [schedule, setSchedule] = useState([
  {
    time: "8:00 AM - 10:00 AM",
    task: "DSA Practice",
  },
  {
    time: "11:00 AM - 1:00 PM",
    task: "DBMS Revision",
  },
  {
    time: "4:00 PM - 6:00 PM",
    task: "Mock OA Practice",
  },
]);
const [loading, setLoading] = useState(false);
  return (
    <div className="flex bg-black min-h-screen text-white">
      <Sidebar />

      <main className="ml-64 p-10 w-full">
        <Navbar />

        <div className="grid grid-cols-2 gap-8">
          
          {/* Input Section */}
          <div className="bg-zinc-900 p-8 rounded-2xl">
            <h2 className="text-3xl font-bold mb-6">
              AI Study Planner
            </h2>

            <div className="space-y-5">
              
              <div>
                <label className="block mb-2 text-gray-400">
                  Subjects
                </label>

                <input
                  type="text"
                  placeholder="DBMS, DSA, OS..."
                  className="w-full bg-zinc-800/80 border border-white/10 p-4 rounded-xl outline-none"
                />
              </div>

              <div>
                <label className="block mb-2 text-gray-400">
                  Available Hours
                </label>

                <input
                  type="text"
                  placeholder="4 hours"
                  className="w-full bg-zinc-800/80 border border-white/10 p-4 rounded-xl outline-none"
                />
              </div>

              <div>
                <label className="block mb-2 text-gray-400">
                  Goal
                </label>

                <input
                  type="text"
                  placeholder="Prepare for placements"
                  className="w-full bg-zinc-800 p-4 rounded-xl outline-none"
                />
              </div>

                <button
                onClick={() => {
                    setLoading(true);

                    setTimeout(() => {
                    setSchedule([
                        {
                        time: "7:00 AM - 9:00 AM",
                        task: "Operating Systems Revision",
                        },
                        {
                        time: "10:00 AM - 12:00 PM",
                        task: "Aptitude Practice",
                        },
                        {
                        time: "3:00 PM - 5:00 PM",
                        task: "Mock Interview Prep",
                        },
                    ]);

                    setLoading(false);
                    }, 2000);
                }}
                className="w-full bg-white text-black py-4 rounded-xl font-semibold hover:opacity-90 transition"
                >
                {loading ? "Generating..." : "Generate Schedule"}
                </button>
            </div>
          </div>

          {/* Output Section */}
          <div className="bg-zinc-900 p-8 rounded-2xl">
            <h2 className="text-3xl font-bold mb-6">
              Suggested Schedule
            </h2>

<div className="space-y-4">
  {schedule.map((item, index) => (
    <div
      key={index}
      className="bg-zinc-800/80 border border-white/10 p-5 rounded-xl"
    >
      <p className="text-gray-400 text-sm mb-1">
        {item.time}
      </p>

      <h3 className="text-xl font-semibold">
        {item.task}
      </h3>
    </div>
  ))}
</div>
          </div>

        </div>
      </main>
    </div>
  );
}
