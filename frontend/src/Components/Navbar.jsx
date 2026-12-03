import { Link } from "react-router";
function Navbar() {
  return (
    <>
      <nav>
        <div className="flex justify-around m-3">
          <Link to="/"><p>Hackofy</p></Link>
          <div className="flex">
            <Link to="/Login" className="ml-10">Login</Link>
            <Link to="/Register" className="ml-10">Register</Link>
          </div>
        </div>
      </nav>
    </>
  )
}

export default Navbar
