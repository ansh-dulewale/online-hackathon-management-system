import { useState } from "react";
import { Link } from "react-router";
import { getParticipantHackathons } from "../../data/hackathons/hackathonStore";

function BrowseHackathons() {

    // Sample hackathon data
    const hackathons = [
        ...getParticipantHackathons().reverse(),
        {
            id: 1,
            title: "AI Innovation Challenge",
            category: "Artificial Intelligence",
            description: "Build innovative solutions using Artificial Intelligence.",
            status: "Upcoming",
            registrationOpen: true,
        },
        {
            id: 2,
            title: "Web Development Hackathon",
            category: "Web Development",
            description: "Create modern and responsive web applications.",
            status: "Upcoming",
            registrationOpen: true,
        },
        {
            id: 3,
            title: "Cyber Security Challenge",
            category: "Cyber Security",
            description: "Solve real-world cyber security problems.",
            status: "Ongoing",
            registrationOpen: false,
        },
        {
            id: 4,
            title: "Data Science Hackathon",
            category: "Data Science",
            description: "Explore data and build intelligent solutions.",
            status: "Completed",
            registrationOpen: false,
        },
    ];

    // State for search and status filter
    const [searchText, setSearchText] = useState("");
    const [selectedStatus, setSelectedStatus] = useState("All");

    // Filter hackathons based on search text and status
    const filteredHackathons = hackathons.filter((hackathon) => {

        const matchesSearch =
            hackathon.title.toLowerCase().includes(searchText.toLowerCase()) ||
            hackathon.category.toLowerCase().includes(searchText.toLowerCase());

        const matchesStatus =
            selectedStatus === "All" ||
            hackathon.status === selectedStatus;

        return matchesSearch && matchesStatus;
    });

    return (
        <div className="min-h-screen bg-base-200 px-4 py-8 md:px-10">

            {/* Page heading */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold">
                    Explore Hackathons
                </h1>

                <p className="mt-2 text-base-content/70">
                    Discover hackathons and find your next challenge.
                </p>
            </div>

            {/* Search bar */}
            <div className="mb-6">
                <input
                    type="text"
                    placeholder="Search by hackathon name or category..."
                    className="input input-bordered w-full bg-base-100"
                    value={searchText}
                    onChange={(event) => setSearchText(event.target.value)}
                />
            </div>

            {/* Status filters */}
            <div className="mb-8 flex flex-wrap gap-3">
                {["All", "Upcoming", "Ongoing", "Completed"].map((status) => (
                    <button
                        key={status}
                        onClick={() => setSelectedStatus(status)}
                        className={`btn ${selectedStatus === status
                                ? "btn-primary"
                                : "btn-outline"
                            }`}
                    >
                        {status}
                    </button>
                ))}
            </div>

            {/* Hackathon cards */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">

                {filteredHackathons.length > 0 ? (

                    filteredHackathons.map((hackathon) => (

                        <div
                            key={hackathon.id}
                            className="card bg-base-100 shadow-md"
                        >
                            <div className="card-body">

                                <h2 className="card-title">
                                    {hackathon.title}
                                </h2>

                                {hackathon.category && <p className="text-sm text-primary font-medium">
                                    {hackathon.category}
                                </p>}

                                <p className="text-base-content/70">
                                    {hackathon.description}
                                </p>

                                <div className="mt-3 flex flex-wrap gap-2">

                                    <span className="badge badge-outline">
                                        {hackathon.status}
                                    </span>

                                    {hackathon.registrationOpen && (
                                        <span className="badge badge-success">
                                            Open for Registration
                                        </span>
                                    )}

                                </div>

                                <div className="card-actions mt-4 justify-end">
                                    <Link
                                        to={`/participant/hackathons/${hackathon.id}`}
                                        className="btn btn-primary btn-sm"
                                    >
                                        View Details
                                    </Link>
                                </div>

                            </div>
                        </div>

                    ))

                ) : (

                    <div className="col-span-full py-10 text-center">
                        <h2 className="text-xl font-semibold">
                            No Hackathons Found
                        </h2>

                        <p className="mt-2 text-base-content/70">
                            Try changing your search or filter.
                        </p>
                    </div>

                )}

            </div>

        </div>
    );
}

export default BrowseHackathons;
