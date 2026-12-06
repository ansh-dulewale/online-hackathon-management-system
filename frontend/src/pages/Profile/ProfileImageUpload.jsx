function ProfileImageUpload() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">

      <div className="w-full max-w-lg bg-white border border-gray-200 rounded-lg p-6">

        {/* Heading */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">
            Upload Profile Picture
          </h2>

          <button className="text-gray-500 text-2xl">
            ×
          </button>
        </div>

        {/* Current Profile Picture */}
        <div className="flex flex-col items-center mb-6">

          <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center">
            <span className="text-3xl text-gray-500">
              A
            </span>
          </div>

          <p className="text-sm text-gray-500 mt-2">
            Current profile picture
          </p>

        </div>

        {/* Upload Area */}
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">

          {/* Upload Icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-12 h-12 mx-auto mb-3 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 16V4m-5 5 5-5 5 5M4 16v4h16v-4"
            />
          </svg>

          <p className="font-medium text-gray-700">
            Drag and drop your image here
          </p>

          <p className="text-sm text-gray-500 my-2">
            or
          </p>

          <button
            type="button"
            className="bg-blue-50 text-blue-600 px-4 py-2 rounded-md hover:bg-blue-100"
          >
            Browse Files
          </button>

          <p className="text-xs text-gray-500 mt-4">
            JPG, JPEG, PNG · Maximum 5 MB
          </p>

        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-3 mt-6 pt-5 border-t border-gray-200">

          <button
            type="button"
            className="border border-gray-300 rounded-md px-5 py-2 hover:bg-gray-100"
          >
            Cancel
          </button>

          <button
            type="button"
            className="bg-blue-600 text-white rounded-md px-5 py-2 hover:bg-blue-700"
          >
            Upload Photo
          </button>

        </div>

      </div>

    </div>
  );
}

export default ProfileImageUpload;