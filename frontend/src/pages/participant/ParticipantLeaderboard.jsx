import { Link, useParams } from "react-router";
import { getParticipantEvent } from "../../data/hackathons/participantEvents";
import { getPublishedRankings } from "../workflow/submissionService";

function ParticipantLeaderboard() {
  const { id } = useParams();
  const hackathon = getParticipantEvent(id);

  if (!hackathon) {
    return (
      <div className="min-h-screen bg-base-200 py-10 px-4 text-center">
        <h1 className="text-2xl font-bold">Hackathon Not Found</h1>
        <Link to="/participant/hackathons" className="btn btn-primary mt-4">
          Browse Hackathons
        </Link>
      </div>
    );
  }

  const rankings = getPublishedRankings(id);

  return (
    <div className="min-h-screen bg-base-200 py-10 px-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold">Leaderboard</h1>
        <p className="text-base-content/70 mt-2 mb-8">{hackathon.title}</p>

        <div className="card bg-base-100 shadow-md">
          <div className="card-body">
            {rankings.length === 0 ? (
              <p>Results have not been published for this hackathon yet.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="table table-zebra" aria-label="Published team rankings">
                  <thead>
                    <tr>
                      <th scope="col">Rank</th>
                      <th scope="col">Team</th>
                      <th scope="col">Project</th>
                      <th scope="col" className="text-right">Score / 100</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rankings.map(result => (
                      <tr key={result.submissionId}>
                        <td className="font-bold">{result.rank}</td>
                        <td className="font-semibold">{result.teamName}</td>
                        <td>{result.projectTitle}</td>
                        <td className="text-right font-bold">{result.score}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        <Link to={`/participant/hackathons/${hackathon.id}`} className="btn btn-outline mt-6">
          Back to Hackathon Details
        </Link>
      </div>
    </div>
  );
}

export default ParticipantLeaderboard;
