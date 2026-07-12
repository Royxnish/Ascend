"use client";

import { useEffect, useState } from "react";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";

type Task = { id: number; title: string; completed: number };
type Application = { id: number; company: string; role: string; status: string };

const statusColors: Record<string, string> = {
  Applied: "text-blue-400",
  "OA Completed": "text-green-400",
  "Interview Scheduled": "text-yellow-400",
  Rejected: "text-red-400",
  Offer: "text-emerald-400",
};

export default function DashboardPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);

  useEffect(() => {
    fetch("/api/tasks").then((r) => r.json()).then(setTasks);
    fetch("/api/applications").then((r) => r.json()).then(setApplications);
  }, []);

  const toggleTask = async (id: number, completed: number) => {
    await fetch(`/api/tasks/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: completed ? 0 : 1 }),
    });
    const res = await fetch("/api/tasks");
    setTasks(await res.json());
  };

  const pendingTasks = tasks.filter((t) => !t.completed).slice(0, 3);

  return (
    <div className="flex bg-black min-h-screen text-white">
      <Sidebar />

      <main className="ml-64 p-10 w-full">
        <Navbar />

        {/* Top Stats */}
        <div className="grid grid-cols-3 gap-6 mb-10">
          <div className="bg-zinc-900 p-6 rounded-2xl">
            <h2 className="text-lg text-gray-400 mb-2">Attendance</h2>
            <p className="text-4xl font-bold">82%</p>
          </div>

          <div className="bg-zinc-900/80 backdrop-blur-md p-6 rounded-2xl hover:scale-[1.02] transition-all duration-300">
            <h2 className="text-lg text-gray-400 mb-2">Current Streak</h2>
            <p className="text-4xl font-bold">12 Days</p>
          </div>

          <div className="bg-zinc-900/80 backdrop-blur-md p-6 rounded-2xl hover:scale-[1.02] transition-all duration-300">
            <h2 className="text-lg text-gray-400 mb-2">Applications</h2>
            <p className="text-4xl font-bold">{applications.length}</p>
          </div>
        </div>

        {/* Lower Section */}
        <div className="grid grid-cols-2 gap-6">
          {/* Tasks */}
          <div className="bg-zinc-900/80 backdrop-blur-md p-6 rounded-2xl">
            <h2 className="text-2xl font-semibold mb-6">Today's Tasks</h2>
            <div className="space-y-4">
              {pendingTasks.length === 0 ? (
                <p className="text-gray-400">No pending tasks. Add some in Planner.</p>
              ) : (
                pendingTasks.map((t) => (
                  <label
                    key={t.id}
                    className="flex items-center gap-3 bg-zinc-900/80 p-6 rounded-2xl cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={!!t.completed}
                      onChange={() => toggleTask(t.id, t.completed)}
                    />
                    {t.title}
                  </label>
                ))
              )}
            </div>
          </div>

          {/* Placement Activity */}
          <div className="bg-zinc-900/80 backdrop-blur-md p-6 rounded-2xl">
            <h2 className="text-2xl font-semibold mb-6">Placement Activity</h2>
            <div className="space-y-4">
              {applications.length === 0 ? (
                <p className="text-gray-400">No applications yet.</p>
              ) : (
                applications.slice(0, 3).map((a) => (
                  <div
                    key={a.id}
                    className="flex items-center justify-between bg-zinc-900/80 p-6 rounded-2xl"
                  >
                    <span>{a.company}</span>
                    <span className={statusColors[a.status] || "text-gray-400"}>
                      {a.status}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}