"use client";

import { useEffect, useState } from "react";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";

type Application = {
  id: number;
  company: string;
  role: string;
  status: string;
  created_at: string;
};

const statusColors: Record<string, string> = {
  Applied: "text-blue-400",
  "OA Completed": "text-green-400",
  "Interview Scheduled": "text-yellow-400",
  Rejected: "text-red-400",
  Offer: "text-emerald-400",
};

export default function PlacementsPage() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("Applied");

  const fetchApplications = async () => {
    setLoading(true);
    const res = await fetch("/api/applications");
    const data = await res.json();
    setApplications(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!company || !role) return;

    await fetch("/api/applications", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ company, role, status }),
    });

    setCompany("");
    setRole("");
    setStatus("Applied");
    setShowForm(false);
    fetchApplications();
  };

  const handleDelete = async (id: number) => {
    await fetch(`/api/applications/${id}`, { method: "DELETE" });
    fetchApplications();
  };

  const handleStatusChange = async (id: number, newStatus: string) => {
    await fetch(`/api/applications/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus }),
    });
    fetchApplications();
  };

  return (
    <div className="flex bg-black min-h-screen text-white">
      <Sidebar />

      <main className="ml-64 p-10 w-full">
        <Navbar />

        <div className="bg-zinc-900 p-8 rounded-2xl">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl font-bold">Placement Tracker</h1>
              <p className="text-gray-400 mt-2">
                Track your internship applications
              </p>
            </div>

            <button
              onClick={() => setShowForm(!showForm)}
              className="bg-white text-black px-5 py-3 rounded-xl font-semibold hover:opacity-90 transition"
            >
              + Add Application
            </button>
          </div>

          {showForm && (
            <form
              onSubmit={handleAdd}
              className="bg-zinc-800 p-6 rounded-2xl mb-6 flex flex-col gap-4"
            >
              <input
                type="text"
                placeholder="Company"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="bg-zinc-700 p-3 rounded-xl outline-none"
              />
              <input
                type="text"
                placeholder="Role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="bg-zinc-700 p-3 rounded-xl outline-none"
              />
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="bg-zinc-700 p-3 rounded-xl outline-none"
              >
                <option>Applied</option>
                <option>OA Completed</option>
                <option>Interview Scheduled</option>
                <option>Offer</option>
                <option>Rejected</option>
              </select>
              <button
                type="submit"
                className="bg-white text-black px-5 py-3 rounded-xl font-semibold hover:opacity-90 transition"
              >
                Save
              </button>
            </form>
          )}

          {loading ? (
            <p className="text-gray-400">Loading...</p>
          ) : applications.length === 0 ? (
            <p className="text-gray-400">No applications yet. Add one above.</p>
          ) : (
            <div className="space-y-5">
              {applications.map((item) => (
                <div
                  key={item.id}
                  className="bg-zinc-800 p-6 rounded-2xl flex items-center justify-between"
                >
                  <div>
                    <h2 className="text-2xl font-semibold">{item.company}</h2>
                    <p className="text-gray-400 mt-1">{item.role}</p>
                  </div>

                  <div className="flex items-center gap-4">
                    <select
                      value={item.status}
                      onChange={(e) =>
                        handleStatusChange(item.id, e.target.value)
                      }
                      className={`bg-zinc-900 rounded-lg p-2 font-semibold ${
                        statusColors[item.status] || "text-gray-400"
                      }`}
                    >
                      <option>Applied</option>
                      <option>OA Completed</option>
                      <option>Interview Scheduled</option>
                      <option>Offer</option>
                      <option>Rejected</option>
                    </select>

                    <button
                      onClick={() => handleDelete(item.id)}
                      className="text-red-400 hover:text-red-300 text-sm font-semibold"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}