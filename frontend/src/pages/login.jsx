import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Mail, Lock } from "lucide-react";
import Layout from "../components/layout";
import axiosInstance from "../utils/axiosInstance";
import { AuthContext } from "../context/AuthContext";

export default function LoginPage() {
    const { checkAuth } = useContext(AuthContext);
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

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
        setLoading(true);

        try {
            console.log("[Login] Submitting login for:", formData.email);
            await axiosInstance.post("/auth/login", formData);
            
            console.log("[Login] Calling checkAuth()...");
            await checkAuth();
            navigate("/");
        } catch (error) {
            console.error("[Login] Error:", error);
            const backendMessage = error?.response?.data?.message;
            setErrorMessage(backendMessage || "Login failed. Please try again.");
        } finally {
            setLoading(false);
        }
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
                            <h1 className="text-4xl font-bold text-white mb-2">Login</h1>
                            <p className="text-slate-400 text-sm">Please sign in to continue</p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            {errorMessage && (
                                <p className="text-sm text-red-400 text-center">{errorMessage}</p>
                            )}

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

                            {/* Forgot Password Link */}
                            <div className="text-right">
                                <Link
                                    to="#"
                                    className="text-sm text-red-400 hover:text-red-300 transition font-medium"
                                >
                                    Forgot password?
                                </Link>
                            </div>

                            {/* Submit Button */}
                            <motion.button
                                type="submit"
                                disabled={loading}
                                className="w-full py-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold rounded-full transition active:scale-95 mt-6 disabled:opacity-50"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                {loading ? "Logging in..." : "Login"}
                            </motion.button>
                        </form>

                        {/* Sign Up Link */}
                        <div className="text-center">
                            <p className="text-slate-400 text-sm">
                                Don't have an account?{" "}
                                <Link to="/signup" className="text-blue-400 hover:text-blue-300 font-semibold transition">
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
