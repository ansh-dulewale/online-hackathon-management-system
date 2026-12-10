import { useState } from "react";
import { useParams, Link } from "react-router";
import { useNavigate } from "react-router";
import { getParticipantHackathons } from "../../data/hackathons/hackathonStore";


// Temporary sample data.
// Later, this information will come from the backend.
const hackathons = [
    {
        id: 1,
        title: "AI Innovation Challenge",
        registrationFee: 500,
        teamSizeMin: 2,
        teamSizeMax: 4,
    },
    {
        id: 2,
        title: "Web Development Hackathon",
        registrationFee: 0,
        teamSizeMin: 1,
        teamSizeMax: 3,
    },
    {
        id: 3,
        title: "Cyber Security Challenge",
        registrationFee: 200,
        teamSizeMin: 2,
        teamSizeMax: 3,
    },
    {
        id: 4,
        title: "Data Science Hackathon",
        registrationFee: 0,
        teamSizeMin: 1,
        teamSizeMax: 4,
    },
];

function HackathonRegistration() {
    const { id } = useParams();
    const navigate = useNavigate();

    const hackathon = [...hackathons, ...getParticipantHackathons()].find(
        (item) => item.id === Number(id)
    );

    const [leaderName, setLeaderName] = useState("");
    const [leaderEmail, setLeaderEmail] = useState("");
    const [teamName, setTeamName] = useState("");

    // Each item represents one invitation email field.
    const [memberEmails, setMemberEmails] = useState([""]);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    if (!hackathon || hackathon.registrationOpen === false) {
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
        setSuccess(false);

        const validEmails = memberEmails
            .map((email) => email.trim().toLowerCase())
            .filter((email) => email !== "");

        const allEmails = [
            leaderEmail.trim().toLowerCase(),
            ...validEmails,
        ];

        const teamSize = 1 + validEmails.length;

        // Check minimum team size.
        if (teamSize < hackathon.teamSizeMin) {
            setError(
                `This hackathon requires at least ${hackathon.teamSizeMin} team members.`
            );
            return;
        }

        // Check maximum team size.
        if (teamSize > hackathon.teamSizeMax) {
            setError(
                `Maximum team size is ${hackathon.teamSizeMax} members.`
            );
            return;
        }

        // Check duplicate email addresses.
        if (new Set(allEmails).size !== allEmails.length) {
            setError(
                "The same email address cannot be entered more than once."
            );
            return;
        }

        // Frontend demonstration only.
        // Actual registration and invitations will be handled by the backend.

        const registrationData = {
            hackathonTitle: hackathon.title,
            teamName: teamName.trim(),
            leaderName: leaderName.trim(),
            leaderEmail: leaderEmail.trim(),
            memberEmails: validEmails,
        };

        navigate("/participant/registration-confirmation", {
            state: { registration: registrationData },
        });

        console.log("Registration details:", registrationData);

        setSuccess(true);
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
                                    value={leaderName}
                                    onChange={(event) =>
                                        setLeaderName(event.target.value)
                                    }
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
                                    value={leaderEmail}
                                    onChange={(event) =>
                                        setLeaderEmail(event.target.value)
                                    }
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
                                They must accept your invitations to join the team.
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

                    {success && (
                        <div className="alert alert-success mb-5">
                            Registration form validated successfully!
                            Backend submission and invitations are not connected yet.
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
