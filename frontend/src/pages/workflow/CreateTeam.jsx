import { useState } from "react";
import { useParams, Link } from "react-router";
import { useAuth } from "../../context/AuthContext";
import { getParticipantEvent } from "../../data/hackathons/participantEvents";
import { createTeam } from "./teamService";

function CreateTeam() {

    const { id } = useParams();

    const { user } = useAuth();
    const hackathon = getParticipantEvent(id);

    const [teamName, setTeamName] = useState("");
    const [teamLogoUrl, setTeamLogoUrl] = useState("");
    const [error, setError] = useState("");
    const [createdTeam, setCreatedTeam] = useState(null);

    const handleSubmit = (event) => {

    event.preventDefault();

    setError("");

        if (teamName.trim().length < 3) {
            setError(
                "Team name must contain at least 3 characters."
            );
            return;
        }

        const newTeam = {
            teamId: Date.now(),
            hackathonId: hackathon.id,
            teamName: teamName.trim(),
            teamLogoUrl: teamLogoUrl.trim(),
            createdBy: user.userId,
            createdAt: new Date().toISOString()
        };

        try {

            const savedTeam = createTeam(
                newTeam,
                user
            );

            setCreatedTeam(savedTeam);

            console.log("Created Team:", savedTeam);

        } catch (error) {

            setError(error.message);

        }
    };

    if (!hackathon) {
        return (
            <div className="min-h-screen bg-base-200 p-8">
                <div className="alert alert-error">
                    Hackathon not found.
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-base-200 px-4 py-8 md:px-10">

            <div className="mx-auto max-w-3xl">

                <Link
                    to={`/participant/hackathons/${id}`}
                    className="link link-primary no-underline hover:underline"
                >
                    ← Back to Hackathon Details
                </Link>

                <div className="mb-8 mt-5">

                    <h1 className="text-3xl font-bold">
                        Create Team
                    </h1>

                    <p className="mt-2 text-base-content/70">
                        Create your team for {hackathon.title}.
                    </p>

                </div>

                <form onSubmit={handleSubmit}>

                    {/* Hackathon Information */}

                    <div className="card mb-6 bg-base-100 shadow-md">
                        <div className="card-body">

                            <h2 className="card-title">
                                Hackathon Information
                            </h2>

                            <p>
                                {hackathon.title}
                            </p>

                            <p className="text-sm text-base-content/70">
                                Team Size: {hackathon.teamSizeMin}
                                {" - "}
                                {hackathon.teamSizeMax} members
                            </p>

                        </div>
                    </div>

                    {/* Team Information */}

                    <div className="card mb-6 bg-base-100 shadow-md">
                        <div className="card-body">

                            <h2 className="card-title">
                                Team Information
                            </h2>

                            <label className="form-control w-full">

                                <span className="label-text mb-2">
                                    Team Name
                                </span>

                                <input
                                    type="text"
                                    className="input input-bordered w-full"
                                    placeholder="Enter team name"
                                    value={teamName}
                                    onChange={(event) =>
                                        setTeamName(event.target.value)
                                    }
                                    maxLength={100}
                                    required
                                />

                            </label>

                            <label className="form-control mt-4 w-full">

                                <span className="label-text mb-2">
                                    Team Logo URL (Optional)
                                </span>

                                <input
                                    type="url"
                                    className="input input-bordered w-full"
                                    placeholder="Enter logo URL"
                                    value={teamLogoUrl}
                                    onChange={(event) =>
                                        setTeamLogoUrl(event.target.value)
                                    }
                                    maxLength={500}
                                />

                            </label>

                        </div>
                    </div>

                    {/* Captain Information */}

                    <div className="card mb-6 bg-base-100 shadow-md">
                        <div className="card-body">

                            <h2 className="card-title">
                                Team Captain
                            </h2>

                            <p className="font-semibold">
                                {user.name}
                            </p>

                            <p className="text-base-content/70">
                                {user.email}
                            </p>

                            <div className="badge badge-primary">
                                Captain
                            </div>

                            <p className="mt-2 text-sm">
                                You will be the captain of this team.
                            </p>

                        </div>
                    </div>

                    {/* Error Message */}

                    {error && (
                        <div className="alert alert-error mb-5">
                            {error}
                        </div>
                    )}

                    {/* Success Message */}

                    {createdTeam && (
                    <div className="alert alert-success mb-5">

                        <span>
                            Team "{createdTeam.teamName}" created successfully!
                        </span>

                        <Link
                            to={`/participant/hackathons/${id}/manage-team`}
                            className="btn btn-primary btn-sm"
                        >
                            Manage Team
                        </Link>

                    </div>
                    )}

                    {/* Submit Button */}

                    <div className="flex justify-end pb-8">

                        <button
                            type="submit"
                            className="btn btn-primary btn-lg"
                            disabled={createdTeam !== null}
                        >
                            Create Team
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default CreateTeam;