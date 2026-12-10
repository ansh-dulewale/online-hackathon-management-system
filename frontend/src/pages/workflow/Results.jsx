import { useState } from "react";
import { useParams, Link } from "react-router";

import { getOrganizerEvent, getParticipantEvent } from "../../data/hackathons/participantEvents";

import {
    getSubmissionsByHackathon,
    getRankings,
    areResultsPublished,
    publishResults
} from "./submissionService";


function Results() {

    const { id } = useParams();

    const hackathon = getOrganizerEvent(id);

    const submissions = getSubmissionsByHackathon(id);

    const [rankings, setRankings] = useState(
        () => getRankings(id)
    );

    const [published, setPublished] = useState(
        () => areResultsPublished(id)
    );

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");


    // Calculate statistics

    const total = submissions.length;

    const evaluated = submissions.filter(
        item =>
            item.status === "EVALUATED" &&
            item.evaluation
    ).length;

    const pending = total - evaluated;


    // Publish results

    const handlePublish = () => {

        const confirmed = window.confirm(
            "Are you sure you want to publish results? " +
            "Evaluations cannot be modified after publication."
        );

        if (!confirmed) {
            return;
        }

        setError("");
        setSuccess("");

        try {

            const results = publishResults(id);

            setRankings(results);

            setPublished(true);

            setSuccess(
                "Hackathon results published successfully!"
            );

        } catch (error) {

            setError(error.message);
        }
    };


    // Display rank

    const getRankLabel = (rank) => {

        switch (rank) {

            case 1:
                return "🥇 1";

            case 2:
                return "🥈 2";

            case 3:
                return "🥉 3";

            default:
                return rank;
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

            <div className="mx-auto max-w-6xl">

                <Link
                    to={`/organizer/hackathons/${id}/submissions`}
                    className="link link-primary"
                >
                    ← Back to Submissions
                </Link>


                <div className="flex flex-wrap items-center justify-between gap-3 mt-5">

                    <h1 className="text-3xl font-bold">
                        Hackathon Results
                    </h1>

                    <span className={
                        published
                            ? "badge badge-success"
                            : "badge badge-warning"
                    }>
                        {published ? "Published" : "Draft"}
                    </span>

                </div>

                <p className="mb-6 mt-2 text-base-content/70">
                    {hackathon.title}
                </p>


                {/* Statistics */}

                <div className="grid grid-cols-1 gap-4 mb-6 sm:grid-cols-3">

                    <div className="card bg-base-100 shadow-md">

                        <div className="card-body">

                            <p>Total Submissions</p>

                            <h2 className="text-3xl font-bold">
                                {total}
                            </h2>

                        </div>

                    </div>


                    <div className="card bg-base-100 shadow-md">

                        <div className="card-body">

                            <p>Evaluated</p>

                            <h2 className="text-3xl font-bold text-success">
                                {evaluated}
                            </h2>

                        </div>

                    </div>


                    <div className="card bg-base-100 shadow-md">

                        <div className="card-body">

                            <p>Pending Evaluation</p>

                            <h2 className="text-3xl font-bold text-warning">
                                {pending}
                            </h2>

                        </div>

                    </div>

                </div>


                {/* Publication Status */}

                {published ? (

                    <div className="alert alert-success mb-6">
                        <span>Results have been published. All evaluations are locked.</span>
                        {getParticipantEvent(id) && (
                            <Link to={`/participant/leaderboard/${id}`} className="btn btn-sm">
                                View Participant Leaderboard
                            </Link>
                        )}
                    </div>

                ) : total === 0 ? (

                    <div className="alert alert-warning mb-6">
                        No submissions available for this hackathon.
                    </div>

                ) : pending > 0 ? (

                    <div className="alert alert-warning mb-6">

                        {pending} submission(s) are pending evaluation.
                        Complete all evaluations before publishing.

                    </div>

                ) : (

                    <div className="alert alert-success mb-6">
                        All submissions have been evaluated.
                        Results are ready to publish.
                    </div>

                )}


                {/* Ranking Table */}

                <div className="card bg-base-100 shadow-md mb-6">

                    <div className="card-body">

                        <h2 className="card-title mb-4">

                            {published
                                ? "Final Rankings"
                                : "Provisional Rankings"}

                        </h2>

                        <div className="overflow-x-auto">

                            <table className="table table-zebra">

                                <thead>

                                    <tr>
                                        <th>Rank</th>
                                        <th>Team Name</th>
                                        <th>Project Title</th>
                                        <th>Total Score</th>
                                        <th>Action</th>
                                    </tr>

                                </thead>

                                <tbody>

                                    {rankings.map(item => (

                                        <tr key={item.submissionId}>

                                            <td className="font-bold">
                                                {getRankLabel(item.rank)}
                                            </td>

                                            <td>{item.teamName}</td>

                                            <td>{item.projectTitle}</td>

                                            <td className="font-semibold">

                                                {item.evaluation.totalScore}/100

                                            </td>

                                            <td>

                                                <Link
                                                    to={`/organizer/hackathons/${id}/submissions/${item.submissionId}`}
                                                    className="btn btn-primary btn-sm"
                                                >
                                                    View Details
                                                </Link>

                                            </td>

                                        </tr>

                                    ))}


                                    {rankings.length === 0 && (

                                        <tr>

                                            <td
                                                colSpan={5}
                                                className="text-center py-8"
                                            >
                                                No evaluated submissions found.
                                            </td>

                                        </tr>

                                    )}

                                </tbody>

                            </table>

                        </div>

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


                {/* Action Buttons */}

                <div className="flex flex-wrap justify-end gap-3">

                    <Link
                        to={`/organizer/hackathons/${id}/submissions`}
                        className="btn btn-outline"
                    >
                        Back to Submissions
                    </Link>

                    <button
                        className="btn btn-primary"
                        onClick={handlePublish}
                        disabled={
                            published ||
                            pending > 0 ||
                            total === 0
                        }
                    >
                        {published
                            ? "Results Published"
                            : "Publish Results"}
                    </button>

                </div>

            </div>

        </div>

    );
}

export default Results;
