import SectionTitle from "../components/section-title";
import { Check, X, AlertCircle } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function TrustedCompanies() {
    const [showError, setShowError] = useState(false);

    const pricingPlans = [
        {
            name: "Starter",
            price: "99",
            credits: "100 credits",
            description: "Best for starters",
            features: [
                "10 Premium AI Thumbnails",
                "Best for starters",
                "Access to all AI models",
                "No watermark on downloads",
                "High-quality",
                "Commercial usage allowed",
                "Credits never expire",
            ],
            popular: false,
        },
        {
            name: "Pro",
            price: "299",
            credits: "400 credits",
            description: "Best for intermediate",
            features: [
                "40 Premium AI Thumbnails",
                "Best for intermediate",
                "Access to all AI models",
                "No watermark on downloads",
                "High-quality",
                "Commercial usage allowed",
                "Credits never expire",
            ],
            popular: true,
        },
        {
            name: "Ultra",
            price: "999",
            credits: "1500 credits",
            description: "Best for professionals",
            features: [
                "150 Premium AI Thumbnails",
                "Best for professionals",
                "Access to all AI models",
                "No watermark on downloads",
                "High-quality",
                "Commercial usage allowed",
                "Credits never expire",
            ],
            popular: false,
        },
    ];

    return (
        <section className="flex flex-col items-center py-20">
            <SectionTitle title="Simple Pricing" description="Choose the plan that fits your creation schedule. Cancel anytime." />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6 mt-16">
                {pricingPlans.map((plan) => (
                    <div
                        key={plan.name}
                        className={`relative rounded-2xl p-8 border transition ${
                            plan.popular
                                ? "border-blue-500 bg-slate-900/80"
                                : "border-slate-800 bg-slate-900/80"
                        }`}
                    >
                        {plan.popular && (
                            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                                <span className="bg-gradient-to-r from-blue-500 to-blue-600 text-white text-sm px-4 py-1 rounded-full">
                                    Most Popular
                                </span>
                            </div>
                        )}
                        <h3 className="text-xl font-semibold text-white mb-2">{plan.name}</h3>
                        <div className="mb-6">
                            <span className="text-4xl font-bold text-white">₹{plan.price}</span>
                            <span className="text-slate-400"> / {plan.credits}</span>
                        </div>
                        <button
                            onClick={() => setShowError(true)}
                            className={`w-full py-2.5 rounded-lg font-semibold mb-8 transition active:scale-95 ${
                                plan.popular
                                    ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:opacity-90"
                                    : "bg-blue-500 text-white hover:bg-blue-600"
                            }`}
                        >
                            Buy Now
                        </button>
                        <ul className="space-y-4">
                            {plan.features.map((feature, idx) => (
                                <li key={idx} className="flex items-start gap-3">
                                    <Check className="size-5 text-blue-500 flex-shrink-0 mt-0.5" />
                                    <span className="text-slate-300 text-sm">{feature}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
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
                                <p className="text-slate-400">
                                    Our payment integration is currently under development. Please check back later!
                                </p>
                                <button
                                    onClick={() => setShowError(false)}
                                    className="mt-8 w-full py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-semibold transition"
                                >
                                    Understood
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}