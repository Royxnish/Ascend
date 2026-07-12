"use client";

import { useEffect, useState } from "react";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";

type Task = {
  id: number;
  title: string;
  completed: number;
};

export default function PlannerPage() {
  const [subjects, setSubjects] = useState("");
  const [hours, setHours] = useState("");
  const [goal, setGoal] = useState("");

  const [schedule, setSchedule] = useState([
    { time: "8:00 AM - 10:00 AM", task: "DSA Practice" },
    { time: "11:00 AM - 1:00 PM", task: "DBMS Revision" },
    { time: "4:00 PM - 6:00 PM", task: "Mock OA Practice" },
  ]);
  const [loading, setLoading] = useState(false);

  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState("");

  const fetchTasks = async () => {
    const res = await fetch("/api/tasks");
    const data = await res.json();
    setTasks(data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleAddTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.trim()) return;

    await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTask }),
    });
    setNewTask("");
    fetchTasks();
  };

  const toggleTask = async (id: number, completed: number) => {
    await fetch(`/api/tasks/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: completed ? 0 : 1 }),
    });
    fetchTasks();
  };

  const deleteTask = async (id: number) => {
    await fetch(`/api/tasks/${id}`, { method: "DELETE" });
    fetchTasks();
  };

  const generateSchedule = () => {
    setLoading(true);

    setTimeout(() => {
      const subjectList = subjects
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      const totalHours = parseInt(hours) || 4;

      // Fallback if user left fields empty
      const finalSubjects =
        subjectList.length > 0 ? subjectList : ["DSA", "DBMS", "Mock Practice"];

      const slotHours = Math.max(1, Math.floor(totalHours / finalSubjects.length));
      let startHour = 8;

      const generated = finalSubjects.map((subject) => {
        const endHour = startHour + slotHours;
        const format = (h: number) => {
          const period = h >= 12 ? "PM" : "AM";
          const displayHour = h > 12 ? h - 12 : h;
          return `${displayHour}:00 ${period}`;
        };
        const time = `${format(startHour)} - ${format(endHour)}`;
        startHour = endHour + 1; // 1 hour break between sessions
        return { time, task: `${subject}${goal ? ` (${goal})` : ""}` };
      });

      setSchedule(generated);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="flex bg-black min-h-screen text-white">
      <Sidebar />

      <main className="ml-64 p-10 w-full">
        <Navbar />

        <div className="grid grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="bg-zinc-900 p-8 rounded-2xl">
            <h2 className="text-3xl font-bold mb-6">AI Study Planner</h2>

            <div className="space-y-5">
              <div>
                <label className="block mb-2 text-gray-400">Subjects</label>
                <input
                  type="text"
                  value={subjects}
                  onChange={(e) => setSubjects(e.target.value)}
                  placeholder="DBMS, DSA, OS..."
                  className="w-full bg-zinc-800/80 border border-white/10 p-4 rounded-xl outline-none focus:border-white/30 transition"
                />
              </div>

              <div>
                <label className="block mb-2 text-gray-400">Available Hours</label>
                <input
                  type="text"
                  value={hours}
                  onChange={(e) => setHours(e.target.value)}
                  placeholder="4"
                  className="w-full bg-zinc-800/80 border border-white/10 p-4 rounded-xl outline-none focus:border-white/30 transition"
                />
              </div>

              <div>
                <label className="block mb-2 text-gray-400">Goal</label>
                <input
                  type="text"
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  placeholder="Prepare for placements"
                  className="w-full bg-zinc-800 p-4 rounded-xl outline-none focus:border-white/30 transition"
                />
              </div>

              <button
                onClick={generateSchedule}
                disabled={loading}
                className="w-full bg-white text-black py-4 rounded-xl font-semibold hover:opacity-90 transition disabled:opacity-60"
              >
                {loading ? "Generating..." : "Generate Schedule"}
              </button>
            </div>

            {/* Real Task Manager */}
            <div className="mt-8 border-t border-white/10 pt-6">
              <h3 className="text-xl font-semibold mb-4">Task Manager</h3>

              <form onSubmit={handleAddTask} className="flex gap-3 mb-5">
                <input
                  type="text"
                  value={newTask}
                  onChange={(e) => setNewTask(e.target.value)}
                  placeholder="Add a task..."
                  className="flex-1 bg-zinc-800/80 border border-white/10 p-3 rounded-xl outline-none focus:border-white/30 transition"
                />
                <button
                  type="submit"
                  className="bg-white text-black px-5 rounded-xl font-semibold hover:opacity-90 transition"
                >
                  Add
                </button>
              </form>

              <div className="space-y-3">
                {tasks.length === 0 ? (
                  <p className="text-gray-500 text-sm">No tasks yet. Add one above.</p>
                ) : (
                  tasks.map((t) => (
                    <div
                      key={t.id}
                      className="flex items-center justify-between bg-zinc-800/80 p-4 rounded-xl"
                    >
                      <label className="flex items-center gap-3 cursor-pointer flex-1">
                        <input
                          type="checkbox"
                          checked={!!t.completed}
                          onChange={() => toggleTask(t.id, t.completed)}
                        />
                        <span className={t.completed ? "line-through text-gray-500" : ""}>
                          {t.title}
                        </span>
                      </label>
                      <button
                        onClick={() => deleteTask(t.id)}
                        className="text-red-400 hover:text-red-300 text-sm font-semibold"
                      >
                        Delete
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Output Section */}
          <div className="bg-zinc-900 p-8 rounded-2xl">
            <h2 className="text-3xl font-bold mb-6">Suggested Schedule</h2>
            <div className="space-y-4">
              {schedule.map((item, index) => (
                <div
                  key={index}
                  className="bg-zinc-800/80 border border-white/10 p-5 rounded-xl hover:border-white/20 transition"
                >
                  <p className="text-gray-400 text-sm mb-1">{item.time}</p>
                  <h3 className="text-xl font-semibold">{item.task}</h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}