
import React from "react";

function StatCard({ title, value, description }) {
  return (
    <div className="card bg-base-100 shadow-md">
      <div className="card-body">

        <p className="text-base-content/70 text-sm">
          {title}
        </p>

        <h2 className="text-3xl font-bold">
          {value}
        </h2>

        <p className="text-sm text-base-content/60">
          {description}
        </p>

      </div>
    </div>
  );
}

export default StatCard;
