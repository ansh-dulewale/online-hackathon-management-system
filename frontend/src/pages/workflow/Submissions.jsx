import { useState } from "react";
import { useParams, Link } from "react-router";

import { hackathons } from "./mockData";

import {
    getSubmissionsByHackathon
} from "./submissionService";

function Submissions() {

    const { id } = useParams();

    const hackathon = hackathons.find(
        item => item.hackathonId === Number(id)
    );

    const submissions = getSubmissionsByHackathon(id);

    const [search, setSearch] = useState("");

    const [statusFilter, setStatusFilter] = useState("ALL");


    // Calculate statistics

    const total = submissions.length;

    const pending = submissions.filter(
        item => item.status === "PENDING"
    ).length;

    const evaluated = submissions.filter(
        item => item.status === "EVALUATED"
    ).length;


    // Search and filter submissions

    const filteredSubmissions = submissions.filter(item => {

        const matchesSearch =
            item.teamName.toLowerCase()
                .includes(search.trim().toLowerCase()) ||

            item.projectTitle.toLowerCase()
                .includes(search.trim().toLowerCase());

        const matchesStatus =
            statusFilter === "ALL" ||
            item.status === statusFilter;

        return matchesSearch && matchesStatus;
    });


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

                <div className="flex flex-wrap items-center justify-between gap-3">

                    <h1 className="text-3xl font-bold">
                        Project Submissions
                    </h1>

                    <Link
                        to={`/organizer/hackathons/${id}/results`}
                        className="btn btn-primary"
                    >
                        View Results
                    </Link>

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

                            <p>Pending Evaluation</p>

                            <h2 className="text-3xl font-bold text-warning">
                                {pending}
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

                </div>


                {/* Search and Filter */}

                <div className="card bg-base-100 shadow-md mb-6">

                    <div className="card-body">

                        <div className="flex flex-col gap-4 md:flex-row">

                            <input
                                type="text"
                                placeholder="Search team or project..."
                                className="input input-bordered flex-1"
                                value={search}
                                onChange={e =>
                                    setSearch(e.target.value)
                                }
                            />

                            <select
                                className="select select-bordered"
                                value={statusFilter}
                                onChange={e =>
                                    setStatusFilter(e.target.value)
                                }
                            >

                                <option value="ALL">
                                    All Submissions
                                </option>

                                <option value="PENDING">
                                    Pending
                                </option>

                                <option value="EVALUATED">
                                    Evaluated
                                </option>

                            </select>

                        </div>

                    </div>

                </div>


                {/* Submission Table */}

                <div className="card bg-base-100 shadow-md">

                    <div className="card-body">

                        <h2 className="card-title mb-4">
                            Submitted Projects
                        </h2>

                        <div className="overflow-x-auto">

                            <table className="table table-zebra">

                                <thead>

                                    <tr>
                                        <th>Sr. No.</th>
                                        <th>Team Name</th>
                                        <th>Project Title</th>
                                        <th>Submitted On</th>
                                        <th>Status</th>
                                        <th>Repository</th>
                                        <th>Action</th>
                                    </tr>

                                </thead>

                                <tbody>

                                    {filteredSubmissions.map(
                                        (item, index) => (

                                        <tr key={item.submissionId}>

                                            <td>{index + 1}</td>

                                            <td>{item.teamName}</td>

                                            <td>{item.projectTitle}</td>

                                            <td>
                                                {new Date(
                                                    item.submittedAt
                                                ).toLocaleDateString("en-IN")}
                                            </td>

                                            <td>

                                                <span className={
                                                    item.status === "EVALUATED"
                                                        ? "badge badge-success"
                                                        : "badge badge-warning"
                                                }>

                                                    {item.status}

                                                </span>

                                            </td>

                                            <td>

                                                <a
                                                    href={item.githubUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="link link-primary"
                                                >
                                                    GitHub
                                                </a>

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


                                    {filteredSubmissions.length === 0 && (

                                        <tr>

                                            <td
                                                colSpan={7}
                                                className="text-center py-8"
                                            >
                                                No submissions found.
                                            </td>

                                        </tr>

                                    )}

                                </tbody>

                            </table>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );
}

export default Submissions;