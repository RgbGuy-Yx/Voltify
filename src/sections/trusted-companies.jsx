import SectionTitle from "../components/section-title";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

export default function TrustedCompanies() {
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
                {pricingPlans.map((plan, index) => (
                    <motion.div
                        key={plan.name}
                        className={`relative rounded-2xl p-8 border transition ${
                            plan.popular
                                ? "border-blue-500 bg-slate-900/80"
                                : "border-slate-800 bg-slate-900/80"
                        }`}
                        initial={{ y: 150, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.2, type: "spring", stiffness: 320, damping: 70, mass: 1 }}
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
                    </motion.div>
                ))}
            </div>
        </section>
    );
}