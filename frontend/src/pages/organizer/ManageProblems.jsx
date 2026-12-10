
import React from "react";
import { Link } from "react-router";
import { getOrganizerHackathons } from "../../data/hackathons/hackathonStore";
import { getProblemStatements } from "../../data/hackathons/problemStore";

import OrganizerSidebar from "../../Components/Organizer/OrganizerSidebar";

function ManageProblems() {

  const problems = getProblemStatements();
  const hackathonTitles = new Map(
    getOrganizerHackathons().map(event => [event.hackathon_id, event.title])
  );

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
              <h1 className="text-3xl font-bold">
                Manage Problem Statements
              </h1>

              <p className="text-base-content/70 mt-1">
                View and manage problem statements for your hackathons.
              </p>
            </div>

            <Link
              to="/organizer/problems/create"
              className="btn btn-primary"
            >
              + Add Problem Statement
            </Link>

          </div>

          {/* Problem Statements */}
          <div className="card bg-base-100 shadow-md">

            <div className="card-body">

              <h2 className="card-title mb-4">
                All Problem Statements
              </h2>

              <div className="overflow-x-auto">

                <table className="table">

                  <thead>
                    <tr>
                      <th>Problem Title</th>
                      <th>Hackathon</th>
                      <th>Description</th>
                      <th>Requirements</th>
                    </tr>
                  </thead>

                  <tbody>
                    {problems.map((problem) => (
                      <tr key={problem.problem_id}>

                        <td className="font-semibold min-w-48">
                          {problem.title}
                        </td>

                        <td className="min-w-44">
                          {hackathonTitles.get(problem.hackathon_id) ?? "Unknown hackathon"}
                        </td>

                        <td className="min-w-64 max-w-xs">
                          <p className="line-clamp-3">
                            {problem.description}
                          </p>
                        </td>

                        <td className="min-w-48">
                          {problem.requirements || "Not specified"}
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

export default ManageProblems;

