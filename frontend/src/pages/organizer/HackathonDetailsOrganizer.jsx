
import React from "react";
import { Link, useParams } from "react-router";
import { getCreatedHackathons } from "../../data/hackathons/hackathonStore";

import OrganizerSidebar from "../../Components/Organizer/OrganizerSidebar";
import { getEventRegistrations } from "../workflow/teamService";

function HackathonDetailsOrganizer() {

  const { id } = useParams();

  // Static mock data
  const hackathons = [
    ...getCreatedHackathons(),
    {
      hackathon_id: 1,
      title: "AI Innovation Challenge",
      description: "An exciting hackathon focused on developing innovative AI-powered solutions for real-world problems.",
      banner_url: "https://images.unsplash.com/photo-1677442136019-21780ecad995",
      rules: "Participants must work in teams. All submissions must be original. Plagiarism is strictly prohibited.",
      eligibility: "Open to college students and graduates.",
      registration_fee: 0,
      registration_start: "2026-12-01T10:00",
      registration_end: "2026-12-12T23:59",
      start_date: "2026-12-15T09:00",
      end_date: "2026-12-17T18:00",
      team_size_min: 2,
      team_size_max: 4,
      status: "OPEN",
      participants: 80,
    },
    {
      hackathon_id: 2,
      title: "Web Development Hackathon",
      description: "Build creative and responsive web applications to solve modern challenges.",
      banner_url: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
      rules: "Use original code and submit your project before the deadline.",
      eligibility: "Open to all students.",
      registration_fee: 100,
      registration_start: "2026-12-05T10:00",
      registration_end: "2026-12-18T23:59",
      start_date: "2026-12-20T09:00",
      end_date: "2026-12-22T18:00",
      team_size_min: 1,
      team_size_max: 3,
      status: "DRAFT",
      participants: 0,
    },
    {
      hackathon_id: 3,
      title: "Cyber Security Challenge",
      description: "Explore cybersecurity challenges and develop solutions to improve digital security.",
      banner_url: "https://images.unsplash.com/photo-1510511459019-5dda7724fd87",
      rules: "All solutions must follow ethical cybersecurity practices.",
      eligibility: "Open to college students.",
      registration_fee: 50,
      registration_start: "2026-11-01T10:00",
      registration_end: "2026-11-15T23:59",
      start_date: "2026-11-20T09:00",
      end_date: "2026-11-22T18:00",
      team_size_min: 2,
      team_size_max: 5,
      status: "COMPLETED",
      participants: 100,
    },
  ];

  const hackathon = hackathons.find(
    (item) => item.hackathon_id === Number(id)
  );

  if (!hackathon) {
    return (
      <div className="min-h-screen bg-base-200 p-8">
        <h1 className="text-2xl font-bold">
          Hackathon not found
        </h1>

        <Link
          to="/organizer/hackathons"
          className="btn btn-primary mt-4"
        >
          Back to Hackathons
        </Link>
      </div>
    );
  }

  const formatDate = (date) => {
    return new Date(date).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };
  const registrations = getEventRegistrations(hackathon.hackathon_id);
  const registeredMembers = registrations.reduce((total, team) => total + team.members.length, 0);

  return (
    <div className="min-h-screen bg-base-200 px-4 py-8 md:px-10">

      <div className="flex flex-col md:flex-row gap-6">

        <OrganizerSidebar />

        <div className="flex-1 min-w-0">

          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">

            <div>
              <h1 className="text-3xl font-bold">
                Hackathon Details
              </h1>

              <p className="text-base-content/70 mt-1">
                Complete information about your hackathon.
              </p>
            </div>

            <Link
              to="/organizer/hackathons"
              className="btn btn-outline"
            >
              Back to Hackathons
            </Link>
            <Link to={`/organizer/hackathons/${id}/submissions`} className="btn btn-primary">
              Review Submissions
            </Link>

          </div>

          {/* Banner */}
          <div className="card bg-base-100 shadow-md overflow-hidden mb-6">

            {hackathon.banner_url && <figure className="h-64">
              <img
                src={hackathon.banner_url}
                alt={hackathon.title}
                className="w-full h-full object-cover"
              />
            </figure>}

            <div className="card-body">

              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-2xl font-bold">
                  {hackathon.title}
                </h2>

                <span className="badge badge-primary badge-lg">
                  {hackathon.status}
                </span>
              </div>

              <p className="text-base-content/70">
                {hackathon.description}
              </p>

            </div>
          </div>

          {/* Details */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

            {/* General Information */}
            <div className="card bg-base-100 shadow-md">
              <div className="card-body">

                <h3 className="card-title mb-3">
                  General Information
                </h3>

                <div className="space-y-4">

                  <div>
                    <p className="text-sm text-base-content/60">Registration Fee</p>
                    <p className="font-semibold">
                      {hackathon.registration_fee === 0
                        ? "Free"
                        : `₹${hackathon.registration_fee}`}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-base-content/60">Participants</p>
                    <p className="font-semibold">{hackathon.participants + registeredMembers}</p>
                  </div>

                  <div>
                    <p className="text-sm text-base-content/60">Team Size</p>
                    <p className="font-semibold">
                      {hackathon.team_size_min} - {hackathon.team_size_max} members
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-base-content/60">Eligibility</p>
                    <p>{hackathon.eligibility || "Not specified"}</p>
                  </div>

                </div>
              </div>
            </div>

            {/* Registration Period */}
            <div className="card bg-base-100 shadow-md">
              <div className="card-body">

                <h3 className="card-title mb-3">
                  Registration Period
                </h3>

                <div className="space-y-4">

                  <div>
                    <p className="text-sm text-base-content/60">Registration Start</p>
                    <p className="font-semibold">
                      {formatDate(hackathon.registration_start)}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-base-content/60">Registration End</p>
                    <p className="font-semibold">
                      {formatDate(hackathon.registration_end)}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-base-content/60">Hackathon Start</p>
                    <p className="font-semibold">
                      {formatDate(hackathon.start_date)}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-base-content/60">Hackathon End</p>
                    <p className="font-semibold">
                      {formatDate(hackathon.end_date)}
                    </p>
                  </div>

                </div>
              </div>
            </div>

            {/* Rules */}
            <div className="card bg-base-100 shadow-md lg:col-span-2">
              <div className="card-body">

                <h3 className="card-title">
                  Hackathon Rules
                </h3>

                <p className="whitespace-pre-line">
                  {hackathon.rules || "No rules specified."}
                </p>

              </div>
            </div>

          </div>

          <section className="card bg-base-100 shadow-md mt-6">
            <div className="card-body">
              <h3 className="card-title">Team Registrations ({registrations.length})</h3>
              {registrations.length === 0 ? <p>No team registrations yet.</p> : (
                <div className="overflow-x-auto">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Team</th>
                        <th>Captain</th>
                        <th>Joined Members</th>
                        <th>Pending Teammates</th>
                        <th>Registered On</th>
                      </tr>
                    </thead>
                    <tbody>
                      {registrations.map(team => {
                        const { registration } = team;
                        const joinedEmails = new Set(team.members.map(member => member.email.toLowerCase()));
                        const pending = registration.memberEmails.filter(email => !joinedEmails.has(email));
                        return (
                          <tr key={team.teamId}>
                            <td>{team.teamName}</td>
                            <td>{registration.leaderName}<br />{registration.leaderEmail}</td>
                            <td>{team.members.length}</td>
                            <td>{pending.length ? pending.join(", ") : "None"}</td>
                            <td>{formatDate(registration.registeredAt)}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}

export default HackathonDetailsOrganizer;
