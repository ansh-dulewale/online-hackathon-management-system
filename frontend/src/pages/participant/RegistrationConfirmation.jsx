
import { Link, useSearchParams } from "react-router";
import { useAuth } from "../../context/AuthContext";
import { getUserTeam } from "../workflow/teamService";

function RegistrationConfirmation() {
  const [searchParams] = useSearchParams();
  const { user } = useAuth();
  const registration = getUserTeam(searchParams.get("event"), user.userId)?.registration;

  // If someone opens this page directly
  if (!registration) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="card bg-base-100 shadow-xl p-8 text-center max-w-md">
          <h2 className="text-2xl font-bold mb-3">
            Registration Details Not Found
          </h2>
          <p className="mb-5">
            Please register for a hackathon first.
          </p>
          <Link
            to="/participant/hackathons"
            className="btn btn-primary"
          >
            Browse Hackathons
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200 py-12 px-4">
      <div className="max-w-2xl mx-auto">

        <div className="card bg-base-100 shadow-xl">
          <div className="card-body items-center text-center p-8">

            <div className="text-6xl mb-3">🎉</div>

            <h1 className="text-3xl font-bold text-success">
              Registration Successful!
            </h1>

            <p className="text-base-content/70 mt-2">
              Your registration details have been submitted successfully.
            </p>

            <div className="divider"></div>

            <div className="w-full text-left space-y-4">

              <div>
                <p className="text-sm text-base-content/60">
                  Hackathon
                </p>
                <p className="font-semibold text-lg">
                  {registration.hackathonTitle}
                </p>
              </div>

              <div>
                <p className="text-sm text-base-content/60">
                  Team Name
                </p>
                <p className="font-semibold">
                  {registration.teamName}
                </p>
              </div>

              <div>
                <p className="text-sm text-base-content/60">
                  Team Leader
                </p>
                <p className="font-semibold">
                  {registration.leaderName}
                </p>
                <p>{registration.leaderEmail}</p>
              </div>

              <div>
                <p className="text-sm text-base-content/60">
                  Invited Emails
                </p>

                {registration.memberEmails.length > 0 ? (
                  <ul className="list-disc list-inside">
                    {registration.memberEmails.map((email, index) => (
                      <li key={index}>{email}</li>
                    ))}
                  </ul>
                ) : (
                  <p>No teammate emails listed.</p>
                )}
              </div>

              <div>
                <p className="text-sm text-base-content/60">
                  Registration Status
                </p>
                <span className="badge badge-success badge-lg">
                  Submitted
                </span>
              </div>

            </div>

            <div className="divider"></div>

            <Link
              to={`/participant/hackathons/${registration.hackathonId}/manage-team`}
              className="btn btn-primary w-full"
            >
              Manage Team
            </Link>

            <Link
              to="/participant/dashboard"
              className="btn btn-outline w-full"
            >
              Go to Dashboard
            </Link>

            <Link
              to="/participant/hackathons"
              className="link link-primary no-underline hover:underline mt-3"
            >
              Browse More Hackathons
            </Link>

          </div>
        </div>

      </div>
    </div>
  );
}

export default RegistrationConfirmation;
