import { useNavigate } from "react-router-dom"
import { useState, useRef, useEffect} from "react";
import { toast } from 'react-toastify'


function EditProfile() {
    const [name, setName] = useState("Ansh Dulewale")
    const [email, setEmail] = useState("anshdulewale68@gmail.com")
    const [college, setCollege] = useState("S B Jain Institute of Technology")
    const [skills, setSkills] = useState([])
    const [newSkill, setNewSkills] = useState("")
    const [github, setGithub] = useState("")
    const [linkedIn, setLinkedIn] = useState("")
    const [error, setError] = useState({})
    const [selectedImage, setSelectedImage] = useState(null)
    const [preview, setPreview] = useState(null)

    const navigate = useNavigate()

    const fileInputRef = useRef(null)

    useEffect(() => {
        if(!selectedImage) return

        const imageURL = URL.createObjectURL(selectedImage)

        setPreview(imageURL)

        return () => {
            URL.revokeObjectURL(imageURL)
        }
    }, [selectedImage])

    useEffect(() => {
        const saveProfile = localStorage.getItem("userProfile")

        if (saveProfile) {
            const user = JSON.parse(saveProfile)
            setName(user.name)
            setEmail(user.email)
            setCollege(user.college)
            setGithub(user.github)
            setLinkedIn(user.linkedIn)
            setSkills((user.skills || "")
                .split(",")
                .map(e => e.trim())
                .filter(e => e !== ""))
        }
    }, [])

    const addSkills = () => {
        const skill = newSkill.trim()
        if (skill === "") return;
        if (skills.some(e => e.toLowerCase() === skill.toLowerCase())) {
            toast.error(`${skill} already exist`)
            return;
        }
        setSkills(e => [...e, skill])
        setNewSkills("")
    }

    const removeSkills = (removeSkill) => {
        setSkills(e => e.filter(e => e !== removeSkill))
    }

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
        if (!validateForm()) return

        const userProfile = {
            name: name,
            email,
            college: college,
            skills: skills.join(", "),
            github: github,
            linkedIn: linkedIn
        }

        localStorage.setItem(
            "userProfile",
            JSON.stringify(userProfile)
        );

        toast.success("Profile Updated Successfully")
        navigate("/profile")
    }

    const handleImageChange = (e) => {
        const file = e.target.files[0]
        if(!file) return;
        setSelectedImage(file)
    }

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-2xl mx-auto bg-white border border-gray-200 rounded-lg p-6">

                <h2 className="text-2xl font-semibold mb-6">
                    Edit Profile
                </h2>

                <form onSubmit={handleSubmit} noValidate className="space-y-5">

                    {/* Profile Picture */}
                    <div className="flex items-center gap-5">
                        <div className="w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center">
                            {preview ? (
                                <img src={preview} alt="Profile Preview" className="w-full h-full object-cover"/>
                            ) : (
                                <span>{name.charAt(0).toUpperCase()}</span>
                            )}
                        </div>

                        <div>
                            <p className="font-medium mb-2">Profile picture</p>

                            <button
                                type="button"
                                onClick={() => fileInputRef.current.click()}
                                className="border border-gray-300 rounded-md px-4 py-2 text-sm hover:bg-gray-100"
                            >
                                Change photo
                            </button>

                            <input type="file" 
                            ref={fileInputRef} 
                            onChange={handleImageChange}
                            accept="image/jpeg,image/png" 
                            className="hidden"/>

                            <p className="text-xs text-gray-500 mt-2">
                                JPG, PNG · Maximum 5 MB
                            </p>
                        </div>
                    </div>

                    {/* Full Name */}
                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Full name
                        </label>

                        <input
                            type="text"
                            value={name}
                            onChange={e => setName(e.target.value)}
                            className="w-full border border-gray-300 rounded-md p-2"
                        />
                        {error.name && (
                            <p>{error.name}</p>
                        )}
                    </div>

                    {/* Email Address */}
                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Email address
                        </label>

                        <input
                            type="email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            className="w-full border border-gray-300 rounded-md p-2 bg-gray-100 text-gray-500"
                        />
                        {error.email && (
                            <p>{error.email}</p>
                        )}
                    </div>

                    {/* College */}
                    <div>
                        <label className="block text-sm font-medium mb-1">
                            College
                        </label>

                        <input
                            type="text"
                            placeholder="Enter college name"
                            value={college}
                            onChange={e => setCollege(e.target.value)}
                            className="w-full border border-gray-300 rounded-md p-2"
                        />


                    </div>

                    {/* Skills */}
                    <div>
                        <label className="block text-sm font-medium mb-2">
                            Skills
                        </label>

                        <div className="flex gap-2 flex-wrap mb-3">
                            {skills.map(skill => (
                                <span
                                    key={skill}
                                    className="bg-gray-100 rounded-md px-3 py-1 text-sm flex items-center gap-2"
                                >
                                    {skill}
                                    <button type="button" onClick={() => removeSkills(skill)}>
                                        ×
                                    </button>
                                </span>
                            ))}
                        </div>

                        <div className="flex gap-2">
                            <input
                                type="text"
                                placeholder="Add skill"
                                value={newSkill}
                                onChange={e => setNewSkills(e.target.value)}
                                className="w-full border border-gray-300 rounded-md p-2"
                            />

                            <button
                                type="button"
                                onClick={addSkills}
                                className="bg-gray-800 text-white rounded-md px-4"
                            >
                                Add
                            </button>
                        </div>
                    </div>

                    {/* GitHub URL */}
                    <div>
                        <label className="block text-sm font-medium mb-1">
                            GitHub URL
                        </label>

                        <input
                            type="url"
                            placeholder="https://github.com/username"
                            value={github}
                            onChange={e => setGithub(e.target.value)}
                            className="w-full border border-gray-300 rounded-md p-2"
                        />
                        {error.github && (
                            <p>{error.github}</p>
                        )}
                    </div>

                    {/* LinkedIn URL */}
                    <div>
                        <label className="block text-sm font-medium mb-1">
                            LinkedIn URL
                        </label>

                        <input
                            type="url"
                            placeholder="https://linkedin.com/in/username"
                            value={linkedIn}
                            onChange={e => setLinkedIn(e.target.value)}
                            className="w-full border border-gray-300 rounded-md p-2"
                        />
                        {error.linkedIn && (
                            <p>{error.linkedIn}</p>
                        )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex justify-end gap-3 border-t border-gray-200 pt-5">

                        <button
                            type="button"
                            onClick={() =>  navigate("/profile")}
                            className="border border-gray-300 rounded-md px-5 py-2 hover:bg-gray-100"
                        >
                            Cancel
                        </button>
                            <button
                                type="button"
                                className="bg-blue-600 text-white rounded-md px-5 py-2 hover:bg-blue-700"
                            >
                                Save Changes
                            </button>
                    </div>

                </form>
            </div>
        </div>
    );
}

export default EditProfile;