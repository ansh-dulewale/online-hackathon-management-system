
function ParticipantDashboard() {
  // Temporary sample data for designing the dashboard.
  // Later, we will get this information from the Spring Boot backend.
  const participant = {
    name: "Participant",
    registeredHackathons: 3,
    upcomingHackathons: 2,
    completedHackathons: 1,
  };

  return (
    <div className="min-h-screen bg-base-200 px-4 py-8 md:px-10">

      {/* Dashboard heading */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-base-content">
          Participant Dashboard
        </h1>

        <p className="mt-2 text-base-content/70">
          Welcome back, {participant.name}! Here's your hackathon overview.
        </p>
      </div>

      {/* Statistics cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

        <div className="card bg-base-100 shadow-md">
          <div className="card-body">
            <p className="text-sm text-base-content/60">
              Registered Hackathons
            </p>
            <h2 className="text-3xl font-bold text-primary">
              {participant.registeredHackathons}
            </h2>
          </div>
        </div>

        <div className="card bg-base-100 shadow-md">
          <div className="card-body">
            <p className="text-sm text-base-content/60">
              Upcoming Hackathons
            </p>
            <h2 className="text-3xl font-bold text-secondary">
              {participant.upcomingHackathons}
            </h2>
          </div>
        </div>

        <div className="card bg-base-100 shadow-md">
          <div className="card-body">
            <p className="text-sm text-base-content/60">
              Completed Hackathons
            </p>
            <h2 className="text-3xl font-bold text-accent">
              {participant.completedHackathons}
            </h2>
          </div>
        </div>

      </div>

      {/* Upcoming hackathons section */}
      <div className="mt-10">
        <h2 className="mb-5 text-2xl font-bold">
          Your Upcoming Hackathons
        </h2>

        <div className="card bg-base-100 shadow-md">
          <div className="card-body">
            <h3 className="text-lg font-semibold">
              AI Innovation Challenge
            </h3>

            <p className="text-base-content/70">
              Build innovative solutions using Artificial Intelligence.
            </p>

            <div className="mt-3 flex flex-wrap gap-3">
              <span className="badge badge-primary">
                Registration Confirmed
              </span>
              <span className="badge badge-outline">
                Upcoming
              </span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}

export default ParticipantDashboard;
