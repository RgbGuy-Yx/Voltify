import { Monitor, Square, Smartphone } from "lucide-react";

export default function AspectRatioSelector({ value, onChange }) {
    const ratios = [
        { id: "16:9", label: "16:9", icon: Monitor },
        { id: "1:1", label: "1:1", icon: Square },
        { id: "9:16", label: "9:16", icon: Smartphone },
    ];

    return (
        <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-200">
                Aspect Ratio
            </label>
            <div className="flex gap-2">
                {ratios.map((ratio) => {
                    const IconComponent = ratio.icon;
                    return (
                        <button
                            key={ratio.id}
                            onClick={() => onChange(ratio.id)}
                            className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg text-sm font-medium transition border ${
                                value === ratio.id
                                    ? "bg-gray-900 border-gray-500 text-gray-100"
                                    : "bg-gray-950 border-gray-700 text-gray-400 hover:border-gray-600"
                            }`}
                        >
                            <IconComponent className="w-4 h-4" />
                            {ratio.label}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
