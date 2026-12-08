import { useState } from "react";
import {
    useParams,
    Link,
    useSearchParams
} from "react-router";

import {
    hackathons,
    currentUser,
    secondUser
} from "./mockData";

import {
    getUserTeam,
    removeMember,
    leaveTeam
} from "./teamService";

function ManageTeam() {

    const { id } = useParams();

    const hackathon = hackathons.find(
        item => item.hackathonId === Number(id)
    );

    const [searchParams] = useSearchParams();

    const initialUser =
        Number(searchParams.get("user")) === secondUser.userId
            ? secondUser
            : currentUser;

    const [user, setUser] = useState(initialUser);

    const [team, setTeam] = useState(
        () => getUserTeam(id, initialUser.userId)
    );

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const isCaptain = team?.members.some(
        member =>
            member.userId === user.userId &&
            member.isCaptain
    );


    // Switch mock participant for testing

    const handleUserChange = (event) => {

        const selectedUser =
            Number(event.target.value) === currentUser.userId
                ? currentUser
                : secondUser;

        setUser(selectedUser);

        setTeam(
            getUserTeam(id, selectedUser.userId)
        );

        setError("");
        setSuccess("");
    };


    // Remove a member

    const handleRemove = (memberId) => {

        if (!window.confirm("Remove this team member?")) {
            return;
        }

        setError("");
        setSuccess("");

        try {

            const updatedTeam = removeMember(
                team.teamId,
                memberId,
                user.userId
            );

            setTeam(updatedTeam);

            setSuccess("Member removed successfully.");

        } catch (error) {

            setError(error.message);
        }
    };


    // Leave team

    const handleLeave = () => {

        if (!window.confirm("Are you sure you want to leave?")) {
            return;
        }

        setError("");
        setSuccess("");

        try {

            leaveTeam(team.teamId, user.userId);

            setTeam(null);

            setSuccess("You have left the team.");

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

            <div className="mx-auto max-w-4xl">

                <Link
                    to={`/participant/hackathons/${id}`}
                    className="link link-primary"
                >
                    ← Back to Hackathon Details
                </Link>

                <h1 className="mt-5 text-3xl font-bold">
                    Manage Team
                </h1>

                <p className="mb-6 mt-2 text-base-content/70">
                    {hackathon.title}
                </p>


                {/* Mock User Selection */}

                <div className="card mb-6 bg-base-100 shadow-md">

                    <div className="card-body">

                        <label className="font-semibold">
                            Testing as
                        </label>

                        <select
                            className="select select-bordered w-full"
                            value={user.userId}
                            onChange={handleUserChange}
                        >

                            <option value={currentUser.userId}>
                                {currentUser.name}
                            </option>

                            <option value={secondUser.userId}>
                                {secondUser.name}
                            </option>

                        </select>

                    </div>

                </div>


                {/* Messages */}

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


                {/* No Team Available */}

                {!team ? (

                    <div className="card bg-base-100 shadow-md">

                        <div className="card-body text-center">

                            <h2 className="text-xl font-bold">
                                You do not belong to a team.
                            </h2>

                            <p>
                                Create or join a team to participate.
                            </p>

                            <div className="flex flex-wrap justify-center gap-4">

                                <Link
                                    to={`/participant/hackathons/${id}/create-team`}
                                    className="btn btn-primary"
                                >
                                    Create Team
                                </Link>

                                <Link
                                    to={`/participant/hackathons/${id}/join-team`}
                                    className="btn btn-outline"
                                >
                                    Join Team
                                </Link>

                            </div>

                        </div>

                    </div>

                ) : (

                    <>

                        {/* Team Information */}

                        <div className="card mb-6 bg-base-100 shadow-md">

                            <div className="card-body">

                                {team.teamLogoUrl && (
                                    <img
                                        src={team.teamLogoUrl}
                                        alt="Team Logo"
                                        className="h-20 w-20 rounded-lg object-cover"
                                    />
                                )}

                                <h2 className="card-title text-2xl">
                                    {team.teamName}
                                </h2>

                                <div className="grid grid-cols-2 gap-4">

                                    <div>

                                        <p className="text-base-content/70">
                                            Team Members
                                        </p>

                                        <p className="text-2xl font-bold">
                                            {team.members.length}
                                            /{hackathon.teamSizeMax}
                                        </p>

                                    </div>

                                    <div>

                                        <p className="text-base-content/70">
                                            Available Slots
                                        </p>

                                        <p className="text-2xl font-bold">
                                            {hackathon.teamSizeMax -
                                                team.members.length}
                                        </p>

                                    </div>

                                </div>

                                <progress
                                    className="progress progress-primary mt-3 w-full"
                                    value={team.members.length}
                                    max={hackathon.teamSizeMax}
                                />

                                {team.members.length >=
                                    hackathon.teamSizeMin ? (

                                    <p className="mt-2 text-success">
                                        Minimum team size satisfied.
                                    </p>

                                ) : (

                                    <p className="mt-2 text-warning">
                                        Minimum {hackathon.teamSizeMin}
                                        {" "}members required.
                                    </p>

                                )}

                            </div>

                        </div>


                        {/* Team Members */}

                        <div className="card mb-6 bg-base-100 shadow-md">

                            <div className="card-body">

                                <h2 className="card-title">
                                    Team Members
                                </h2>

                                {team.members.map(member => (

                                    <div
                                        key={member.userId}
                                        className="flex flex-wrap items-center justify-between gap-3 border-b border-base-300 py-4"
                                    >

                                        <div>

                                            <p className="font-semibold">
                                                {member.name}
                                            </p>

                                            <p className="text-sm text-base-content/70">
                                                {member.email}
                                            </p>

                                        </div>

                                        <div className="flex items-center gap-3">

                                            <span
                                                className={
                                                    member.isCaptain
                                                        ? "badge badge-primary"
                                                        : "badge badge-outline"
                                                }
                                            >
                                                {member.isCaptain
                                                    ? "Captain"
                                                    : "Member"}
                                            </span>

                                            {isCaptain &&
                                                !member.isCaptain && (

                                                <button
                                                    className="btn btn-error btn-outline btn-sm"
                                                    onClick={() =>
                                                        handleRemove(
                                                            member.userId
                                                        )
                                                    }
                                                >
                                                    Remove
                                                </button>

                                            )}

                                        </div>

                                    </div>

                                ))}

                            </div>

                        </div>


                        {/* Leave Team Button */}

                        {!isCaptain && (

                            <div className="flex justify-end">

                                <button
                                    className="btn btn-error btn-outline"
                                    onClick={handleLeave}
                                >
                                    Leave Team
                                </button>

                            </div>

                        )}

                    </>

                )}

            </div>

        </div>

    );
}

export default ManageTeam;