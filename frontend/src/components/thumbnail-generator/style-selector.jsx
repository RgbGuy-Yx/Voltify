import { useState } from "react";
import { ChevronDown, Minimize2, Image, Palette, Film, Sparkles, Briefcase } from "lucide-react";

export default function StyleSelector({ value, onChange }) {
    const [isOpen, setIsOpen] = useState(false);

    const styles = [
        { id: "modern", label: "Modern Minimalist", icon: Minimize2 },
        { id: "photorealistic", label: "Photorealistic", icon: Image },
        { id: "abstract", label: "Abstract Art", icon: Palette },
        { id: "cinematic", label: "Cinematic", icon: Film },
        { id: "bold", label: "Bold & Colorful", icon: Sparkles },
        { id: "professional", label: "Professional", icon: Briefcase },
    ];

    const selectedStyle = styles.find(s => s.id === value);
    const SelectedIcon = selectedStyle?.icon;

    return (
        <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-200">
                Style
            </label>
            <div className="relative">
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="w-full px-4 py-2.5 bg-gray-950 border border-gray-700 rounded-lg text-gray-100 text-sm focus:outline-none focus:border-gray-500 focus:ring-1 focus:ring-gray-600/50 transition flex items-center justify-between hover:border-gray-600"
                >
                    <div className="flex items-center gap-2">
                        {SelectedIcon && <SelectedIcon className="w-4 h-4 text-gray-400" />}
                        <span>{selectedStyle?.label}</span>
                    </div>
                    <ChevronDown className={`w-4 h-4 text-gray-500 transition ${isOpen ? "rotate-180" : ""}`} />
                </button>

                {isOpen && (
                    <div className="absolute top-full left-0 right-0 mt-2 bg-gray-900 border border-gray-700 rounded-lg shadow-lg z-50 overflow-hidden">
                        {styles.map((style) => {
                            const IconComponent = style.icon;
                            return (
                                <button
                                    key={style.id}
                                    onClick={() => {
                                        onChange(style.id);
                                        setIsOpen(false);
                                    }}
                                    className={`w-full px-4 py-2.5 text-sm text-left flex items-center gap-3 transition ${
                                        value === style.id
                                            ? "bg-gray-800 text-gray-100"
                                            : "text-gray-400 hover:bg-gray-800/50 hover:text-gray-100"
                                    }`}
                                >
                                    <IconComponent className="w-4 h-4" />
                                    <span>{style.label}</span>
                                </button>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}
