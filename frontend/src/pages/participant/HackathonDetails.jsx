
import { useParams, Link } from "react-router";
import { getParticipantHackathons } from "../../data/hackathons/hackathonStore";
import { getProblemsForHackathon } from "../../data/hackathons/problemStore";

function HackathonDetails() {
  // Read the hackathon ID from URL
  const { id } = useParams();

  // Temporary sample hackathon data
  const hackathons = [
    ...getParticipantHackathons(),
    {
      id: 1,
      title: "AI Innovation Challenge",
      category: "Artificial Intelligence",
      description:
        "Build innovative solutions using Artificial Intelligence to solve real-world problems.",
      eligibility: "Open to college students",
      registrationFee: 500,
      registrationStart: "2026-12-01",
      registrationEnd: "2026-12-20",
      hackathonStart: "2027-01-05",
      hackathonEnd: "2027-01-07",
      teamSizeMin: 2,
      teamSizeMax: 4,
      status: "Upcoming",
      rules: [
        "Participants must follow the hackathon guidelines.",
        "Teams must contain 2 to 4 members.",
        "Projects must be submitted before the deadline.",
        "Plagiarism is strictly prohibited.",
      ],
    },
    {
      id: 2,
      title: "Web Development Hackathon",
      category: "Web Development",
      description:
        "Create modern, responsive and user-friendly web applications.",
      eligibility: "Open to all registered students",
      registrationFee: 0,
      registrationStart: "2026-12-05",
      registrationEnd: "2026-12-25",
      hackathonStart: "2027-01-10",
      hackathonEnd: "2027-01-12",
      teamSizeMin: 1,
      teamSizeMax: 3,
      status: "Upcoming",
      rules: [
        "Use appropriate web development technologies.",
        "Teams can contain 1 to 3 members.",
        "Submit your project before the deadline.",
        "All submitted work must be original.",
      ],
    },
    {
      id: 3,
      title: "Cyber Security Challenge",
      category: "Cyber Security",
      description:
        "Solve practical cybersecurity problems and demonstrate your security skills.",
      eligibility: "Open to college students",
      registrationFee: 200,
      registrationStart: "2026-11-01",
      registrationEnd: "2026-11-20",
      hackathonStart: "2026-12-01",
      hackathonEnd: "2026-12-03",
      teamSizeMin: 2,
      teamSizeMax: 3,
      status: "Ongoing",
      rules: [
        "Follow the event security guidelines.",
        "Teams must contain 2 to 3 members.",
        "Only authorized testing environments may be used.",
        "Submit your solutions within the allotted time.",
      ],
    },
    {
      id: 4,
      title: "Data Science Hackathon",
      category: "Data Science",
      description:
        "Explore datasets and build intelligent data-driven solutions.",
      eligibility: "Open to all students",
      registrationFee: 0,
      registrationStart: "2026-10-01",
      registrationEnd: "2026-10-20",
      hackathonStart: "2026-11-01",
      hackathonEnd: "2026-11-03",
      teamSizeMin: 1,
      teamSizeMax: 4,
      status: "Completed",
      rules: [
        "Use the provided dataset for the challenge.",
        "Teams can contain 1 to 4 members.",
        "Explain your methodology clearly.",
        "Submit your final solution before the deadline.",
      ],
    },
  ];

  // Find hackathon matching URL ID
  const hackathon = hackathons.find(
    (item) => item.id === Number(id)
  );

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

  // Get today's date in local YYYY-MM-DD format
  const now = new Date();

  const today = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("-");

  // Check registration availability
  const registrationNotStarted =
    hackathon.registrationNotStarted ?? (today < hackathon.registrationStart);

  const registrationOpen =
    hackathon.registrationOpen ??
    (today >= hackathon.registrationStart && today <= hackathon.registrationEnd);

  const registrationClosed =
    hackathon.registrationClosed ?? (today > hackathon.registrationEnd);

  // Check hackathon status
  const isOngoing = hackathon.status === "Ongoing";
  const isCompleted = hackathon.status === "Completed";
  const problems = getProblemsForHackathon(hackathon.id);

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
          registrationOpen && (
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

        {/* Hackathon is ongoing */}
        {isOngoing && (
          <div className="w-full max-w-xl text-center">
            <div className="alert alert-success">
              <span>
                This hackathon is currently ongoing!
              </span>
            </div>

            <Link
              to={`/participant/leaderboard/${hackathon.id}`}
              className="btn btn-success btn-lg mt-4 w-full"
            >
              View Live Leaderboard
            </Link>
          </div>
        )}

        {/* Hackathon is completed */}
        {isCompleted && (
          <div className="w-full max-w-xl text-center">
            <div className="alert alert-info">
              <span>
                This hackathon has been completed.
                Check out the final rankings!
              </span>
            </div>

            <Link
              to={`/participant/leaderboard/${hackathon.id}`}
              className="btn btn-primary btn-lg mt-4 w-full"
            >
              View Final Results
            </Link>
          </div>
        )}

      </div>

    </div>
  );
}

export default HackathonDetails;
