
import React, { useState } from "react";
import { Link } from "react-router";

import OrganizerSidebar from "../../Components/Organizer/OrganizerSidebar";

function CreateProblemStatement() {
  const [formData, setFormData] = useState({
    hackathon_id: "",
    title: "",
    description: "",
    requirements: "",
  });

  const [message, setMessage] = useState("");

  // Temporary mock data
  // Later, this will come from the backend.
  const hackathons = [
    {
      hackathon_id: 1,
      title: "AI Innovation Challenge",
    },
    {
      hackathon_id: 2,
      title: "Web Development Hackathon",
    },
    {
      hackathon_id: 3,
      title: "Cyber Security Challenge",
    },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setMessage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.hackathon_id) {
      setMessage("Please select a hackathon.");
      return;
    }

    if (!formData.title.trim() || !formData.description.trim()) {
      setMessage("Please fill in all required fields.");
      return;
    }

    // Demo submission only. No database operation yet.
    console.log("Problem Statement Data:", {
      ...formData,
      hackathon_id: Number(formData.hackathon_id),
    });

    setMessage("Problem statement submitted successfully (Demo only).");

    setFormData({
      hackathon_id: "",
      title: "",
      description: "",
      requirements: "",
    });
  };

  return (
    <div className="min-h-screen bg-base-200 px-4 py-8 md:px-10">
      <div className="flex flex-col md:flex-row gap-6">

        {/* Sidebar */}
        <OrganizerSidebar />

        {/* Main Content */}
        <div className="flex-1 min-w-0">

          {/* Header */}
          <div className="mb-6">
            <h1 className="text-3xl font-bold">
              Create Problem Statement
            </h1>

            <p className="text-base-content/70 mt-1">
              Add a new problem statement to one of your hackathons.
            </p>
          </div>

          {/* Form Card */}
          <div className="card bg-base-100 shadow-md">
            <div className="card-body">

              <h2 className="card-title mb-4">
                Problem Statement Details
              </h2>

              <form onSubmit={handleSubmit} className="space-y-5">

                {/* Hackathon */}
                <div>
                  <label className="label font-medium">
                    Select Hackathon
                  </label>

                  <select
                    name="hackathon_id"
                    value={formData.hackathon_id}
                    onChange={handleChange}
                    className="select select-bordered w-full"
                    required
                  >
                    <option value="" disabled>
                      Choose a hackathon
                    </option>

                    {hackathons.map((hackathon) => (
                      <option
                        key={hackathon.hackathon_id}
                        value={hackathon.hackathon_id}
                      >
                        {hackathon.title}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Title */}
                <div>
                  <label className="label font-medium">
                    Problem Statement Title
                  </label>

                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="Enter problem statement title"
                    maxLength={200}
                    className="input input-bordered w-full"
                    required
                  />

                  <p className="text-xs text-base-content/60 mt-1">
                    Maximum 200 characters.
                  </p>
                </div>

                {/* Description */}
                <div>
                  <label className="label font-medium">
                    Description
                  </label>

                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Describe the problem statement in detail"
                    rows={5}
                    className="textarea textarea-bordered w-full"
                    required
                  />
                </div>

                {/* Requirements */}
                <div>
                  <label className="label font-medium">
                    Requirements
                    <span className="text-base-content/50 text-sm ml-1">
                      (Optional)
                    </span>
                  </label>

                  <textarea
                    name="requirements"
                    value={formData.requirements}
                    onChange={handleChange}
                    placeholder="Mention required technologies or guidelines"
                    rows={4}
                    className="textarea textarea-bordered w-full"
                  />
                </div>

                {/* Feedback */}
                {message && (
                  <div
                    className={`alert ${
                      message.includes("successfully")
                        ? "alert-success"
                        : "alert-error"
                    }`}
                  >
                    {message}
                  </div>
                )}

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-3 pt-3">

                  <button
                    type="submit"
                    className="btn btn-primary"
                  >
                    Create Problem Statement
                  </button>

                  <Link
                    to="/organizer/problems"
                    className="btn btn-outline"
                  >
                    Cancel
                  </Link>

                </div>

              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateProblemStatement;
