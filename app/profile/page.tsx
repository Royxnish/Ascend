"use client";

import { useEffect, useState } from "react";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";

type Profile = {
  name: string;
  tagline: string;
  skills: string;
  goals: string;
};

export default function ProfilePage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState<Profile>({ name: "", tagline: "", skills: "", goals: "" });

  useEffect(() => {
    fetch("/api/profile")
      .then((r) => r.json())
      .then((data) => {
        setProfile(data);
        setForm(data);
      });
  }, []);

  const handleSave = async () => {
    await fetch("/api/profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setProfile(form);
    setEditing(false);
  };

  if (!profile) return null;

  const skillsList = profile.skills.split(",").map((s) => s.trim()).filter(Boolean);
  const goalsList = profile.goals.split(",").map((g) => g.trim()).filter(Boolean);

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
                {profile.name.charAt(0)}
              </div>

              {editing ? (
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="bg-zinc-800 text-center text-2xl font-bold p-2 rounded-xl w-full outline-none"
                />
              ) : (
                <h1 className="text-3xl font-bold">{profile.name}</h1>
              )}

              {editing ? (
                <input
                  value={form.tagline}
                  onChange={(e) => setForm({ ...form, tagline: e.target.value })}
                  className="bg-zinc-800 text-center mt-2 p-2 rounded-xl w-full outline-none text-gray-300"
                />
              ) : (
                <p className="text-gray-400 mt-2">{profile.tagline}</p>
              )}

              <div className="mt-6 w-full space-y-4">
                <div className="bg-zinc-800 p-4 rounded-xl">
                  <p className="text-gray-400 text-sm">Current Streak</p>
                  <h2 className="text-2xl font-bold mt-1">12 Days</h2>
                </div>
              </div>

              <button
                onClick={() => (editing ? handleSave() : setEditing(true))}
                className="mt-6 w-full bg-white text-black py-3 rounded-xl font-semibold hover:opacity-90 transition"
              >
                {editing ? "Save Changes" : "Edit Profile"}
              </button>
            </div>
          </div>

          {/* Right Section */}
          <div className="col-span-2 space-y-8">
            {/* Goals */}
            <div className="bg-zinc-900 rounded-2xl p-8">
              <h2 className="text-3xl font-bold mb-6">Career Goals</h2>
              {editing ? (
                <textarea
                  value={form.goals}
                  onChange={(e) => setForm({ ...form, goals: e.target.value })}
                  placeholder="Comma-separated goals"
                  className="w-full bg-zinc-800 p-4 rounded-xl outline-none min-h-[100px]"
                />
              ) : (
                <div className="space-y-4">
                  {goalsList.map((g, i) => (
                    <div key={i} className="bg-zinc-800 p-5 rounded-xl">
                      {g}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Skills */}
            <div className="bg-zinc-900 rounded-2xl p-8">
              <h2 className="text-3xl font-bold mb-6">Skills</h2>
              {editing ? (
                <input
                  value={form.skills}
                  onChange={(e) => setForm({ ...form, skills: e.target.value })}
                  placeholder="Comma-separated skills"
                  className="w-full bg-zinc-800 p-4 rounded-xl outline-none"
                />
              ) : (
                <div className="flex flex-wrap gap-4">
                  {skillsList.map((s, i) => (
                    <div key={i} className="bg-zinc-800 px-5 py-3 rounded-xl">
                      {s}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}