import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { registerUser } from '../data/users';
import Google from '../assets/Images/Register/Google.png';

function RegisterPage() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        role: "PARTICIPANT"
    })

    const [errors, setErrors] = useState({})

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const validateForm = () => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = "Name is required";
        }

        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
            newErrors.email = "Invalid email address";
        }

        if (!formData.password) {
            newErrors.password = "Password is required";
        } else if (formData.password.length < 8) {
            newErrors.password = "Password must be at least 8 characters";
        }

        if (!formData.confirmPassword) {
            newErrors.confirmPassword = "Confirm your password";
        } else if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = "Passwords do not match";
        }

        if (!["PARTICIPANT", "ORGANIZER"].includes(formData.role)) {
            newErrors.role = "Invalid role";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!validateForm()) return;

        try {
            registerUser(formData);
            navigate("/login");
        } catch (error) {
            setErrors({ submit: error.message });
        }
    }

    return (
        <>
            <p className='flex justify-center'>Register</p>
            <form onSubmit={handleSubmit} 
            noValidate className="bg-white w-auto px-8 pt-6 pb-8 mb-4">
                <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">
                        Name
                    </label>
                    <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="name"
                        type="text" placeholder="Name" name="name" value={formData.name} onChange={handleChange} />
                    {errors.name && (
                        <p className="text-red-500 text-xs italic mt-1">
                            {errors.name}
                        </p>
                    )}
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
                        Email
                    </label>
                    <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="email" type="email" placeholder="Email" name="email" value={formData.email} onChange={handleChange} />
                    {errors.email && (
                        <p className="text-red-500 text-xs italic mt-1">
                            {errors.email}
                        </p>
                    )}
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
                        Password
                    </label>
                    <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="password" type="password" placeholder="Password" name="password" value={formData.password} onChange={handleChange} />
                    {errors.password && (
                        <p className="text-red-500 text-xs italic mt-1">
                            {errors.password}
                        </p>
                    )}
                </div>
                <div className="mb-6">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="repassword">
                        Confirm Password
                    </label>
                    <input className="shadow appearance-none border border-red-500 rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline" id="repassword" type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} />
                    {errors.confirmPassword && (
                        <p className="text-red-500 text-xs italic mt-1">
                            {errors.confirmPassword}
                        </p>
                    )}
                </div>
                <div className='mb-4'>
                    <label htmlFor='role'>Register As</label>
                    <select
                        name="role"
                        value={formData.role}
                        onChange={handleChange}
                    >
                        <option value="PARTICIPANT">Participant</option>
                        <option value="ORGANIZER">Organizer</option>
                    </select>
                </div>
                {errors.submit && <p role="alert" className="text-red-500 mb-4">{errors.submit}</p>}
                <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline" type="submit">
                    Register
                </button>

                <button className="flex w-50 items-center mt-5 border-2 rounded-2xl p-1" type="button">
                    <img src={Google} alt="Google" className='w-10 h-10' />
                    Register With Google
                </button>
            </form>
        </>
    )
}

export default RegisterPage
