import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { useAuth } from "../../context/AuthContext";
import { getParticipantEvent, getRegistrationWindow } from "../../data/hackathons/participantEvents";
import { getUserTeam, registerTeam } from "../workflow/teamService";

function HackathonRegistration() {
    const { id } = useParams();
    const navigate = useNavigate();

    const { user } = useAuth();
    const hackathon = getParticipantEvent(id);

    const existingTeam = getUserTeam(id, user.userId);
    const [teamName, setTeamName] = useState(existingTeam?.teamName ?? "");

    // Each item represents one invitation email field.
    const [memberEmails, setMemberEmails] = useState(() =>
        existingTeam?.members.filter(member => !member.isCaptain).map(member => member.email) ?? [""]
    );

    const [error, setError] = useState("");

    if (!hackathon || !getRegistrationWindow(hackathon).open) {
        return (
            <div className="min-h-screen bg-base-200 p-10 text-center">
                <h1 className="text-2xl font-bold">
                    {hackathon ? "Registration is currently unavailable" : "Hackathon Not Found"}
                </h1>

                <Link
                    to="/participant/hackathons"
                    className="btn btn-primary mt-5"
                >
                    Back to Hackathons
                </Link>
            </div>
        );
    }

    // Add another invitation email field.
    const addMemberField = () => {
        if (memberEmails.length < hackathon.teamSizeMax - 1) {
            setMemberEmails([...memberEmails, ""]);
        }
    };

    // Remove an invitation email field.
    const removeMemberField = (indexToRemove) => {
        setMemberEmails(
            memberEmails.filter((_, index) => index !== indexToRemove)
        );
    };

    // Update one invitation email.
    const updateMemberEmail = (indexToUpdate, value) => {
        setMemberEmails(
            memberEmails.map((email, index) =>
                index === indexToUpdate ? value : email
            )
        );
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        setError("");
        try {
            registerTeam(hackathon, user, teamName, memberEmails);
            navigate(`/participant/registration-confirmation?event=${id}`);
        } catch (error) {
            setError(error.message);
        }
    };

    return (
        <div className="min-h-screen bg-base-200 px-4 py-8 md:px-10">

            {/* Page heading */}
            <div className="mx-auto max-w-3xl">

                <Link
                    to={`/participant/hackathons/${hackathon.id}`}
                    className="link link-primary no-underline hover:underline"
                >
                    ← Back to Hackathon Details
                </Link>

                <div className="mb-8 mt-5">
                    <h1 className="text-3xl font-bold">
                        Hackathon Registration
                    </h1>

                    <p className="mt-2 text-base-content/70">
                        Register your team for {hackathon.title}.
                    </p>
                </div>

                <form onSubmit={handleSubmit}>

                    {/* Team leader details */}
                    <div className="card mb-6 bg-base-100 shadow-md">
                        <div className="card-body">

                            <h2 className="card-title">
                                Team Leader Information
                            </h2>

                            <p className="mb-3 text-sm text-base-content/60">
                                Enter the details of the participant creating this team.
                            </p>

                            <label className="form-control w-full">
                                <span className="label-text mb-2">
                                    Full Name
                                </span>

                                <input
                                    type="text"
                                    placeholder="Enter your full name"
                                    className="input input-bordered w-full"
                                    value={user.name}
                                    readOnly
                                    required
                                />
                            </label>

                            <label className="form-control mt-4 w-full">
                                <span className="label-text mb-2">
                                    Email Address
                                </span>

                                <input
                                    type="email"
                                    placeholder="Enter your registered email"
                                    className="input input-bordered w-full"
                                    value={user.email}
                                    readOnly
                                    required
                                />
                            </label>

                        </div>
                    </div>

                    {/* Team details */}
                    <div className="card mb-6 bg-base-100 shadow-md">
                        <div className="card-body">

                            <h2 className="card-title">
                                Team Information
                            </h2>

                            <label className="form-control mt-3 w-full">
                                <span className="label-text mb-2">
                                    Team Name
                                </span>

                                <input
                                    type="text"
                                    placeholder="Enter your team name"
                                    className="input input-bordered w-full"
                                    value={teamName}
                                    onChange={(event) =>
                                        setTeamName(event.target.value)
                                    }
                                    required
                                />
                            </label>

                            <div className="mt-4 rounded-lg bg-base-200 p-4">
                                <p className="font-semibold">
                                    Team Size Requirements
                                </p>

                                <p className="mt-1 text-sm text-base-content/70">
                                    Minimum: {hackathon.teamSizeMin} members
                                </p>

                                <p className="text-sm text-base-content/70">
                                    Maximum: {hackathon.teamSizeMax} members
                                </p>

                                <p className="mt-2 text-sm font-medium">
                                    You are the team leader and count as one member.
                                </p>
                            </div>

                        </div>
                    </div>

                    {/* Member invitations */}
                    <div className="card mb-6 bg-base-100 shadow-md">
                        <div className="card-body">

                            <h2 className="card-title">
                                Invite Team Members
                            </h2>

                            <p className="text-sm text-base-content/60">
                                Enter the registered email addresses of your teammates.
                                Teammates can sign in with these email addresses and join from the hackathon page.
                            </p>

                            {memberEmails.map((email, index) => (
                                <div key={index} className="mt-4">

                                    <label className="label">
                                        <span className="label-text">
                                            Member {index + 1} Email
                                        </span>
                                    </label>

                                    <div className="flex gap-2">

                                        <input
                                            type="email"
                                            placeholder="member@example.com"
                                            className="input input-bordered w-full"
                                            value={email}
                                            onChange={(event) =>
                                                updateMemberEmail(index, event.target.value)
                                            }
                                        />

                                        <button
                                            type="button"
                                            className="btn btn-error btn-outline"
                                            onClick={() => removeMemberField(index)}
                                            aria-label={`Remove member ${index + 1}`}
                                        >
                                            Remove
                                        </button>

                                    </div>
                                </div>
                            ))}

                            {memberEmails.length < hackathon.teamSizeMax - 1 && (
                                <button
                                    type="button"
                                    className="btn btn-outline btn-primary mt-5"
                                    onClick={addMemberField}
                                >
                                    + Add Team Member
                                </button>
                            )}

                        </div>
                    </div>

                    {/* Registration fee */}
                    <div className="card mb-6 bg-base-100 shadow-md">
                        <div className="card-body">

                            <h2 className="card-title">
                                Registration Summary
                            </h2>

                            <div className="flex justify-between">
                                <span>Registration Fee</span>

                                <span className="font-bold">
                                    {hackathon.registrationFee === 0
                                        ? "Free"
                                        : `₹${hackathon.registrationFee}`}
                                </span>
                            </div>

                            <p className="text-xs text-base-content/60">
                                This is the sample hackathon fee. Payment processing
                                will be integrated later.
                            </p>

                        </div>
                    </div>

                    {/* Error and success messages */}
                    {error && (
                        <div className="alert alert-error mb-5">
                            {error}
                        </div>
                    )}


                    {/* Submit */}
                    <div className="flex justify-end pb-8">
                        <button
                            type="submit"
                            className="btn btn-primary btn-lg"
                        >
                            Submit Registration
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
}

export default HackathonRegistration;
