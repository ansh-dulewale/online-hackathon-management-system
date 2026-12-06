
import { Link, useLocation } from "react-router";
import ProfilePhoto from "../assets/Images/Profile/profile.jpg"

function Navbar() {
  const location = useLocation();

  // Temporary frontend login state
  // Replace this with actual authentication state later
  const isLoggedIn = location.pathname.startsWith("/participant");

  return (
    <nav className="bg-base-100 shadow-md">
      <div className="navbar max-w-7xl mx-auto px-4">

        {/* Website Logo */}
        <div className="flex-1">
          <Link
            to={isLoggedIn ? "/participant/dashboard" : "/"}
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
                <li>
                  <Link to="/participant/hackathons">
                    Browse Hackathons
                  </Link>
                </li>

                <li>
                  <Link to="/participant/dashboard">
                    Dashboard
                  </Link>
                </li>

                <li>
                  <Link
                    to="/"
                    className="btn btn-error btn-sm text-white"
                  >
                    Logout
                  </Link>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link to="/login">
                    Login
                  </Link>
                </li>

                <li>
                  <Link
                    to="/register"
                    className="btn btn-primary btn-sm"
                  >
                    Register
                  </Link>
                </li>
                <li>
                  <Link to="/profile" className="w-25 h-25 rounded-4xl"><img src={ProfilePhoto} alt="ProfileNavbar"/></Link>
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
