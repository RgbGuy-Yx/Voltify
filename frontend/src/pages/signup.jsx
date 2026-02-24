import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { User, Mail, Lock } from "lucide-react";
import Layout from "../components/layout";
import axiosInstance from "../utils/axiosInstance";
import { AuthContext } from "../context/AuthContext";

export default function SignupPage() {
    const { checkAuth } = useContext(AuthContext);
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMessage("");

        // Validate passwords match
        if (formData.password !== formData.confirmPassword) {
            setErrorMessage("Passwords do not match");
            return;
        }

        // Validate all fields are filled
        if (!formData.name || !formData.email || !formData.password) {
            setErrorMessage("All fields are required");
            return;
        }

        setLoading(true);

        try {
            const payload = {
                name: formData.name,
                email: formData.email,
                password: formData.password,
            };
            
            console.log("[Signup] Sending payload:", payload);
            
            const response = await axiosInstance.post("/auth/signup", payload);
            
            console.log("[Signup] Response status:", response.status);
            console.log("[Signup] Response data:", response.data);
            
            console.log("[Signup] Signup successful, calling checkAuth()");
            await checkAuth();
            console.log("[Signup] Auth check complete, navigating to /generate");
            navigate("/generate");
        } catch (error) {
            const status = error?.response?.status;
            const errorData = error?.response?.data;
            
            console.log("[Signup] Error status:", status);
            console.log("[Signup] Error data:", errorData);
            console.log("[Signup] Full error:", error);
            
            // Handle specific error messages from backend
            if (status === 409) {
                setErrorMessage("User already exists with this email");
            } else if (status === 400) {
                setErrorMessage(errorData?.message || "Invalid email or weak password");
            } else if (errorData?.message) {
                setErrorMessage(errorData.message);
            } else {
                setErrorMessage("Signup failed. Please try again.");
            }
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleSignIn = () => {
        window.location.href = `${apiBaseUrl}/api/auth/google`;
    };

    return (
        <Layout>
            <div className="relative flex items-center justify-center min-h-[calc(100vh-200px)] py-20 px-4">
                {/* Background Gradient Blobs */}
                <motion.div 
                    className="fixed top-0 left-0 w-full h-full -z-20 pointer-events-none"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                >
                    <motion.div 
                        className="absolute top-20 -right-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"
                        animate={{ 
                            x: [0, 30, 0],
                            y: [0, -30, 0]
                        }}
                        transition={{ duration: 8, repeat: Infinity }}
                    />
                    <motion.div 
                        className="absolute -bottom-20 -left-40 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl"
                        animate={{ 
                            x: [0, -30, 0],
                            y: [0, 30, 0]
                        }}
                        transition={{ duration: 10, repeat: Infinity }}
                    />
                </motion.div>

                <motion.div
                    className="w-full max-w-md"
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 320, damping: 70, mass: 1 }}
                >
                    {/* Card Container */}
                    <div className="bg-slate-900/80 backdrop-blur-sm border border-slate-700/50 rounded-3xl p-8 space-y-6">
                        {/* Header */}
                        <div className="text-center">
                            <h1 className="text-4xl font-bold text-white mb-2">Sign up</h1>
                            <p className="text-slate-400 text-sm">Please sign in to continue</p>
                        </div>

                        {/* Google Sign In Button */}
                        <motion.button
                            onClick={handleGoogleSignIn}
                            type="button"
                            className="w-full py-3 bg-white hover:bg-slate-100 text-slate-900 font-semibold rounded-full flex items-center justify-center gap-2 transition"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <svg className="w-5 h-5" viewBox="0 0 24 24">
                                <path
                                    fill="currentColor"
                                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                                />
                                <path
                                    fill="currentColor"
                                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                                />
                                <path
                                    fill="currentColor"
                                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                                />
                                <path
                                    fill="currentColor"
                                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                                />
                            </svg>
                            Sign in with Google
                        </motion.button>

                        {/* Divider */}
                        <div className="flex items-center gap-3">
                            <div className="flex-1 h-px bg-slate-700"></div>
                            <span className="text-slate-500 text-sm font-medium">or</span>
                            <div className="flex-1 h-px bg-slate-700"></div>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            {errorMessage && (
                                <p className="text-sm text-red-400 text-center">{errorMessage}</p>
                            )}

                            {/* Name Field */}
                            <div className="relative">
                                <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-500" />
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Name"
                                    required
                                    disabled={loading}
                                    className="w-full pl-12 pr-4 py-3 bg-slate-800/50 border border-slate-700 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder:text-slate-500 transition"
                                />
                            </div>

                            {/* Email Field */}
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-500" />
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Email id"
                                    required
                                    disabled={loading}
                                    className="w-full pl-12 pr-4 py-3 bg-slate-800/50 border border-slate-700 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder:text-slate-500 transition"
                                />
                            </div>

                            {/* Password Field */}
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-500" />
                                <input
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="Password"
                                    required
                                    disabled={loading}
                                    className="w-full pl-12 pr-4 py-3 bg-slate-800/50 border border-slate-700 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder:text-slate-500 transition"
                                />
                            </div>

                            {/* Confirm Password Field */}
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-500" />
                                <input
                                    type="password"
                                    name="confirmPassword"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    placeholder="Confirm password"
                                    required
                                    disabled={loading}
                                    className="w-full pl-12 pr-4 py-3 bg-slate-800/50 border border-slate-700 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder:text-slate-500 transition"
                                />
                            </div>

                            {/* Submit Button */}
                            <motion.button
                                type="submit"
                                disabled={loading}
                                className="w-full py-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold rounded-full transition active:scale-95 mt-6 disabled:opacity-50"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                {loading ? "Signing up..." : "Sign up"}
                            </motion.button>
                        </form>

                        {/* Login Link */}
                        <div className="text-center">
                            <p className="text-slate-400 text-sm">
                                Already have an account?{" "}
                                <Link to="/login" className="text-blue-400 hover:text-blue-300 font-semibold transition">
                                    click here
                                </Link>
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </Layout>
    );
}
