import { submissions } from "./mockData.js";

const STORAGE_KEY = "hackathon_submissions";


// Get all submissions

export const getSubmissions = () => {

    const data = localStorage.getItem(STORAGE_KEY);

    if (data !== null) {
        return JSON.parse(data);
    }

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(submissions)
    );

    return submissions;
};


// Save submissions

export const saveSubmissions = (data) => {

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(data)
    );
};


// Get submissions for a particular hackathon

export const getSubmissionsByHackathon = (hackathonId) => {

    return getSubmissions().filter(
        item => item.hackathonId === Number(hackathonId)
    );
};


// Get a particular submission

export const getSubmissionById = (submissionId) => {

    return getSubmissions().find(
        item => item.submissionId === Number(submissionId)
    );
};

export const saveEvaluation = (
    hackathonId,
    submissionId,
    scores,
    feedback
) => {

    const submissions = getSubmissions();

    const submission = submissions.find(
        item =>
            item.submissionId === Number(submissionId) &&
            item.hackathonId === Number(hackathonId)
    );

    if (!submission) {
        throw new Error("Submission not found.");
    }

    if (submission.resultPublished) {
        throw new Error(
            "Evaluation cannot be modified after result publication."
        );
    }

    const criteria = [
        "innovation",
        "technicalImplementation",
        "uiUx",
        "impact",
        "presentation"
    ];

    // Validate marks

    for (const criterion of criteria) {

        const marks = scores[criterion];

        if (
            marks === "" ||
            marks === undefined ||
            marks === null ||
            !Number.isInteger(Number(marks)) ||
            Number(marks) < 0 ||
            Number(marks) > 20
        ) {
            throw new Error(
                "All marks must be integers between 0 and 20."
            );
        }
    }

    // Calculate total marks

    const totalScore = criteria.reduce(
        (total, criterion) =>
            total + Number(scores[criterion]),
        0
    );

    // Store evaluation

    submission.evaluation = {

        innovation: Number(scores.innovation),

        technicalImplementation:
            Number(scores.technicalImplementation),

        uiUx: Number(scores.uiUx),

        impact: Number(scores.impact),

        presentation: Number(scores.presentation),

        totalScore: totalScore,

        feedback: feedback.trim(),

        evaluatedAt: new Date().toISOString()
    };

    // Update submission status

    submission.status = "EVALUATED";

    saveSubmissions(submissions);

    return submission;
};

export const getRankings = (hackathonId) => {

    const evaluatedSubmissions =
        getSubmissionsByHackathon(hackathonId)
            .filter(item =>
                item.status === "EVALUATED" &&
                item.evaluation
            )
            .sort((a, b) =>
                b.evaluation.totalScore -
                a.evaluation.totalScore
            );

    let rank = 0;

    return evaluatedSubmissions.map((item, index) => {

        if (
            index === 0 ||
            item.evaluation.totalScore !==
            evaluatedSubmissions[index - 1]
                .evaluation.totalScore
        ) {
            rank = index + 1;
        }

        return {
            ...item,
            rank: rank
        };
    });
};

export const areResultsPublished = (hackathonId) => {

    const submissions =
        getSubmissionsByHackathon(hackathonId);

    return submissions.length > 0 &&
        submissions.every(
            item => item.resultPublished === true
        );
};

export function getPublishedRankings(hackathonId) {
    const submissions = getSubmissionsByHackathon(hackathonId);
    if (!submissions.every(item => item.resultPublished === true && item.evaluation)) {
        return [];
    }

    return submissions
        .map(({ submissionId, rank, teamName, projectTitle, evaluation }) => ({
            submissionId,
            rank,
            teamName,
            projectTitle,
            score: evaluation.totalScore
        }))
        .sort((a, b) => a.rank - b.rank);
}

export const publishResults = (hackathonId) => {

    const submissions = getSubmissions();

    const hackathonSubmissions = submissions.filter(
        item => item.hackathonId === Number(hackathonId)
    );

    if (hackathonSubmissions.length === 0) {
        throw new Error("No submissions available.");
    }

    if (areResultsPublished(hackathonId)) {
        throw new Error("Results are already published.");
    }

    const pending = hackathonSubmissions.some(
        item =>
            item.status !== "EVALUATED" ||
            !item.evaluation
    );

    if (pending) {
        throw new Error(
            "Complete all evaluations before publishing results."
        );
    }

    const rankings = getRankings(hackathonId);

    const publishedAt = new Date().toISOString();

    const updatedSubmissions = submissions.map(item => {

        if (item.hackathonId !== Number(hackathonId)) {
            return item;
        }

        const rankedSubmission = rankings.find(
            result =>
                result.submissionId === item.submissionId
        );

        return {
            ...item,
            rank: rankedSubmission.rank,
            resultPublished: true,
            publishedAt: publishedAt
        };
    });

    saveSubmissions(updatedSubmissions);

    return getRankings(hackathonId);
};
