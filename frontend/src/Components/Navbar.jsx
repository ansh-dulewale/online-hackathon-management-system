import { Link, NavLink, useMatch, useNavigate, useSearchParams } from "react-router";
import { useAuth } from "../context/AuthContext";
import { organizerNavigation } from "../routes/organizerNavigation";

const browseHackathons = { name: "Browse Hackathons", path: "/participant/hackathons" };
const participantDashboard = { name: "Dashboard", path: "/participant/dashboard" };

function renderNavLink({ name, path, end = false, sectionActive = false }) {
  return (
    <li key={path}>
      <NavLink to={path} end={end} className={({ isActive }) => isActive || sectionActive ? "active" : ""}>
        {name}
      </NavLink>
    </li>
  );
}

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const organizerEvent = useMatch("/organizer/hackathons/:id/*");
  const participantEvent = useMatch("/participant/hackathons/:id/*");
  const participantLeaderboard = useMatch("/participant/leaderboard/:id");
  const registrationConfirmation = useMatch("/participant/registration-confirmation");
  const [searchParams] = useSearchParams();

  const isOrganizer = user?.role === "ORGANIZER";
  const isParticipant = user?.role === "PARTICIPANT";
  const homePath = isOrganizer ? organizerNavigation[0].path : isParticipant ? participantDashboard.path : "/";
  const primaryLinks = isOrganizer
    ? organizerNavigation
    : [
        ...(isParticipant ? [participantDashboard] : []),
        { ...browseHackathons, sectionActive: Boolean(participantLeaderboard || registrationConfirmation) }
      ];

  const organizerEventId = organizerEvent?.params.id;
  const participantEventId = participantEvent?.params.id ?? participantLeaderboard?.params.id ??
    (registrationConfirmation ? searchParams.get("event") : null);
  let eventLinks = [];

  if (isOrganizer && /^\d+$/.test(organizerEventId ?? "")) {
    const eventPath = `/organizer/hackathons/${organizerEventId}`;
    eventLinks = [
      { name: "Event Details", path: eventPath, end: true },
      { name: "Submissions", path: `${eventPath}/submissions` },
      { name: "Results", path: `${eventPath}/results` }
    ];
  } else if (/^\d+$/.test(participantEventId ?? "")) {
    const eventPath = `/participant/hackathons/${participantEventId}`;
    eventLinks = [
      { name: "Event Details", path: eventPath, end: true },
      ...(isParticipant ? [{
        name: "Team",
        path: `${eventPath}/manage-team`,
        sectionActive: ["create-team", "join-team"].includes(participantEvent?.params["*"])
      }] : []),
      { name: "Leaderboard", path: `/participant/leaderboard/${participantEventId}` }
    ];
  }

  function handleLogout() {
    logout();
    navigate("/", { replace: true });
  }

  return (
    <header className="bg-base-100 shadow-md">
      <nav aria-label="Main navigation" className="navbar max-w-7xl mx-auto flex-wrap gap-x-4 gap-y-1 px-4">
        <Link to={homePath} className="mr-auto text-2xl font-bold text-primary">
          Hackofy
        </Link>

        <ul className="menu menu-horizontal flex-wrap items-center gap-1 px-0">
          {primaryLinks.map(renderNavLink)}
          {user ? (
            <>
              {renderNavLink({ name: "Profile", path: "/profile" })}
              <li>
                <button type="button" onClick={handleLogout} className="btn btn-error btn-sm text-white">
                  Logout
                </button>
              </li>
            </>
          ) : (
            <>
              {renderNavLink({ name: "Login", path: "/login" })}
              <li>
                <NavLink to="/register" className="btn btn-primary btn-sm">
                  Register
                </NavLink>
              </li>
            </>
          )}
        </ul>
      </nav>

      {eventLinks.length > 0 && (
        <nav aria-label="Hackathon navigation" className="border-t border-base-200">
          <ul className="menu menu-horizontal mx-auto max-w-7xl flex-wrap gap-1 px-4 py-1">
            {eventLinks.map(renderNavLink)}
          </ul>
        </nav>
      )}
    </header>
  );
}

export default Navbar;
