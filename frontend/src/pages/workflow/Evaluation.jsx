import { useState } from "react";
import { useParams, Link } from "react-router";

import { hackathons } from "./mockData";

import {
    getSubmissionById,
    saveEvaluation
} from "./submissionService";


const criteria = [

    { key: "innovation", label: "Innovation" },

    {
        key: "technicalImplementation",
        label: "Technical Implementation"
    },

    { key: "uiUx", label: "UI/UX" },

    { key: "impact", label: "Impact" },

    { key: "presentation", label: "Presentation" }
];


function Evaluation() {

    const { id, submissionId } = useParams();

    const hackathon = hackathons.find(
        item => item.hackathonId === Number(id)
    );

    const submission = getSubmissionById(submissionId);


    // Initialize marks

    const [scores, setScores] = useState({

        innovation:
            submission?.evaluation?.innovation ?? "",

        technicalImplementation:
            submission?.evaluation?.technicalImplementation ?? "",

        uiUx:
            submission?.evaluation?.uiUx ?? "",

        impact:
            submission?.evaluation?.impact ?? "",

        presentation:
            submission?.evaluation?.presentation ?? ""
    });


    const [feedback, setFeedback] = useState(
        submission?.evaluation?.feedback ?? ""
    );

    const [error, setError] = useState("");

    const [success, setSuccess] = useState("");

    const [isEvaluated, setIsEvaluated] = useState(
        Boolean(submission?.evaluation)
    );


    // Calculate total dynamically

    const totalScore = criteria.reduce(
        (total, criterion) =>
            total + Number(scores[criterion.key] || 0),
        0
    );


    // Handle marks change

    const handleScoreChange = (key, value) => {

        setScores(previousScores => ({

            ...previousScores,

            [key]: value
        }));

        setSuccess("");
        setError("");
    };


    // Save evaluation

    const handleSubmit = (event) => {

        event.preventDefault();

        setError("");
        setSuccess("");

        try {

            saveEvaluation(
                id,
                submissionId,
                scores,
                feedback
            );

            setIsEvaluated(true);

            setSuccess(
                "Evaluation saved successfully."
            );

        } catch (error) {

            setError(error.message);
        }
    };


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


    const isLocked = Boolean(
        submission.resultPublished
    );


    return (

        <div className="min-h-screen bg-base-200 px-4 py-8">

            <div className="mx-auto max-w-4xl">

                <Link
                    to={`/organizer/hackathons/${id}/submissions/${submissionId}`}
                    className="link link-primary"
                >
                    ← Back to Submission Details
                </Link>


                <h1 className="mt-5 text-3xl font-bold">
                    {isEvaluated
                        ? "Edit Evaluation"
                        : "Evaluate Project"}
                </h1>

                <p className="mb-6 mt-2 text-base-content/70">
                    {hackathon.title}
                </p>


                {/* Project Information */}

                <div className="card mb-6 bg-base-100 shadow-md">

                    <div className="card-body">

                        <p className="text-base-content/70">
                            Team Name
                        </p>

                        <h2 className="text-xl font-bold">
                            {submission.teamName}
                        </h2>

                        <p className="text-base-content/70">
                            Project Title
                        </p>

                        <h2 className="text-xl font-bold">
                            {submission.projectTitle}
                        </h2>

                    </div>

                </div>


                {isLocked && (

                    <div className="alert alert-info mb-5">
                        Results are published.
                        Evaluation is locked.
                    </div>

                )}


                <form onSubmit={handleSubmit}>


                    {/* Evaluation Criteria */}

                    <div className="card mb-6 bg-base-100 shadow-md">

                        <div className="card-body">

                            <h2 className="card-title mb-4">
                                Evaluation Criteria
                            </h2>


                            {criteria.map(criterion => (

                                <div
                                    key={criterion.key}
                                    className="mb-4"
                                >

                                    <label
                                        htmlFor={criterion.key}
                                        className="font-semibold"
                                    >
                                        {criterion.label}
                                    </label>

                                    <div className="flex items-center gap-3 mt-2">

                                        <input
                                            id={criterion.key}
                                            type="number"
                                            min="0"
                                            max="20"
                                            step="1"
                                            required
                                            disabled={isLocked}
                                            value={scores[criterion.key]}
                                            onChange={event =>
                                                handleScoreChange(
                                                    criterion.key,
                                                    event.target.value
                                                )
                                            }
                                            className="input input-bordered w-full"
                                            placeholder="Enter marks"
                                        />

                                        <span className="font-semibold">
                                            /20
                                        </span>

                                    </div>

                                </div>

                            ))}


                            <div className="divider"></div>


                            {/* Total Score */}

                            <div className="flex items-center justify-between">

                                <h2 className="text-xl font-bold">
                                    Total Score
                                </h2>

                                <h2 className="text-3xl font-bold text-primary">
                                    {totalScore}/100
                                </h2>

                            </div>

                            <progress
                                className="progress progress-primary mt-3 w-full"
                                value={totalScore}
                                max={100}
                            />

                        </div>

                    </div>


                    {/* Feedback */}

                    <div className="card mb-6 bg-base-100 shadow-md">

                        <div className="card-body">

                            <h2 className="card-title">
                                Organizer Feedback
                            </h2>

                            <textarea
                                className="textarea textarea-bordered w-full"
                                rows={5}
                                maxLength={1000}
                                disabled={isLocked}
                                value={feedback}
                                onChange={event => {
                                    setFeedback(event.target.value);
                                    setSuccess("");
                                }}
                                placeholder="Enter project strengths and areas for improvement..."
                            />

                            <p className="text-right text-sm text-base-content/60">
                                {feedback.length}/1000
                            </p>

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
                            to={`/organizer/hackathons/${id}/submissions/${submissionId}`}
                            className="btn btn-outline"
                        >
                            Back
                        </Link>

                        <button
                            type="submit"
                            disabled={isLocked}
                            className="btn btn-primary"
                        >
                            {isEvaluated
                                ? "Update Evaluation"
                                : "Save Evaluation"}
                        </button>

                    </div>

                </form>

            </div>

        </div>

    );
}

export default Evaluation;