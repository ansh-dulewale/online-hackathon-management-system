import { useState } from 'react';
import { findUserByEmail } from '../data/users'
import Google from '../assets/Images/Register/Google.png';
import { useAuth } from '../context/AuthContext';
import { useLocation, useNavigate } from "react-router-dom";

function LoginPage() {
    const navigate = useNavigate()
    const { state } = useLocation()
    const { login } = useAuth()

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [errors, setErrors] = useState({});

    const [loginError, setLoginError] = useState("")


    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
            newErrors.email = "Invalid email address";
        }

        if (!formData.password) {
            newErrors.password = "Password is required";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault()

        setLoginError("")

        if (!validateForm()) return;

        const user = findUserByEmail(formData.email)

        if (!user || user.password !== formData.password) {
            setLoginError("Invalid email or password")
            return;
        }

        const loggedInUser = {
            userId: user.userId,
            name: user.name,
            email: user.email,
            role: user.role
        }

        login(loggedInUser)

        if (state?.returnTo?.startsWith("/") && !state.returnTo.startsWith("//") &&
            (!state.allowedRoles || state.allowedRoles.includes(loggedInUser.role))) {
            navigate(state.returnTo, { replace: true });
        } else if (loggedInUser.role === "ORGANIZER") {
            navigate("/organizer/dashboard", { replace: true });
        } else if (loggedInUser.role === "PARTICIPANT") {
            navigate("/participant/dashboard", { replace: true });
        }

        console.log("Login Successful", loggedInUser)
    }


    return (
        <div>
            <p className="flex justify-center">Login</p>

            <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-white w-auto px-8 pt-6 pb-8 mb-4"
            >

                <div className="mb-4">
                    <label
                        className="block text-gray-700 text-sm font-bold mb-2"
                        htmlFor="email"
                    >
                        Email
                    </label>

                    <input
                        className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none ${errors.email
                            ? "border-red-500"
                            : "border-gray-300"
                            }`}
                        id="email"
                        name="email"
                        type="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleChange}
                        autoComplete="email"
                    />

                    {errors.email && (
                        <p className="text-red-500 text-xs italic mt-1">
                            {errors.email}
                        </p>
                    )}
                </div>

                <div className="mb-4">
                    <label
                        className="block text-gray-700 text-sm font-bold mb-2"
                        htmlFor="password"
                    >
                        Password
                    </label>

                    <input
                        className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none ${errors.password
                            ? "border-red-500"
                            : "border-gray-300"
                            }`}
                        id="password"
                        name="password"
                        type="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                        autoComplete="current-password"
                    />

                    {errors.password && (
                        <p className="text-red-500 text-xs italic mt-1">
                            {errors.password}
                        </p>
                    )}
                </div>

                {loginError && (
                    <p className="text-red-500">{loginError}</p>
                )}

                <button
                    className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none"
                    type="submit"
                >
                    Login
                </button>

                <button
                    className="flex w-50 items-center mt-5 border-2 rounded-2xl p-1"
                    type="button"
                >
                    <img
                        src={Google}
                        alt="Google"
                        className="w-10 h-10"
                    />
                    Login With Google
                </button>

            </form>
        </div>
    );
}

export default LoginPage;
