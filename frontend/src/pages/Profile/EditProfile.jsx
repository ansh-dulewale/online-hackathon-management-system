import {Link} from "react-router-dom"
function EditProfile() {
    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-2xl mx-auto bg-white border border-gray-200 rounded-lg p-6">

                <h2 className="text-2xl font-semibold mb-6">
                    Edit Profile
                </h2>

                <form className="space-y-5">

                    {/* Profile Picture */}
                    <div className="flex items-center gap-5">
                        <div className="w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center">
                            <span className="text-2xl text-gray-600">A</span>
                        </div>

                        <div>
                            <p className="font-medium mb-2">Profile picture</p>

                            <button
                                type="button"
                                className="border border-gray-300 rounded-md px-4 py-2 text-sm hover:bg-gray-100"
                            >
                                Change photo
                            </button>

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
                            defaultValue="Ansh"
                            className="w-full border border-gray-300 rounded-md p-2"
                        />
                    </div>

                    {/* Email Address */}
                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Email address
                        </label>

                        <input
                            type="email"
                            defaultValue="ansh@example.com"
                            disabled
                            className="w-full border border-gray-300 rounded-md p-2 bg-gray-100 text-gray-500"
                        />
                    </div>

                    {/* College */}
                    <div>
                        <label className="block text-sm font-medium mb-1">
                            College
                        </label>

                        <input
                            type="text"
                            placeholder="Enter college name"
                            className="w-full border border-gray-300 rounded-md p-2"
                        />
                    </div>

                    {/* Skills */}
                    <div>
                        <label className="block text-sm font-medium mb-2">
                            Skills
                        </label>

                        <div className="flex gap-2 flex-wrap mb-3">
                            <span className="bg-gray-100 rounded-md px-3 py-1 text-sm">
                                Java ×
                            </span>

                            <span className="bg-gray-100 rounded-md px-3 py-1 text-sm">
                                React ×
                            </span>

                            <span className="bg-gray-100 rounded-md px-3 py-1 text-sm">
                                MySQL ×
                            </span>
                        </div>

                        <div className="flex gap-2">
                            <input
                                type="text"
                                placeholder="Add skill"
                                className="w-full border border-gray-300 rounded-md p-2"
                            />

                            <button
                                type="button"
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
                            className="w-full border border-gray-300 rounded-md p-2"
                        />
                    </div>

                    {/* LinkedIn URL */}
                    <div>
                        <label className="block text-sm font-medium mb-1">
                            LinkedIn URL
                        </label>

                        <input
                            type="url"
                            placeholder="https://linkedin.com/in/username"
                            className="w-full border border-gray-300 rounded-md p-2"
                        />
                    </div>

                    {/* Action Buttons */}
                    <div className="flex justify-end gap-3 border-t border-gray-200 pt-5">

                        <button
                            type="button"
                            className="border border-gray-300 rounded-md px-5 py-2 hover:bg-gray-100"
                        >
                            Cancel
                        </button>

                        <Link to="/profile">
                            <button
                                type="button"
                                className="bg-blue-600 text-white rounded-md px-5 py-2 hover:bg-blue-700"
                            >
                                Save Changes
                            </button>
                        </Link>

                    </div>

                </form>
            </div>
        </div>
    );
}

export default EditProfile;