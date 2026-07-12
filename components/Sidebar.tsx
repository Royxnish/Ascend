"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  CalendarDays,
  BriefcaseBusiness,
  User,
} from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();

const links = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Planner",
    href: "/planner",
    icon: CalendarDays,
  },
  {
    name: "Placements",
    href: "/placements",
    icon: BriefcaseBusiness,
  },
  {
    name: "Profile",
    href: "/profile",
    icon: User,
  },
];

  return (
    <div className="w-64 h-screen bg-zinc-900/70 backdrop-blur-xl border-r border-white/10 text-white p-6 fixed">
      <h1 className="text-3xl font-bold mb-10">
        Ascend
      </h1>

      <nav className="flex flex-col gap-3">
        {links.map((link) => {
          const isActive = pathname === link.href;
          const Icon = link.icon;

          return (
          <Link
            key={link.name}
            href={link.href}
            className={`p-3 rounded-xl transition-all ${
              isActive
                ? "bg-white text-black"
                : "hover:bg-zinc-800"
            }`}
          >
            <div className="flex items-center gap-3">
              <Icon size={20} />
              <span>{link.name}</span>
            </div>
          </Link>
          );
        })}
      </nav>
    </div>
  );
}