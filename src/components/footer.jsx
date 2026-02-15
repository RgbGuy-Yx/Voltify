import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Twitter } from "lucide-react";

export default function Footer() {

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
        <motion.footer className="px-6 md:px-16 lg:px-24 xl:px-32 w-full text-slate-400 mt-40 bg-gradient-to-t from-slate-950 to-transparent py-12"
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
                            <img className="h-8 w-auto" src="/assets/logo.svg" width={138} height={36} alt="Voltify logo" />
                        </a>
                        <p className="text-xs text-slate-400 mt-2">AI-powered thumbnails that stop the scroll.</p>
                        <div className="flex gap-3 mt-4">
                            {socialLinks.map((social) => (
                                <motion.a
                                    key={social.label}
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
                                        <a
                                            href={link.href}
                                            className="text-xs text-slate-400 hover:text-blue-400 transition"
                                        >
                                            {link.label}
                                        </a>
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
        </motion.footer>
    );
};
