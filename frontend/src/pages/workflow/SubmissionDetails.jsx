import { useParams, Link } from "react-router";

import { hackathons } from "./mockData";

import {
    getSubmissionById
} from "./submissionService";

function SubmissionDetails() {

    const { id, submissionId } = useParams();

    const hackathon = hackathons.find(
        item => item.hackathonId === Number(id)
    );

    const submission = getSubmissionById(submissionId);


    // Validate hackathon

    if (!hackathon) {
        return (
            <div className="alert alert-error">
                Hackathon not found.
            </div>
        );
    }


    // Validate submission

    if (
        !submission ||
        submission.hackathonId !== Number(id)
    ) {
        return (
            <div className="alert alert-error">
                Submission not found for this hackathon.
            </div>
        );
    }


    return (

        <div className="min-h-screen bg-base-200 px-4 py-8">

            <div className="mx-auto max-w-4xl">

                <Link
                    to={`/organizer/hackathons/${id}/submissions`}
                    className="link link-primary"
                >
                    ← Back to Submissions
                </Link>

                <h1 className="mt-5 text-3xl font-bold">
                    Submission Details
                </h1>

                <p className="mb-6 mt-2 text-base-content/70">
                    {hackathon.title}
                </p>


                {/* Project Information */}

                <div className="card mb-6 bg-base-100 shadow-md">

                    <div className="card-body">

                        <div className="flex flex-wrap items-center justify-between gap-3">

                            <h2 className="card-title text-2xl">
                                {submission.projectTitle}
                            </h2>

                            <span className={
                                submission.status === "EVALUATED"
                                    ? "badge badge-success"
                                    : "badge badge-warning"
                            }>
                                {submission.status}
                            </span>

                        </div>

                        <div className="divider"></div>

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                            <div>

                                <p className="text-base-content/70">
                                    Team Name
                                </p>

                                <p className="font-semibold">
                                    {submission.teamName}
                                </p>

                            </div>

                            <div>

                                <p className="text-base-content/70">
                                    Submitted On
                                </p>

                                <p className="font-semibold">
                                    {new Date(
                                        submission.submittedAt
                                    ).toLocaleString("en-IN")}
                                </p>

                            </div>

                        </div>

                    </div>

                </div>


                {/* Project Description */}

                <div className="card mb-6 bg-base-100 shadow-md">

                    <div className="card-body">

                        <h2 className="card-title">
                            Project Description
                        </h2>

                        <p className="whitespace-pre-wrap">
                            {submission.description}
                        </p>

                    </div>

                </div>


                {/* Project Resources */}

                <div className="card mb-6 bg-base-100 shadow-md">

                    <div className="card-body">

                        <h2 className="card-title">
                            Project Resources
                        </h2>

                        <div className="flex flex-wrap gap-4 mt-3">

                            <a
                                href={submission.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-outline btn-primary"
                            >
                                View GitHub Repository
                            </a>

                            {submission.demoUrl ? (

                                <a
                                    href={submission.demoUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn-outline btn-primary"
                                >
                                    View Live Demo
                                </a>

                            ) : (

                                <span className="text-base-content/60 self-center">
                                    Demo not provided
                                </span>

                            )}

                        </div>

                    </div>

                </div>
                {/* Evaluation Section */}

                <div className="card mb-6 bg-base-100 shadow-md">

                    <div className="card-body">

                        <h2 className="card-title">
                            Project Evaluation
                        </h2>

                        {submission.evaluation ? (

                            <>

                                <p className="text-base-content/70">
                                    Total Score
                                </p>

                                <h2 className="text-3xl font-bold text-primary">
                                    {submission.evaluation.totalScore}/100
                                </h2>

                                <progress
                                    className="progress progress-primary w-full"
                                    value={submission.evaluation.totalScore}
                                    max={100}
                                />

                                <div className="divider"></div>

                                <h3 className="font-semibold">
                                    Organizer Feedback
                                </h3>

                                <p className="whitespace-pre-wrap">
                                    {submission.evaluation.feedback ||
                                        "No feedback provided."}
                                </p>

                            </>

                        ) : (

                            <p className="text-base-content/70">
                                No evaluation recorded for this project.
                            </p>

                        )}

                        <div className="card-actions justify-end mt-4">

                            <Link
                                to={`/organizer/hackathons/${id}/submissions/${submissionId}/evaluate`}
                                className="btn btn-primary"
                            >
                                {submission.resultPublished
                                    ? "View Evaluation"
                                    : submission.evaluation
                                        ? "Edit Evaluation"
                                        : "Evaluate Project"}
                            </Link>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );
}

export default SubmissionDetails;