
import { useParams, Link } from "react-router";
import { getParticipantEvent, getRegistrationWindow } from "../../data/hackathons/participantEvents";
import { getProblemsForHackathon } from "../../data/hackathons/problemStore";
import { useAuth } from "../../context/AuthContext";
import { getTeamInvitation, getUserTeam } from "../workflow/teamService";

function HackathonDetails() {
  // Read the hackathon ID from URL
  const { id } = useParams();
  const { user } = useAuth();

  const hackathon = getParticipantEvent(id);

  // Handle invalid hackathon ID
  if (!hackathon) {
    return (
      <div className="min-h-screen bg-base-200 p-10 text-center">
        <h1 className="text-2xl font-bold">
          Hackathon Not Found
        </h1>

        <Link
          to="/participant/hackathons"
          className="link link-primary no-underline hover:underline mt-5"
        >
          Back to Hackathons
        </Link>
      </div>
    );
  }

  const { open: registrationOpen, notStarted: registrationNotStarted, closed: registrationClosed } = getRegistrationWindow(hackathon);

  // Check hackathon status
  const problems = getProblemsForHackathon(hackathon.id);
  const participant = user?.role === "PARTICIPANT" ? user : null;
  const team = participant && getUserTeam(id, participant.userId);
  const invitation = participant && !team && getTeamInvitation(id, participant.email);
  const teamPath = `/participant/hackathons/${id}`;
  const canRegister = !invitation && (!team || (!team.registration && team.createdBy === participant.userId));

  return (
    <div className="min-h-screen bg-base-200 px-4 py-8 md:px-10">

      {/* Hackathon heading */}
      <div className="mb-8">
        <div className="mb-4">
          <Link
            to="/participant/hackathons"
            className="link link-primary no-underline hover:underline"
          >
            ← Back to Hackathons
          </Link>
        </div>

        <div className="card bg-base-100 shadow-md">
          {hackathon.bannerUrl && (
            <img src={hackathon.bannerUrl} alt="" className="w-full max-h-64 object-cover" />
          )}
          <div className="card-body">

            <div className="flex flex-wrap items-center justify-between gap-3">
              <h1 className="text-3xl font-bold">
                {hackathon.title}
              </h1>

              <span className="badge badge-primary badge-lg">
                {hackathon.status}
              </span>
            </div>

            {hackathon.category && <p className="mt-2 font-medium text-primary">
              {hackathon.category}
            </p>}

            <p className="mt-3 text-base-content/70">
              {hackathon.description}
            </p>

          </div>
        </div>
      </div>

      {/* Hackathon information */}
      <div className="mb-8">
        <h2 className="mb-5 text-2xl font-bold">
          Hackathon Information
        </h2>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

          <div className="card bg-base-100 shadow">
            <div className="card-body">
              <p className="text-sm text-base-content/60">
                Eligibility
              </p>
              <h3 className="font-semibold">
                {hackathon.eligibility || "Not specified"}
              </h3>
            </div>
          </div>

          <div className="card bg-base-100 shadow">
            <div className="card-body">
              <p className="text-sm text-base-content/60">
                Registration Fee
              </p>
              <h3 className="font-semibold">
                {hackathon.registrationFee === 0
                  ? "Free"
                  : `₹${hackathon.registrationFee}`}
              </h3>
            </div>
          </div>

          <div className="card bg-base-100 shadow">
            <div className="card-body">
              <p className="text-sm text-base-content/60">
                Team Size
              </p>
              <h3 className="font-semibold">
                {hackathon.teamSizeMin} - {hackathon.teamSizeMax} Members
              </h3>
            </div>
          </div>

        </div>
      </div>

      {/* Important dates */}
      <div className="mb-8">
        <h2 className="mb-5 text-2xl font-bold">
          Important Dates
        </h2>

        <div className="card bg-base-100 shadow-md">
          <div className="card-body gap-4">

            <div>
              <p className="text-sm text-base-content/60">
                Registration Starts
              </p>
              <p className="font-semibold">
                {hackathon.registrationStart}
              </p>
            </div>

            <div>
              <p className="text-sm text-base-content/60">
                Registration Deadline
              </p>
              <p className="font-semibold">
                {hackathon.registrationEnd}
              </p>
            </div>

            <div>
              <p className="text-sm text-base-content/60">
                Hackathon Starts
              </p>
              <p className="font-semibold">
                {hackathon.hackathonStart}
              </p>
            </div>

            <div>
              <p className="text-sm text-base-content/60">
                Hackathon Ends
              </p>
              <p className="font-semibold">
                {hackathon.hackathonEnd}
              </p>
            </div>

          </div>
        </div>
      </div>

      {problems.length > 0 && (
        <section className="mb-8" aria-labelledby="problem-statements">
          <h2 id="problem-statements" className="mb-5 text-2xl font-bold">
            Problem Statements
          </h2>
          <div className="grid gap-4">
            {problems.map(problem => (
              <article key={problem.problem_id} className="card bg-base-100 shadow-md">
                <div className="card-body">
                  <h3 className="card-title">{problem.title}</h3>
                  <p className="whitespace-pre-line">{problem.description}</p>
                  {problem.requirements && (
                    <div>
                      <h4 className="font-semibold">Requirements</h4>
                      <p className="whitespace-pre-line">{problem.requirements}</p>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Rules */}
      <div className="mb-8">
        <h2 className="mb-5 text-2xl font-bold">
          Rules and Guidelines
        </h2>

        <div className="card bg-base-100 shadow-md">
          <div className="card-body">

            {hackathon.rules.length > 0 ? <ul className="list-disc space-y-3 pl-5">
              {hackathon.rules.map((rule, index) => (
                <li key={index}>{rule}</li>
              ))}
            </ul> : <p>No rules specified.</p>}

          </div>
        </div>
      </div>

      {/* Registration and leaderboard actions */}
      <div className="flex flex-col items-center gap-4 pb-6">
        {team && <Link to={`${teamPath}/manage-team`} className="btn btn-primary">Manage Team</Link>}
        {invitation && <Link to={`${teamPath}/join-team`} className="btn btn-primary">Join {invitation.teamName}</Link>}

        {/* Registration has not started */}
        {hackathon.status === "Upcoming" &&
          registrationNotStarted && (
            <div className="w-full max-w-xl text-center">
              <div className="alert alert-info">
                <span>
                  Registration has not started yet.
                  Please check back on {hackathon.registrationStart}.
                </span>
              </div>

              <button
                className="btn btn-disabled btn-lg mt-4 w-full"
                disabled
              >
                Registration Not Started
              </button>
            </div>
          )}

        {/* Registration is currently open */}
        {hackathon.status === "Upcoming" &&
          registrationOpen && canRegister && (
            <div className="w-full max-w-xl text-center">
              <div className="alert alert-success">
                <span>
                  Registration is currently open!
                </span>
              </div>

              <Link
                to={`/participant/hackathons/${hackathon.id}/register`}
                className="btn btn-primary btn-lg mt-4 w-full"
              >
                Register for Hackathon
              </Link>
            </div>
          )}

        {/* Registration deadline has passed */}
        {hackathon.status === "Upcoming" &&
          registrationClosed && (
            <div className="w-full max-w-xl text-center">
              <div className="alert alert-warning">
                <span>
                  Registration for this hackathon has closed.
                </span>
              </div>

              <button
                className="btn btn-disabled btn-lg mt-4 w-full"
                disabled
              >
                Registration Closed
              </button>
            </div>
          )}

        <Link to={`/participant/leaderboard/${hackathon.id}`} className="btn btn-outline">
          View Leaderboard
        </Link>

      </div>

    </div>
  );
}

export default HackathonDetails;
