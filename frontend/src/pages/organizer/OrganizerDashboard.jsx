
import React from "react";

import OrganizerSidebar from "../../Components/Organizer/OrganizerSidebar";
import OrganizerHeader from "../../Components/Organizer/OrganizerHeader";
import StatCard from "../../Components/Organizer/StatCard";

import {
  organizerStats,
  recentHackathons,
} from "../../data/OrganizerMockData/data";

function OrganizerDashboard() {
  return (
    <div className="min-h-screen bg-base-200 px-4 py-8 md:px-10">

      <OrganizerHeader />

      <div className="flex flex-col md:flex-row gap-6">

        {/* Sidebar */}
        <OrganizerSidebar />

        {/* Dashboard Content */}
        <div className="flex-1 min-w-0">

          {/* Statistics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">

            {organizerStats.map((stat, index) => (
              <StatCard
                key={index}
                title={stat.title}
                value={stat.value}
                description={stat.description}
              />
            ))}

          </div>

          {/* Recent Hackathons */}
          <div className="card bg-base-100 shadow-md">

            <div className="card-body">

              <h2 className="card-title text-xl mb-4">
                Recent Hackathons
              </h2>

              <div className="overflow-x-auto">

                <table className="table">

                  <thead>
                    <tr>
                      <th>Hackathon</th>
                      <th>Participants</th>
                      <th>Date</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {recentHackathons.map((hackathon) => (
                      <tr key={hackathon.id}>

                        <td className="font-medium">
                          {hackathon.title}
                        </td>

                        <td>
                          {hackathon.participants}
                        </td>

                        <td>
                          {hackathon.date}
                        </td>

                        <td>
                          <span
                            className={`badge ${
                              hackathon.status === "Active"
                                ? "badge-success"
                                : hackathon.status === "Upcoming"
                                ? "badge-info"
                                : "badge-ghost"
                            }`}
                          >
                            {hackathon.status}
                          </span>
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

export default OrganizerDashboard;
