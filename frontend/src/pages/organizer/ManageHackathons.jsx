import React from "react";
import { Link } from "react-router";
import { getCreatedHackathons } from "../../data/hackathons/hackathonStore";

import OrganizerSidebar from "../../Components/Organizer/OrganizerSidebar";

function ManageHackathons() {
  // Static mock data based on hackathons and registrations tables
  const hackathons = [
    ...getCreatedHackathons().reverse(),
    {
      hackathon_id: 1,
      title: "AI Innovation Challenge",
      registration_start: "2026-12-01",
      registration_end: "2026-12-12",
      start_date: "2026-12-15",
      end_date: "2026-12-17",
      team_size_min: 2,
      team_size_max: 4,
      registration_fee: 0,
      status: "OPEN",
      participants: 80,
    },
    {
      hackathon_id: 2,
      title: "Web Development Hackathon",
      registration_start: "2026-12-05",
      registration_end: "2026-12-18",
      start_date: "2026-12-20",
      end_date: "2026-12-22",
      team_size_min: 1,
      team_size_max: 3,
      registration_fee: 100,
      status: "DRAFT",
      participants: 0,
    },
    {
      hackathon_id: 3,
      title: "Cyber Security Challenge",
      registration_start: "2026-11-01",
      registration_end: "2026-11-15",
      start_date: "2026-11-20",
      end_date: "2026-11-22",
      team_size_min: 2,
      team_size_max: 5,
      registration_fee: 50,
      status: "COMPLETED",
      participants: 100,
    },
  ];

  const getStatusBadge = (status) => {
    const styles = {
      DRAFT: "badge-ghost",
      OPEN: "badge-success",
      ONGOING: "badge-info",
      COMPLETED: "badge-neutral",
      CANCELLED: "badge-error",
    };

    return styles[status] || "badge-ghost";
  };

  return (
    <div className="min-h-screen bg-base-200 px-4 py-8 md:px-10">
      <div className="flex flex-col md:flex-row gap-6">
        {/* Sidebar */}
        <OrganizerSidebar />

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl font-bold">Manage Hackathons</h1>

              <p className="text-base-content/70 mt-1">
                Create and manage your hackathons.
              </p>
            </div>

            <Link to="/organizer/hackathons/create" className="btn btn-primary">
              + Create Hackathon
            </Link>
          </div>

          {/* Hackathons Table */}
          <div className="card bg-base-100 shadow-md">
            <div className="card-body">
              <h2 className="card-title mb-4">All Hackathons</h2>

              <div className="overflow-x-auto">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Hackathon</th>
                      <th>Registration Period</th>
                      <th>Event Dates</th>
                      <th>Team Size</th>
                      <th>Participants</th>
                      <th>Fee</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {hackathons.map((hackathon) => (
                      <tr key={hackathon.hackathon_id}>
                         <td class="text-50px md:text-50px font-extrabold tracking-tight text-slate-500">
                          {hackathon.title}
                        </td>

                        <td className="min-w-40 text-sm">
                          <p>{hackathon.registration_start}</p>
                          <p className="text-base-content/60">
                            to {hackathon.registration_end}
                          </p>
                        </td>

                        <td className="min-w-36 text-sm">
                          <p>{hackathon.start_date}</p>
                          <p className="text-base-content/60">
                            to {hackathon.end_date}
                          </p>
                        </td>

                        <td>
                          {hackathon.team_size_min} - {hackathon.team_size_max}
                        </td>

                        <td>{hackathon.participants}</td>

                        <td>
                          {hackathon.registration_fee === 0
                            ? "Free"
                            : `₹${hackathon.registration_fee}`}
                        </td>

                        <td>
                          <span
                            className={`badge ${getStatusBadge(hackathon.status)}`}
                          >
                            {hackathon.status}
                          </span>
                        </td>
                        <td>
                          <Link
                            to={`/organizer/hackathons/${hackathon.hackathon_id}`}
                            className="btn btn-sm btn-outline btn-primary"
                          >
                            View Details
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ManageHackathons;
