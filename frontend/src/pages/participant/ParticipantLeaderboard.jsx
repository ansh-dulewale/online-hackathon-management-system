
import { Link, useParams } from "react-router";
import { getParticipantHackathons } from "../../data/hackathons/hackathonStore";

function ParticipantLeaderboard() {
  // Read hackathon ID from the URL
  const { id } = useParams();

  // Temporary sample leaderboard data
  const hackathons = [
    ...getParticipantHackathons().map(event => ({
      ...event,
      id: String(event.id),
      results: []
    })),
    {
      id: "1",
      title: "AI Innovation Challenge",
      status: "Upcoming",
      results: [],
    },
    {
      id: "2",
      title: "Web Development Hackathon",
      status: "Upcoming",
      results: [],
    },
    {
      id: "3",
      title: "Cyber Security Challenge",
      status: "Ongoing",
      results: [
        {
          rank: 1,
          team: "Cyber Ninjas",
          score: 95,
          members: "Amit, Rahul, Priya",
        },
        {
          rank: 2,
          team: "Secure Coders",
          score: 89,
          members: "Neha, Karan",
        },
        {
          rank: 3,
          team: "Bug Hunters",
          score: 84,
          members: "Riya, Arjun",
        },
      ],
    },
    {
      id: "4",
      title: "Data Science Hackathon",
      status: "Completed",
      results: [
        {
          rank: 1,
          team: "Data Wizards",
          score: 98,
          members: "Sam, Dev, Ankit",
        },
        {
          rank: 2,
          team: "Data Explorers",
          score: 91,
          members: "Meera, Rohan",
        },
        {
          rank: 3,
          team: "Analytics Experts",
          score: 86,
          members: "Isha, Varun",
        },
      ],
    },
  ];

  // Find the hackathon matching the URL ID
  const currentHackathon = hackathons.find(
    (hackathon) => hackathon.id === id
  );

  // Handle invalid hackathon ID
  if (!currentHackathon) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center p-6">
        <div className="card bg-base-100 shadow-xl max-w-md w-full">
          <div className="card-body items-center text-center">
            <h1 className="text-2xl font-bold">
              Hackathon Not Found
            </h1>

            <p className="text-base-content/70">
              The requested hackathon does not exist.
            </p>

            <Link
              to="/participant/hackathons"
              className="btn btn-primary mt-4"
            >
              Browse Hackathons
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Prevent leaderboard access for upcoming hackathons
  if (currentHackathon.status === "Upcoming") {
    return (
      <div className="min-h-screen bg-base-200 py-10 px-4">
        <div className="max-w-3xl mx-auto">

          <div className="card bg-base-100 shadow-md">
            <div className="card-body items-center text-center py-12">

              <div className="text-5xl mb-3">⏳</div>

              <h1 className="text-2xl font-bold">
                Hackathon Not Started
              </h1>

              <h2 className="text-lg font-semibold text-primary">
                {currentHackathon.title}
              </h2>

              <p className="text-base-content/70 mt-2">
                The leaderboard will become available once
                this hackathon starts.
              </p>

              <Link
                to={`/participant/hackathons/${currentHackathon.id}`}
                className="btn btn-primary mt-4"
              >
                Back to Hackathon Details
              </Link>

            </div>
          </div>

        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200 py-10 px-4">
      <div className="max-w-5xl mx-auto">

        {/* Page heading */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold">
            {currentHackathon.status === "Ongoing"
              ? "Live Leaderboard"
              : "Final Results"}
          </h1>

          <p className="text-base-content/70 mt-2">
            Team rankings and scores for {currentHackathon.title}.
          </p>
        </div>

        {/* Selected hackathon results */}
        <div className="card bg-base-100 shadow-md">
          <div className="card-body">

            {/* Hackathon information */}
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-4">

              <div>
                <h2 className="text-xl font-bold">
                  {currentHackathon.title}
                </h2>

                <p className="text-sm text-base-content/60">
                  {currentHackathon.status === "Ongoing"
                    ? "Current team rankings"
                    : "Final team rankings"}
                </p>
              </div>

              <span
                className={`badge badge-lg ${
                  currentHackathon.status === "Ongoing"
                    ? "badge-success"
                    : "badge-primary"
                }`}
              >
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
              {currentHackathon.results.length > 0
                ? "Scores and rankings shown here are sample data."
                : "No scores have been published for this hackathon yet."}
            </p>

          </div>
        </div>

        {/* Navigation */}
        <div className="mt-6 flex flex-wrap gap-3">

          <Link
            to={`/participant/hackathons/${currentHackathon.id}`}
            className="btn btn-outline"
          >
            Back to Hackathon Details
          </Link>

          <Link
            to="/participant/dashboard"
            className="btn btn-primary"
          >
            Back to Dashboard
          </Link>

        </div>

      </div>
    </div>
  );
}

export default ParticipantLeaderboard;
