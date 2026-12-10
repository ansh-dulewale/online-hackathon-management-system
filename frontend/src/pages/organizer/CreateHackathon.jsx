
import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import { createHackathon } from "../../data/hackathons/hackathonStore";

import OrganizerSidebar from "../../Components/Organizer/OrganizerSidebar";

function CreateHackathon() {
  const navigate = useNavigate();

  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    try {
      createHackathon(new FormData(e.currentTarget));
      navigate("/organizer/hackathons");
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div className="min-h-screen bg-base-200 px-4 py-8 md:px-10">

      <div className="flex flex-col md:flex-row gap-6">

        {/* Sidebar */}
        <OrganizerSidebar />

        {/* Main Content */}
        <div className="flex-1 min-w-0">

          {/* Page Header */}
          <div className="mb-6">
            <h1 className="text-3xl font-bold">
              Create Hackathon
            </h1>

            <p className="text-base-content/70 mt-1">
              Fill in the details to create a new hackathon.
            </p>
          </div>

          {/* Form */}
          <div className="card bg-base-100 shadow-md">

            <div className="card-body">

              <h2 className="card-title mb-4">
                Hackathon Details
              </h2>

              <form onSubmit={handleSubmit} className="space-y-5">

                {/* Title */}
                <div>
                  <label className="label font-medium">
                    Hackathon Title
                  </label>

                  <input
                    type="text"
                    name="title"
                    placeholder="Enter hackathon title"
                    maxLength={200}
                    className="input input-bordered w-full"
                    required
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="label font-medium">
                    Description
                  </label>

                  <textarea
                    name="description"
                    placeholder="Describe your hackathon"
                    className="textarea textarea-bordered w-full"
                    rows="4"
                  />
                </div>

                {/* Banner URL */}
                <div>
                  <label className="label font-medium">
                    Banner Image URL
                  </label>

                  <input
                    type="url"
                    name="banner_url"
                    placeholder="https://example.com/banner.jpg"
                    className="input input-bordered w-full"
                  />
                </div>

                {/* Rules */}
                <div>
                  <label className="label font-medium">
                    Hackathon Rules
                  </label>

                  <textarea
                    name="rules"
                    placeholder="Enter hackathon rules"
                    className="textarea textarea-bordered w-full"
                    rows="3"
                  />
                </div>

                {/* Eligibility */}
                <div>
                  <label className="label font-medium">
                    Eligibility
                  </label>

                  <textarea
                    name="eligibility"
                    placeholder="Enter eligibility criteria"
                    className="textarea textarea-bordered w-full"
                    rows="3"
                  />
                </div>

                {/* Registration Fee */}
                <div>
                  <label className="label font-medium">
                    Registration Fee (₹)
                  </label>

                  <input
                    type="number"
                    name="registration_fee"
                    min="0"
                    step="0.01"
                    defaultValue="0"
                    className="input input-bordered w-full"
                    required
                  />
                </div>

                {/* Registration Dates */}
                <div>
                  <h3 className="font-semibold text-lg mb-3">
                    Registration Period
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                    <div>
                      <label className="label font-medium">
                        Registration Start
                      </label>

                      <input
                        type="datetime-local"
                        name="registration_start"
                        className="input input-bordered w-full"
                        required
                      />
                    </div>

                    <div>
                      <label className="label font-medium">
                        Registration End
                      </label>

                      <input
                        type="datetime-local"
                        name="registration_end"
                        className="input input-bordered w-full"
                        required
                      />
                    </div>

                  </div>
                </div>

                {/* Hackathon Dates */}
                <div>
                  <h3 className="font-semibold text-lg mb-3">
                    Hackathon Schedule
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                    <div>
                      <label className="label font-medium">
                        Hackathon Start Date
                      </label>

                      <input
                        type="datetime-local"
                        name="start_date"
                        className="input input-bordered w-full"
                        required
                      />
                    </div>

                    <div>
                      <label className="label font-medium">
                        Hackathon End Date
                      </label>

                      <input
                        type="datetime-local"
                        name="end_date"
                        className="input input-bordered w-full"
                        required
                      />
                    </div>

                  </div>
                </div>

                {/* Team Size */}
                <div>
                  <h3 className="font-semibold text-lg mb-3">
                    Team Configuration
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                    <div>
                      <label className="label font-medium">
                        Minimum Team Size
                      </label>

                      <input
                        type="number"
                        name="team_size_min"
                        min="1"
                        placeholder="Minimum members"
                        className="input input-bordered w-full"
                        required
                      />
                    </div>

                    <div>
                      <label className="label font-medium">
                        Maximum Team Size
                      </label>

                      <input
                        type="number"
                        name="team_size_max"
                        min="1"
                        placeholder="Maximum members"
                        className="input input-bordered w-full"
                        required
                      />
                    </div>

                  </div>
                </div>

                {/* Status */}
                <div>
                  <label className="label font-medium">
                    Hackathon Status
                  </label>

                  <select
                    name="status"
                    defaultValue="OPEN"
                    className="select select-bordered w-full"
                  >
                    <option value="DRAFT">Draft</option>
                    <option value="OPEN">Open</option>
                    <option value="ONGOING">Ongoing</option>
                    <option value="COMPLETED">Completed</option>
                    <option value="CANCELLED">Cancelled</option>
                  </select>
                  <p className="text-sm text-base-content/70 mt-1">
                    Draft and cancelled events are hidden from participants.
                  </p>
                </div>

                {/* Message */}
                {message && (
                  <div role="alert" className="alert alert-error">
                    {message}
                  </div>
                )}

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 pt-4">

                  <button
                    type="submit"
                    className="btn btn-primary"
                  >
                    Create Hackathon
                  </button>

                  <Link
                    to="/organizer/hackathons"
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

export default CreateHackathon;

