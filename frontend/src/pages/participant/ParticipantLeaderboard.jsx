
import { useState } from "react";
import { Link } from "react-router";

function ParticipantLeaderboard() {
  const [selectedHackathon, setSelectedHackathon] = useState("1");

  // Temporary sample leaderboard data
  const hackathons = [
    {
      id: "1",
      title: "AI Innovation Challenge",
      status: "Completed",
      results: [
        { rank: 1, team: "Code Warriors", score: 95, members: "Amit, Rahul, Priya" },
        { rank: 2, team: "Tech Titans", score: 89, members: "Neha, Karan" },
        { rank: 3, team: "Bug Hunters", score: 84, members: "Riya, Arjun" },
        { rank: 4, team: "Byte Builders", score: 78, members: "Sneha, Aditya" },
      ],
    },
    {
      id: "2",
      title: "Web Development Hackathon",
      status: "Completed",
      results: [
        { rank: 1, team: "Frontend Ninjas", score: 98, members: "Sam, Dev, Ankit" },
        { rank: 2, team: "Pixel Pioneers", score: 91, members: "Meera, Rohan" },
        { rank: 3, team: "Web Wizards", score: 86, members: "Isha, Varun" },
      ],
    },
  ];

  const currentHackathon = hackathons.find(
    (hackathon) => hackathon.id === selectedHackathon
  );

  return (
    <div className="min-h-screen bg-base-200 py-10 px-4">
      <div className="max-w-5xl mx-auto">

        {/* Page heading */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold">
            Hackathon Leaderboard
          </h1>
          <p className="text-base-content/70 mt-2">
            Check team rankings and final results of completed hackathons.
          </p>
        </div>

        {/* Hackathon selection */}
        <div className="card bg-base-100 shadow-md mb-6">
          <div className="card-body">
            <label className="font-semibold mb-2">
              Select Hackathon
            </label>

            <select
              className="select select-bordered w-full max-w-md"
              value={selectedHackathon}
              onChange={(event) =>
                setSelectedHackathon(event.target.value)
              }
            >
              {hackathons.map((hackathon) => (
                <option key={hackathon.id} value={hackathon.id}>
                  {hackathon.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Selected hackathon results */}
        {currentHackathon && (
          <div className="card bg-base-100 shadow-md">
            <div className="card-body">

              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-4">
                <div>
                  <h2 className="text-xl font-bold">
                    {currentHackathon.title}
                  </h2>
                  <p className="text-sm text-base-content/60">
                    Final team rankings
                  </p>
                </div>

                <span className="badge badge-success badge-lg">
                  {currentHackathon.status}
                </span>
              </div>

              {/* Leaderboard table */}
              <div className="overflow-x-auto">
                <table className="table table-zebra">
                  <thead>
                    <tr>
                      <th>Rank</th>
                      <th>Team Name</th>
                      <th>Team Members</th>
                      <th className="text-right">Score</th>
                    </tr>
                  </thead>

                  <tbody>
                    {currentHackathon.results.map((result) => (
                      <tr key={result.rank}>
                        <td className="font-bold">
                          {result.rank === 1
                            ? "🥇 1"
                            : result.rank === 2
                            ? "🥈 2"
                            : result.rank === 3
                            ? "🥉 3"
                            : result.rank}
                        </td>

                        <td className="font-semibold">
                          {result.team}
                        </td>

                        <td>{result.members}</td>

                        <td className="text-right font-bold">
                          {result.score}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="text-sm text-base-content/60 mt-4">
                Scores and rankings shown here are sample data.
              </p>

            </div>
          </div>
        )}

        {/* Back to dashboard */}
        <div className="mt-6">
          <Link
            to="/participant/dashboard"
            className="btn btn-outline"
          >
            Back to Dashboard
          </Link>
        </div>

      </div>
    </div>
  );
}

export default ParticipantLeaderboard;