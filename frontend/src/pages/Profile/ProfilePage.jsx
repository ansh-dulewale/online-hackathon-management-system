import Profile from '../../assets/Images/Profile/profile.jpg';
import { Link } from 'react-router-dom';
function ProfilePage() {
  return (
    <div className="max-w-4xl mx-auto my-10 p-8 bg-whiteshadow-md">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-10">

        <div className="flex flex-col items-center">
          <img
            src={Profile}
            alt="Profile Photo"
            className="w-48 h-48 object-cover border-2 border-gray-300 rounded-3xl shadow-sm"
          />
        </div>

        <div className="w-full flex-1">
          <form action="" method="post" className="space-y-4">

            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <label htmlFor="name" className="w-40 text-gray-700">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Enter your name"
                className="flex-1 shadow-sm border border-gray-300 rounded-md py-2 px-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <label htmlFor="email" className="w-40">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                className="flex-1 shadow-sm border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <label htmlFor="college" className="w-40 text-sm">
                Choose Your College
              </label>
              <select
                name="college"
                id="college"
                className="flex-1 shadow-sm border border-gray-300 rounded-md py-2 px-3 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="0">Select College</option>
                <option value="1">Sunbeam Institute of Information Technology</option>
                <option value="2">S B Jain Institute of Technology</option>
                <option value="3">Indian Institute of Technology Bombay</option>
              </select>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-start gap-2">
              <label htmlFor="skills" className="w-40 text-sm sm:pt-2">
                Skills
              </label>
              <textarea
                id="skills"
                name="skills"
                rows="3"
                placeholder="React, Tailwind CSS, Node.js..."
                className="flex-1 shadow-sm border border-gray-300 rounded-md py-2 px-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              ></textarea>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <label htmlFor="github" className="w-40 text-sm">
                GitHub
              </label>
              <input
                id="github"
                name="github"
                type="url"
                placeholder="https://github.com"
                className="flex-1 shadow-sm border border-gray-300 rounded-md py-2 px-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <label htmlFor="linkedin" className="w-40 text-sm">
                LinkedIn
              </label>
              <input
                id="linkedin"
                name="linkedin"
                type="url"
                placeholder="https://linkedin.com"
                className="flex-1 shadow-sm border border-gray-300 rounded-md py-2 px-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className='flex justify-around'>
            <div className="flex justify-end pt-4">
              <Link to="/edit-profile" className="bg-yellow-600 hover:bg-yellow-700 text-white font-medium py-2 px-6 shadow-smcursor-pointer">Edit Profile</Link>
            </div>
              <div className="flex justify-end pt-4">
              <Link to="/" className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 shadow-smcursor-pointer">Submit</Link>
            </div>
            </div>
          </form>
        </div>

      </div>
    </div>
  )
}

export default ProfilePage
