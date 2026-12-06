
import React from "react";

function OrganizerHeader() {
  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-6">

      <div>
        <h1 className="text-3xl font-bold">
          Organizer Dashboard
        </h1>

        <p className="text-base-content/70 mt-1">
          Manage your hackathons and track their performance.
        </p>
      </div>

      <div className="text-sm text-base-content/70">
        Welcome, Organizer!
      </div>

    </div>
  );
}

export default OrganizerHeader;
