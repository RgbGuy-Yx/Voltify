import { useContext, useEffect, useRef, useState } from "react";
import { MenuIcon, XIcon } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import axiosInstance from "../utils/axiosInstance";
import voltifyLogo from "../assets/logo.svg";

export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const { user, checkAuth } = useContext(AuthContext);
    const desktopProfileRef = useRef(null);
    const mobileProfileRef = useRef(null);
    const navigate = useNavigate();

    const userInitial = user?.name?.trim()?.charAt(0)?.toUpperCase() || "U";

    useEffect(() => {
        const handleOutsideClick = (event) => {
            const clickedDesktopProfile = desktopProfileRef.current?.contains(event.target);
            const clickedMobileProfile = mobileProfileRef.current?.contains(event.target);

            if (!clickedDesktopProfile && !clickedMobileProfile) {
                setIsProfileOpen(false);
            }
        };

        document.addEventListener("mousedown", handleOutsideClick);
        return () => {
            document.removeEventListener("mousedown", handleOutsideClick);
        };
    }, []);

    const handleLogout = async () => {
        try {
            await axiosInstance.post("/auth/logout");
        } catch (error) {
            console.error("Logout failed:", error);
        } finally {
            await checkAuth();
            setIsProfileOpen(false);
            setIsMenuOpen(false);
            navigate("/");
        }
    };

    const navlinks = [
        {
            href: "/",
            text: "Home",
        },
        {
            href: "/generate",
            text: "Generate",
        },
        ...(user ? [
            {
                href: "/my-generation",
                text: "My Generation",
            },
        ] : [
            {
                href: "/about",
                text: "About Us",
            },
        ]),
        {
            href: "/community",
            text: "Community",
        },
    ];
    return (
        <>
            <motion.nav className="sticky top-0 z-50 flex items-center justify-between w-full h-18 px-6 md:px-16 lg:px-24 xl:px-32 backdrop-blur"
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1 }}
            >
                <Link to="/">
                    <img className="h-9 w-auto" src={voltifyLogo} width={138} height={36} alt="Voltify logo" />
                </Link>

                <div className="hidden lg:flex items-center gap-8 transition duration-500">
                    {navlinks.map((link) => (
                        <Link key={link.href} to={link.href} className="hover:text-slate-300 transition">
                            {link.text}
                        </Link>
                    ))}
                </div>

                <div className="hidden lg:flex items-center">
                    {!user ? (
                        <Link to="/login" className="px-6 py-2 bg-blue-600 hover:bg-blue-700 transition text-white rounded-md active:scale-95 inline-block">
                            Login
                        </Link>
                    ) : (
                        <div
                            ref={desktopProfileRef}
                            className="relative"
                            onMouseEnter={() => setIsProfileOpen(true)}
                            onMouseLeave={() => setIsProfileOpen(false)}
                        >
                            <button
                                onClick={() => setIsProfileOpen((prev) => !prev)}
                                className="size-10 rounded-full bg-slate-700/80 hover:bg-slate-600 text-white font-semibold flex items-center justify-center transition shadow-sm cursor-pointer"
                                aria-label="Open profile menu"
                            >
                                {userInitial}
                            </button>

                            <AnimatePresence>
                                {isProfileOpen && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -8 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -8 }}
                                        transition={{ duration: 0.18 }}
                                        className="absolute right-0 mt-3 w-44 bg-slate-900 border border-slate-700 rounded-xl shadow-xl py-2 z-50"
                                    >
                                        <Link
                                            to="/my-generation"
                                            onClick={() => setIsProfileOpen(false)}
                                            className="block px-4 py-2 text-sm hover:bg-slate-800 transition"
                                        >
                                            My Profile
                                        </Link>
                                        <button
                                            onClick={handleLogout}
                                            className="w-full text-left px-4 py-2 text-sm hover:bg-slate-800 transition text-red-300"
                                        >
                                            Logout
                                        </button>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    )}
                </div>
                <button onClick={() => setIsMenuOpen(true)} className="lg:hidden active:scale-90 transition">
                    <MenuIcon className="size-6.5" />
                </button>
            </motion.nav>
            <div className={`fixed inset-0 z-100 bg-black/60 backdrop-blur flex flex-col items-center justify-center text-lg gap-8 lg:hidden transition-transform duration-400 ${isMenuOpen ? "translate-x-0" : "-translate-x-full"}`}>
                {navlinks.map((link) => (
                    <Link key={link.href} to={link.href} onClick={() => setIsMenuOpen(false)}>
                        {link.text}
                    </Link>
                ))}

                {!user ? (
                    <Link
                        to="/login"
                        onClick={() => setIsMenuOpen(false)}
                        className="px-6 py-2 bg-blue-600 hover:bg-blue-700 transition text-white rounded-md active:scale-95"
                    >
                        Login
                    </Link>
                ) : (
                    <div className="w-full max-w-xs px-6" ref={mobileProfileRef}>
                        <button
                            onClick={() => setIsProfileOpen((prev) => !prev)}
                            className="mx-auto size-12 rounded-full bg-slate-700/80 hover:bg-slate-600 text-white font-semibold flex items-center justify-center transition shadow-sm"
                            aria-label="Toggle profile menu"
                        >
                            {userInitial}
                        </button>

                        <AnimatePresence>
                            {isProfileOpen && (
                                <motion.div
                                    initial={{ opacity: 0, y: -8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -8 }}
                                    transition={{ duration: 0.18 }}
                                    className="mt-3 w-full bg-slate-900 border border-slate-700 rounded-xl shadow-xl py-2"
                                >
                                    <Link
                                        to="/my-generation"
                                        onClick={() => {
                                            setIsProfileOpen(false);
                                            setIsMenuOpen(false);
                                        }}
                                        className="block px-4 py-2 text-sm hover:bg-slate-800 transition"
                                    >
                                        My Profile
                                    </Link>
                                    <button
                                        onClick={handleLogout}
                                        className="w-full text-left px-4 py-2 text-sm hover:bg-slate-800 transition text-red-300"
                                    >
                                        Logout
                                    </button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                )}

                <button onClick={() => setIsMenuOpen(false)} className="active:ring-3 active:ring-white aspect-square size-10 p-1 items-center justify-center bg-slate-100 hover:bg-slate-200 transition text-black rounded-md flex">
                    <XIcon />
                </button>
            </div>
        </>
    );
}