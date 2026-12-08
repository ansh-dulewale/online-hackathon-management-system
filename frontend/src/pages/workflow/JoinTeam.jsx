import { useState } from "react";
import { useParams, Link } from "react-router";
import { hackathons, secondUser } from "./mockData";
import {
    getTeamsByHackathon,
    getUserTeam,
    joinTeam
} from "./teamService";

function JoinTeam() {

    const { id } = useParams();

    const hackathon = hackathons.find(
        item => item.hackathonId === Number(id)
    );

    const [teams, setTeams] = useState(
        () => getTeamsByHackathon(id)
    );

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [joinedTeam, setJoinedTeam] = useState(
        () => getUserTeam(id, secondUser.userId)
    );

    const handleJoin = (teamId) => {

        setError("");
        setSuccess("");

        try {

            const team = joinTeam(
                teamId,
                secondUser,
                hackathon.teamSizeMax
            );

            setJoinedTeam(team);

            setTeams(getTeamsByHackathon(id));

            setSuccess(
                `Successfully joined ${team.teamName}!`
            );

        } catch (error) {

            setError(error.message);

        }
    };

    if (!hackathon) {
        return (
            <div className="alert alert-error">
                Hackathon not found.
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-base-200 px-4 py-8">

            <div className="mx-auto max-w-5xl">

                <Link
                    to={`/participant/hackathons/${id}`}
                    className="link link-primary"
                >
                    ← Back to Hackathon Details
                </Link>

                <h1 className="mt-5 text-3xl font-bold">
                    Join Team
                </h1>

                <p className="mb-6 mt-2 text-base-content/70">
                    Find a team for {hackathon.title}.
                </p>

                <div className="alert mb-6">
                    Testing as: {secondUser.name}
                </div>

                {error && (
                    <div className="alert alert-error mb-5">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="alert alert-success mb-5">
                        {success}
                    </div>
                )}

                {joinedTeam && (
                <div className="alert alert-info mb-5">

                    <span>
                        Your team: {joinedTeam.teamName}
                    </span>

                    <Link
                        to={`/participant/hackathons/${id}/manage-team?user=${secondUser.userId}`}
                        className="btn btn-primary btn-sm"
                    >
                        Manage Team
                    </Link>

                </div>
                )}

                {teams.length === 0 && (
                    <div className="card bg-base-100 shadow-md">
                        <div className="card-body text-center">
                            No teams available.
                        </div>
                    </div>
                )}

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

                    {teams.map(team => {

                        const captain = team.members.find(
                            member => member.isCaptain
                        );

                        const availableSlots =
                            hackathon.teamSizeMax -
                            team.members.length;

                        return (

                            <div
                                key={team.teamId}
                                className="card bg-base-100 shadow-md"
                            >

                                <div className="card-body">

                                    <h2 className="card-title">
                                        {team.teamName}
                                    </h2>

                                    <p>
                                        Captain: {captain?.name}
                                    </p>

                                    <p>
                                        Members: {team.members.length}
                                        /{hackathon.teamSizeMax}
                                    </p>

                                    <progress
                                        className="progress progress-primary w-full"
                                        value={team.members.length}
                                        max={hackathon.teamSizeMax}
                                    />

                                    <div className="badge badge-success">
                                        {availableSlots} slots available
                                    </div>

                                    <div className="card-actions mt-4 justify-end">

                                        <button
                                            className="btn btn-primary"
                                            onClick={() =>
                                                handleJoin(team.teamId)
                                            }
                                            disabled={
                                                availableSlots <= 0 ||
                                                Boolean(joinedTeam)
                                            }
                                        >
                                            {availableSlots <= 0
                                                ? "Team Full"
                                                : "Join Team"}
                                        </button>

                                    </div>

                                </div>

                            </div>

                        );
                    })}

                </div>

            </div>

        </div>
    );
}

export default JoinTeam;