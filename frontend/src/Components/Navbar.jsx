import { Link } from "react-router";
import Profile from '../assets/Images/Profile/profile.jpg';
function Navbar() {
  return (
    <>
      <nav>
        <div className="flex justify-around mt-3">
          <Link to="/"><p>Hackofy</p></Link>
          <div className="flex">
            <Link to="/Login" className="ml-10">Login</Link>
            <Link to="/Register" className="ml-10">Register</Link>
            <Link to="/profile" className="ml-10"><img src={Profile} alt="Profile Photo" className="w-10 h-10 rounded-4xl"/></Link>
          </div>
        </div>
      </nav>
    </>
  )
}

export default Navbar
