export default function ColorSchemePicker({ value, onChange }) {
    const colorSchemes = [
        { id: "vibrant", color: "from-purple-600 to-pink-600" },
        { id: "cool", color: "from-blue-600 to-cyan-600" },
        { id: "warm", color: "from-yellow-600 to-orange-600" },
        { id: "sunset", color: "from-red-600 to-purple-600" },
        { id: "forest", color: "from-green-600 to-emerald-600" },
        { id: "neutral", color: "from-gray-600 to-gray-800" },
        { id: "ocean", color: "from-cyan-500 to-blue-700" },
        { id: "peach", color: "from-pink-500 to-orange-500" },
    ];

    return (
        <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-200">
                Color Scheme
            </label>
            <div className="grid grid-cols-4 gap-2">
                {colorSchemes.map((scheme) => (
                    <button
                        key={scheme.id}
                        onClick={() => onChange(scheme.id)}
                        className={`relative rounded-lg transition border-2 h-10 ${
                            value === scheme.id
                                ? "border-gray-400"
                                : "border-gray-700 hover:border-gray-600"
                        }`}
                        title={scheme.id}
                    >
                        <div
                            className={`w-full h-full rounded-md bg-gradient-to-r ${scheme.color}`}
                        />
                    </button>
                ))}
            </div>
        </div>
    );
}
