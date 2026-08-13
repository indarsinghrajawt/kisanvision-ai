"use client";

import { usePathname, useRouter } from "next/navigation";

const menu = [
  ["🏠", "Dashboard", "/"],
  ["🌱", "Crop AI Scanner", "/scan-crop"],
  ["🤖", "AI Advisory", "/ai-advisory"],
  ["💬", "Farmer AI Chat", "/ai-chat"],
  ["🐄", "Livestock", "/livestock"],
  ["📋", "Farm Records", "/farm-records"],
  ["🔔", "Notifications", "/notifications"],
  ["🌦️", "Weather & Irrigation", "/weather"],
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <aside className="sidebar">

      <div className="brand">
        <div className="logo">🌱</div>

        <div>
          <b>KisanVision</b>
          <small>AI Farming</small>
        </div>
      </div>

      <nav>
        {menu.map(([icon, name, route]) => {
          const active =
            pathname === route ||
            (route !== "/" && pathname.startsWith(route));

          return (
            <button
              key={route}
              className={active ? "nav active" : "nav"}
              onClick={() => router.push(route)}
            >
              <span>{icon}</span>
              {name}
            </button>
          );
        })}
      </nav>

      <div className="farmer">
        <div className="avatar">RS</div>

        <div>
          <b>Ramesh Singh</b>
          <small>2.8 acre farm</small>
        </div>
      </div>

    </aside>
  );
}
