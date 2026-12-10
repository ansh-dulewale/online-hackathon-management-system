
import { Link, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext"
import ProfilePhoto from "../assets/Images/Profile/profile.jpg"

function Navbar() {

  const { user, logout } = useAuth();
  const navigate = useNavigate()

  const isLoggedIn = !!user

  const dashboardPath =
    user?.role === "ORGANIZER" ?
      "/organizer/dashboard"
      : "/participant/dashboard";

  const handleLogout = () => {
    logout()
    navigate("/", { replace: true })
  }

  return (
    <nav className="bg-base-100 shadow-md">
      <div className="navbar max-w-7xl mx-auto px-4">

        {/* Website Logo */}
        <div className="flex-1">
          <Link
            to={isLoggedIn ? dashboardPath : "/"}
            className="text-2xl font-bold text-primary"
          >
            Hackofy
          </Link>
        </div>

        {/* Navigation Links */}
        <div className="flex-none">
          <ul className="menu menu-horizontal items-center gap-2 px-1">

            {isLoggedIn ? (
              <>

                {/* Participant Navigation */}
                {user.role === "PARTICIPANT" && (
                  <li>
                    <Link to="/participant/hackathons">
                      Browse Hackathons
                    </Link>
                  </li>
                )}

                {/* Dashboard */}
                <li>
                  <Link to={dashboardPath}>
                    Dashboard
                  </Link>
                </li>

                {/* Profile */}
                <li>
                  <Link to="/profile" className="p-1">
                    <img
                      src={ProfilePhoto}
                      alt="Profile"
                      className="w-10 h-10 rounded-full object-cover"
                    />
                  </Link>
                </li>

                {/* Logout */}
                <li>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="btn btn-error btn-sm text-white"
                  >
                    Logout
                  </button>
                </li>

              </>
            ) : (
              <>

                {/* Login */}
                <li>
                  <Link to="/login">
                    Login
                  </Link>
                </li>

                {/* Register */}
                <li>
                  <Link
                    to="/register"
                    className="btn btn-primary btn-sm"
                  >
                    Register
                  </Link>
                </li>

              </>
            )}

          </ul>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
