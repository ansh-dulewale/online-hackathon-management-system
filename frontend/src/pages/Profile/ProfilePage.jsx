import { useState, useEffect } from 'react';
import Profile from '../../assets/Images/Profile/profile.jpg';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';


function ProfilePage() {
  const [name, setName] = useState("Ansh Dulewale")
  const [email, setEmail] = useState("anshdulewale68@gmail.com")
  const [college, setCollege] = useState("S B Jain Institute of Technology")
  const [skills, setSkills] = useState("Java, C#")
  const [github, setGithub] = useState("")
  const [linkedIn, setLinkedIn] = useState("")
  const [error, setError] = useState({});

  useEffect(() => {
    const saveProfile = localStorage.getItem("userProfile")
    if (saveProfile) {
      setName(name)
      setEmail(email)
      setCollege(college)
      setSkills(skills)
      setGithub(github)
      setLinkedIn(linkedIn)
    }
  }, [])

  const validateForm = () => {
    const error = {};

    if (name.length == 0)
      error.name = "Name is required"
    else if (name.length > 100)
      error.name = "Name length cannot exceed 100 characters"

    if (email.length == 0)
      error.email = "Email is required"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      error.email = "Enter valid Email Address"

    if (github.trim() !== "" &&
      !/^https:\/\/(www\.)?github\.com\/[^\s/]+\/?$/.test(github))
      error.github = "Enter Valid Github Profile link"

    if (linkedIn.trim() !== "" &&
      !/^https:\/\/(www\.)?linkedin\.com\/in\/[^\s/]+\/?$/.test(linkedIn))
      error.linkedIn = "Enter Valid LinkedIn Profile Link"

    setError(error)
    return Object.keys(error).length == 0
  };

  const handleSubmit = (param) => {
    param.preventDefault()
    if (!validateForm(param)) return

    const userProfile = {
      name: name,
      email: email,
      college: college,
      skills: skills,
      github: github,
      linkedIn: linkedIn
    }

    localStorage.setItem(
      "userProfile",
      JSON.stringify(userProfile)
    );

    console.log(userProfile)

    toast.success("Profile Create Successfully")
  }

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
          <form onSubmit={handleSubmit} noValidate method="post" className="space-y-4">

            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <label htmlFor="name" className="w-40 text-gray-700">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Enter your name"
                className="flex-1 shadow-sm border border-gray-300 rounded-md py-2 px-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {error.name && (
                <p>{error.name}</p>
              )}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <label htmlFor="email" className="w-40">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="flex-1 shadow-sm border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {error.email && (
                <p>{error.email}</p>
              )}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <label htmlFor="college" className="w-40 text-sm">
                Choose Your College
              </label>
              <select
                name="college"
                id="college"
                value={college}
                onChange={e => setCollege(e.target.value)}
                className="flex-1 shadow-sm border border-gray-300 rounded-md py-2 px-3 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select College</option>
                <option value="Sunbeam Institute of Information Technology">Sunbeam Institute of Information Technology</option>
                <option value="S B Jain Institute of Technology">S B Jain Institute of Technology</option>
                <option value="Indian Institute of Technology Bombay">Indian Institute of Technology Bombay</option>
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
                value={skills}
                onChange={e => setSkills(e.target.value)}
                placeholder="React, Tailwind CSS, Node.js..."
                className="flex-1 shadow-sm border border-gray-300 rounded-md py-2 px-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              ></textarea>
              {error.skills && (
                <p>{error.skills}</p>
              )}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <label htmlFor="github" className="w-40 text-sm">
                GitHub
              </label>
              <input
                id="github"
                name="github"
                type="url"
                value={github}
                onChange={e => setGithub(e.target.value)}
                placeholder="https://github.com"
                className="flex-1 shadow-sm border border-gray-300 rounded-md py-2 px-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {error.github && (
                <p>{error.github}</p>
              )}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <label htmlFor="linkedin" className="w-40 text-sm">
                LinkedIn
              </label>
              <input
                id="linkedin"
                name="linkedin"
                type="url"
                value={linkedIn}
                onChange={e => setLinkedIn(e.target.value)}
                placeholder="https://linkedin.com"
                className="flex-1 shadow-sm border border-gray-300 rounded-md py-2 px-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {error.linkedIn && (
                <p>{error.linkedIn}</p>
              )}
            </div>

            <div className='flex justify-around'>
              <div className="flex justify-end pt-4">
                <Link to="/edit-profile" className="bg-yellow-600 hover:bg-yellow-700 text-white font-medium py-2 px-6 shadow-smcursor-pointer">Edit Profile</Link>
              </div>
              <div className="flex justify-end pt-4">
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 shadow-smcursor-pointer">
                  Submit
                </button>
              </div>
            </div>
          </form>
        </div>

      </div>
    </div>
  )
}

export default ProfilePage
