import { Zap } from "lucide-react";

export default function ModelTierSelector({ value, onChange }) {
    const tiers = [
        {
            id: "basic",
            label: "Basic",
            credits: 5,
        },
        {
            id: "premium",
            label: "Premium",
            credits: 10,
        },
    ];

    return (
        <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-200">
                Model Tier
            </label>
            <div className="grid grid-cols-2 gap-2">
                {tiers.map((tier) => (
                    <button
                        key={tier.id}
                        onClick={() => onChange(tier.id)}
                        className={`p-3 rounded-lg border transition text-left text-sm ${
                            value === tier.id
                                ? "border-gray-500 bg-gray-900"
                                : "border-gray-700 bg-gray-950 hover:border-gray-600"
                        }`}
                    >
                        <div className="flex items-center justify-between">
                            <span className="font-medium text-gray-100">
                                {tier.label}
                            </span>
                            <div className="flex items-center gap-1">
                                <Zap className="w-3.5 h-3.5" />
                                <span className="text-xs text-gray-400">
                                    {tier.credits}
                                </span>
                            </div>
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );
}
