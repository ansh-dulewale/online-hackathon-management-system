import { Link } from "react-router-dom";

function UnauthorizedPage() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen gap-4">

            <h1 className="text-6xl font-bold text-red-500">
                403
            </h1>

            <h2 className="text-2xl font-bold">
                Access Denied
            </h2>

            <p className="text-gray-500">
                You do not have permission to access this page.
            </p>

            <Link
                to="/"
                className="bg-blue-500 text-white px-5 py-2 rounded"
            >
                Back to Home
            </Link>

        </div>
    );
}

export default UnauthorizedPage;