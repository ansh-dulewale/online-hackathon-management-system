
import { NavLink } from "react-router";
import { organizerNavigation } from "../../routes/organizerNavigation";

function OrganizerSidebar() {
  return (
    <aside className="w-full md:w-64 bg-base-100 rounded-xl shadow-md p-5">

      <h2 className="text-xl font-bold mb-6">
        Organizer Panel
      </h2>

      <ul className="menu gap-2 p-0">
        {organizerNavigation.map((item) => (
          <li key={item.path}>
            <NavLink
              to={item.path}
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
