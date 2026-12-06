
import React from "react";
import { NavLink } from "react-router";

function OrganizerSidebar() {
  const menuItems = [
    { name: "Dashboard", path: "/organizer/dashboard" },
    { name: "My Hackathons", path: "/organizer/hackathons" },
    { name: "Problem Statements", path: "/organizer/problems" },
  ];

  return (
    <aside className="w-full md:w-64 bg-base-100 rounded-xl shadow-md p-5">

      <h2 className="text-xl font-bold mb-6">
        Organizer Panel
      </h2>

      <ul className="menu gap-2 p-0">
        {menuItems.map((item) => (
          <li key={item.path}>
            <NavLink
              to={item.path}
              end
              className={({ isActive }) =>
                isActive
                  ? "active font-semibold"
                  : ""
              }
            >
              {item.name}
            </NavLink>
          </li>
        ))}
      </ul>

    </aside>
  );
}

export default OrganizerSidebar;
