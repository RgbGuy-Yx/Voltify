import { motion, AnimatePresence } from "framer-motion";
import { Mail, Github, Linkedin, Twitter, X, AlertCircle } from "lucide-react";
import voltifyLogo from "../assets/logo.svg";
import { useState } from "react";

export default function Footer() {
    const [showError, setShowError] = useState(false);

    const footerLinks = [
        {
            title: "Product",
            links: [
                { label: "Generate", href: "/generate" },
                { label: "My Generations", href: "/my-generation" },
                { label: "Pricing", href: "#" }
            ]
        },
        {
            title: "Company",
            links: [
                { label: "About", href: "#" },
                { label: "Blog", href: "#" },
                { label: "Contact", href: "#" }
            ]
        },
        {
            title: "Legal",
            links: [
                { label: "Privacy", href: "#" },
                { label: "Terms", href: "#" }
            ]
        }
    ];

    const socialLinks = [
        { icon: Twitter, href: "#", label: "Twitter" },
        { icon: Github, href: "#", label: "GitHub" },
        { icon: Linkedin, href: "#", label: "LinkedIn" },
        { icon: Mail, href: "#", label: "Email" }
    ];

    return (
        <motion.footer className="px-6 md:px-16 lg:px-24 xl:px-32 w-full text-slate-400 mt-40 bg-linear-to-t from-slate-950 to-transparent py-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
        >
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    {/* Brand Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <a href="/" className="inline-block">
                            <img className="h-8 w-auto" src={voltifyLogo} width={138} height={36} alt="Voltify logo" />
                        </a>
                        <p className="text-xs text-slate-400 mt-2">AI-powered thumbnails that stop the scroll.</p>
                        <div className="flex gap-3 mt-4">
                            {socialLinks.map((social) => (
                                <motion.a
                                    href={social.href}
                                    aria-label={social.label}
                                    className="p-1.5 rounded border border-slate-800 hover:border-blue-600/50 hover:text-blue-400 transition"
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <social.icon className="size-3.5" />
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Footer Links */}
                    {footerLinks.map((section, index) => (
                        <motion.div key={section.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                        >
                            <h3 className="font-semibold text-white text-xs mb-3 uppercase tracking-wide">{section.title}</h3>
                            <ul className="space-y-2">
                                {section.links.map((link) => (
                                    <li key={link.label}>
                                        {link.label === "Pricing" ? (
                                            <button
                                                onClick={() => setShowError(true)}
                                                className="text-xs text-slate-400 hover:text-blue-400 transition"
                                            >
                                                {link.label}
                                            </button>
                                        ) : (
                                            <a
                                                href={link.href}
                                                className="text-xs text-slate-400 hover:text-blue-400 transition"
                                            >
                                                {link.label}
                                            </a>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom Section */}
                <motion.div className="pt-6 border-t border-slate-800 text-center text-xs text-slate-400"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    <p><span className="text-white font-medium">Voltify</span> © {new Date().getFullYear()}. All rights reserved.</p>
                </motion.div>
            </div>

            <AnimatePresence>
                {showError && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm px-6"
                        onClick={() => setShowError(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 20 }}
                            className="bg-slate-900 border border-slate-800 p-8 rounded-2xl max-w-sm w-full shadow-2xl relative"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                onClick={() => setShowError(false)}
                                className="absolute top-4 right-4 text-slate-400 hover:text-white transition"
                            >
                                <X className="size-5" />
                            </button>

                            <div className="flex flex-col items-center text-center">
                                <div className="size-16 bg-red-500/10 rounded-full flex items-center justify-center mb-6">
                                    <AlertCircle className="size-8 text-red-500" />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-2">Payment Pending</h3>
                                <p className="text-slate-400 font-medium">
                                    Our payment integration is currently under development. Please check back later!
                                </p>
                                <button
                                    onClick={() => setShowError(false)}
                                    className="mt-8 w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold transition active:scale-95"
                                >
                                    Understood
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.footer>
    );
};
